$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$source = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;

public static class RepairPeptideSceneBuilder
{
    public static Bitmap MakeCutout(string path, int tolerance)
    {
        Bitmap src = new Bitmap(path);
        var bg = AverageCornerColor(src);
        int w = src.Width;
        int h = src.Height;
        var bgMask = new bool[w * h];
        var q = new Queue<int>();

        for (int x = 0; x < w; x++)
        {
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x, 0);
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x, h - 1);
        }

        for (int y = 0; y < h; y++)
        {
            TrySeed(src, bgMask, q, bg, tolerance, w, h, 0, y);
            TrySeed(src, bgMask, q, bg, tolerance, w, h, w - 1, y);
        }

        while (q.Count > 0)
        {
            int idx = q.Dequeue();
            int x = idx % w;
            int y = idx / w;
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x - 1, y);
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x + 1, y);
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x, y - 1);
            TrySeed(src, bgMask, q, bg, tolerance, w, h, x, y + 1);
        }

        var argb = new Bitmap(w, h, PixelFormat.Format32bppArgb);
        int minX = w, minY = h, maxX = -1, maxY = -1;

        for (int y = 0; y < h; y++)
        {
            for (int x = 0; x < w; x++)
            {
                int idx = y * w + x;
                var c = src.GetPixel(x, y);
                if (bgMask[idx])
                {
                    argb.SetPixel(x, y, Color.FromArgb(0, c.R, c.G, c.B));
                    continue;
                }

                argb.SetPixel(x, y, Color.FromArgb(255, c.R, c.G, c.B));
                if (x < minX) minX = x;
                if (y < minY) minY = y;
                if (x > maxX) maxX = x;
                if (y > maxY) maxY = y;
            }
        }

        if (maxX < minX || maxY < minY)
        {
            src.Dispose();
            return new Bitmap(argb);
        }

        var crop = new Rectangle(minX, minY, maxX - minX + 1, maxY - minY + 1);
        Bitmap output = argb.Clone(crop, PixelFormat.Format32bppArgb);
        src.Dispose();
        argb.Dispose();
        return output;
    }

    public static Bitmap ResizeCover(string path, int targetW, int targetH)
    {
        Bitmap src = new Bitmap(path);
        var output = new Bitmap(targetW, targetH, PixelFormat.Format32bppArgb);
        Graphics g = Graphics.FromImage(output);
        PrepGraphics(g);
        g.Clear(Color.White);

        float scale = Math.Max((float)targetW / src.Width, (float)targetH / src.Height);
        float drawW = src.Width * scale;
        float drawH = src.Height * scale;
        float x = (targetW - drawW) / 2f;
        float y = (targetH - drawH) / 2f;
        g.DrawImage(src, x, y, drawW, drawH);
        g.Dispose();
        src.Dispose();
        return output;
    }

    public static void DrawProduct(Graphics g, Bitmap product, float x, float y, float w, float h, float angle)
    {
        var state = g.Save();
        g.TranslateTransform(x + (w / 2f), y + (h / 2f));
        if (Math.Abs(angle) > 0.01f)
        {
            g.RotateTransform(angle);
        }
        g.DrawImage(product, -w / 2f, -h / 2f, w, h);
        g.Restore(state);
    }

    public static void DrawShadow(Graphics g, float centerX, float topY, float width, float height, int alpha)
    {
        using (var brush = new SolidBrush(Color.FromArgb(alpha, 50, 38, 28)))
        {
        g.FillEllipse(brush, centerX - (width / 2f), topY, width, height);
        }
    }

    public static void SavePng(Bitmap bitmap, string path)
    {
        bitmap.Save(path, ImageFormat.Png);
    }

    private static Color AverageCornerColor(Bitmap bmp)
    {
        int size = Math.Max(6, Math.Min(24, Math.Min(bmp.Width, bmp.Height) / 20));
        long r = 0, g = 0, b = 0, n = 0;
        SampleCorner(bmp, 0, 0, size, ref r, ref g, ref b, ref n);
        SampleCorner(bmp, bmp.Width - size, 0, size, ref r, ref g, ref b, ref n);
        SampleCorner(bmp, 0, bmp.Height - size, size, ref r, ref g, ref b, ref n);
        SampleCorner(bmp, bmp.Width - size, bmp.Height - size, size, ref r, ref g, ref b, ref n);
        return Color.FromArgb((int)(r / n), (int)(g / n), (int)(b / n));
    }

    private static void SampleCorner(Bitmap bmp, int startX, int startY, int size, ref long r, ref long g, ref long b, ref long n)
    {
        for (int y = startY; y < startY + size; y++)
        {
            for (int x = startX; x < startX + size; x++)
            {
                var c = bmp.GetPixel(x, y);
                r += c.R;
                g += c.G;
                b += c.B;
                n++;
            }
        }
    }

    private static bool IsNear(Color a, Color b, int tolerance)
    {
        return Math.Abs(a.R - b.R) <= tolerance
            && Math.Abs(a.G - b.G) <= tolerance
            && Math.Abs(a.B - b.B) <= tolerance;
    }

    private static void TrySeed(Bitmap src, bool[] bgMask, Queue<int> q, Color bg, int tolerance, int w, int h, int x, int y)
    {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        int idx = y * w + x;
        if (bgMask[idx]) return;
        Color c = src.GetPixel(x, y);
        if (!IsNear(c, bg, tolerance)) return;
        bgMask[idx] = true;
        q.Enqueue(idx);
    }

    private static void PrepGraphics(Graphics g)
    {
        g.CompositingMode = CompositingMode.SourceOver;
        g.CompositingQuality = CompositingQuality.HighQuality;
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.SmoothingMode = SmoothingMode.HighQuality;
    }
}
"@

