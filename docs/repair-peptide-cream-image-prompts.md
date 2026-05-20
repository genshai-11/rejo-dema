## Repair Peptide Cream Image Rules

Source of truth for package shape:
- `repo/public/product/rejo-derma-repair-peptide-cream.png`

Non-negotiable rule:
- Never redraw `Repair Peptide Cream` from text-only prompting.
- Always keep the exact original product asset as the package reference.
- The product must keep the same tall silhouette, label hierarchy, cap height, turquoise bottom strip, and overall vertical proportion as the source asset in `product/`.
- If a new mockup is needed, generate the background only, then composite the original product asset into the final scene.

## Prompt 1: Repair Peptide Hero Background

Use case: product-mockup  
Asset type: empty vertical product-scene background for website hero  
Primary request: create a clean luxury clinical skincare pedestal scene with no products in frame.  
Scene/backdrop: warm beige premium skincare studio interior, soft architectural curves, translucent ribbed glass panels, subtle gold trim, one circular stone pedestal centered in the lower foreground  
Style/medium: photorealistic interior product mockup background  
Composition/framing: portrait 4:5 feel, centered pedestal with enough vertical clearance for a tall skincare pack, clean negative space above, camera straight-on  
Lighting/mood: soft morning studio light, elegant, calm, premium, clinical  
Color palette: ivory, warm stone, champagne gold, pale beige, translucent glass  
Materials/textures: matte plaster wall, stone pedestal, brushed metal trim, ribbed translucent glass  
Constraints: no products, no bottles, no jars, no labels, no text, no people; keep the pedestal top fully visible and centered for later compositing  
Avoid: extra objects on pedestal, clutter, flowers, towels, mirrors with reflections, watermark

Placement rule after generation:
- Composite the exact original `repo/public/product/rejo-derma-repair-peptide-cream.png` onto the pedestal.
- Keep the product front-facing, centered, and tall.
- Do not widen or shorten the product.

## Prompt 2: Barrier Recovery Background

Use case: product-mockup  
Asset type: empty wide recovery-family scene for website group visual  
Primary request: create a clean premium skincare studio background with no products, prepared for a three-product recovery composition.  
Scene/backdrop: warm beige architectural interior, long light-stone pedestal spanning the lower foreground, ribbed translucent glass details, soft gold trim, premium clinical atmosphere  
Style/medium: photorealistic skincare mockup background  
Composition/framing: wide 16:9 composition with open left, center, and right zones for later placement of one mask pack, one serum bottle, and one tall cream package  
Lighting/mood: calm morning light, soft directional highlights, elevated clinical-luxury mood  
Color palette: ivory, warm beige, champagne gold, pale stone  
Materials/textures: matte wall, stone pedestal, translucent ribbed glass  
Constraints: no products, no labels, no text, no hands, no people, no flowers, no clutter  
Avoid: props on pedestal, reflections from missing products, watermark

Placement rule after generation:
- Composite the exact original assets from `repo/public/product/`.
- Use:
  - `rejo-derma-intensive-soothing-mask.png`
  - `rejo-derma-b5-repair-serum.jpg`
  - `rejo-derma-repair-peptide-cream.png`
- Base-align all three on the pedestal.
- `Repair Peptide Cream` must keep the exact original tall silhouette and must not become a squat jar.

## Prompt 3: Copper Peptide Science Scene

Use case: product-mockup  
Asset type: wide science-story product scene for ingredient page  
Primary request: create a refined premium clinical background with no products, prepared for a two-product peptide-support composition.  
Scene/backdrop: warm neutral lab-luxury studio, sculptural platforms, translucent glass panels, gold-edged architectural details, restrained and editorial  
Style/medium: photorealistic product mockup background  
Composition/framing: wide composition with one placement zone on the left for `Repair Peptide Cream` and one on the right for `Bringtening MTS Serum`; both products must have clear breathing room  
Lighting/mood: soft spotlight with calm ambient fill, premium editorial science mood  
Color palette: espresso, ivory, champagne gold, soft smoke beige  
Materials/textures: stone, glass, brushed metal, matte plaster  
Constraints: no products in the generated background, no text, no people, no clutter  
Avoid: flowers, extra jars, random lab tools, watermark

Placement rule after generation:
- Composite the exact original assets from `repo/public/product/`.
- Use:
  - `rejo-derma-repair-peptide-cream.png`
  - `rejo-derma-bringtening-mts-serum.png`
- `Repair Peptide Cream` must preserve the exact original tall front-facing geometry from the source asset.