Add-Type -TypeDefinition $source -ReferencedAssemblies System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$heroBackground = 'C:\Users\gensh\.codex\generated_images\019e3a64-e6ac-76a2-8671-1c161a11e8f8\ig_09224493c6c75a88016a0ae3c434ac81919f80431b1f707a29.png'
$wideBackground = 'C:\Users\gensh\.codex\generated_images\019e3a64-e6ac-76a2-8671-1c161a11e8f8\ig_09224493c6c75a88016a0ae428aa9081919b511f9486475955.png'
$scienceBackground = 'C:\Users\gensh\.codex\generated_images\019e3a64-e6ac-76a2-8671-1c161a11e8f8\ig_09224493c6c75a88016a0ae4937bfc819188f26901ab2c90e3.png'

$creamPath = Join-Path $root 'public\product\rejo-derma-repair-peptide-cream.png'
$b5Path = Join-Path $root 'public\product\rejo-derma-b5-repair-serum.jpg'
$maskPath = Join-Path $root 'public\product\rejo-derma-intensive-soothing-mask.png'
$mtsPath = Join-Path $root 'public\product\rejo-derma-bringtening-mts-serum.png'

$heroOut = Join-Path $root 'public\product-scenes\repair-peptide-cream-hero.png'
$barrierOut = Join-Path $root 'public\product-scenes\barrier-recovery-scene.png'
$scienceOut = Join-Path $root 'public\product-scenes\proposals\science\science-copper-peptide-scene-v1.png'

$cream = [RepairPeptideSceneBuilder]::MakeCutout($creamPath, 18)
$b5 = [RepairPeptideSceneBuilder]::MakeCutout($b5Path, 18)
$mask = [RepairPeptideSceneBuilder]::MakeCutout($maskPath, 16)
$mts = [RepairPeptideSceneBuilder]::MakeCutout($mtsPath, 18)

try {
  $hero = [RepairPeptideSceneBuilder]::ResizeCover($heroBackground, 1023, 1537)
  $gHero = [System.Drawing.Graphics]::FromImage($hero)
  try {
    [RepairPeptideSceneBuilder]::DrawShadow($gHero, 510, 1148, 250, 24, 54)
    [RepairPeptideSceneBuilder]::DrawProduct($gHero, $cream, 304, 372, 414, 776, 0)
  } finally {
    $gHero.Dispose()
  }
  [RepairPeptideSceneBuilder]::SavePng($hero, $heroOut)
  $hero.Dispose()

  $barrier = [RepairPeptideSceneBuilder]::ResizeCover($wideBackground, 1672, 941)
  $gBarrier = [System.Drawing.Graphics]::FromImage($barrier)
  try {
    [RepairPeptideSceneBuilder]::DrawShadow($gBarrier, 382, 724, 286, 24, 48)
    [RepairPeptideSceneBuilder]::DrawShadow($gBarrier, 852, 736, 156, 22, 48)
    [RepairPeptideSceneBuilder]::DrawShadow($gBarrier, 1238, 734, 164, 22, 48)
    [RepairPeptideSceneBuilder]::DrawProduct($gBarrier, $mask, 156, 222, 452, 452, -3)
    [RepairPeptideSceneBuilder]::DrawProduct($gBarrier, $b5, 774, 314, 156, 392, 0)
    [RepairPeptideSceneBuilder]::DrawProduct($gBarrier, $cream, 1157, 346, 176, 388, 0)
  } finally {
    $gBarrier.Dispose()
  }
  [RepairPeptideSceneBuilder]::SavePng($barrier, $barrierOut)
  $barrier.Dispose()

  $scienceBg = [RepairPeptideSceneBuilder]::ResizeCover($scienceBackground, 1717, 916)
  $gScience = [System.Drawing.Graphics]::FromImage($scienceBg)
  try {
    [RepairPeptideSceneBuilder]::DrawShadow($gScience, 350, 744, 210, 22, 54)
    [RepairPeptideSceneBuilder]::DrawShadow($gScience, 1373, 742, 198, 22, 54)
    [RepairPeptideSceneBuilder]::DrawProduct($gScience, $cream, 250, 254, 202, 490, 0)
    [RepairPeptideSceneBuilder]::DrawProduct($gScience, $mts, 1274, 304, 188, 438, 0)
  } finally {
    $gScience.Dispose()
  }
  [RepairPeptideSceneBuilder]::SavePng($scienceBg, $scienceOut)
  $scienceBg.Dispose()
}
finally {
  $cream.Dispose()
  $b5.Dispose()
  $mask.Dispose()
  $mts.Dispose()
}
