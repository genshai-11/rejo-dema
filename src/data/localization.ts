import type { ProductCategory, ProductRecord, SystemRole } from './products';

type ProductLocalization = Partial<
  Pick<
    ProductRecord,
    | 'displayName'
    | 'tagline'
    | 'shortDescription'
    | 'ingredientHighlights'
    | 'mainIngredients'
    | 'ingredientFunctions'
    | 'molecularScope'
    | 'detailNarrative'
    | 'usageNotes'
  >
>;

export const categoryLabelsKO: Record<ProductCategory, string> = {
  'Launch Masks': '론칭 마스크',
  'Cleansing': '클렌징',
  'Exfoliation & Prep': '각질 정돈 & 준비',
  'Brightening': '브라이트닝',
  'Repair & Recovery': '리페어 & 리커버리',
  'Protection': '프로텍션',
  'Professional Protocols': '프로페셔널 프로토콜',
};

export const systemRoleLabelsKO: Record<SystemRole, string> = {
  'Launch Highlight': '론칭 하이라이트',
  'Daily Cleanse': '데일리 클렌즈',
  'Weekly Exfoliation': '주간 각질 케어',
  'Daily Brighten': '데일리 브라이트닝',
  'Barrier Support': '장벽 서포트',
  'Daily Protect': '데일리 보호',
  'Professional Protocol': '프로페셔널 프로토콜',
};

export const productLocalizationsKO: Record<string, ProductLocalization> = {
  'rejo-derma-intensive-soothing-mask': {
    displayName: '인텐시브 수딩 마스크',
    tagline: '진정이 필요한 피부를 위한 컴포트 중심 시트 마스크.',
    shortDescription:
      '베타글루칸, 프로바이오틱 발효 성분, 보습 성분을 중심으로 건조하고 예민해진 피부를 편안하게 진정시키는 수딩 마스크입니다.',
    ingredientHighlights: ['베타글루칸', '프로바이오틱 발효 콤플렉스', '히알루론산', '알란토인'],
    mainIngredients: '베타글루칸; 프로바이오틱 발효 콤플렉스; 히알루론산',
    ingredientFunctions: [
      '피부를 진정시키고 수분 유지력을 높여줍니다.',
      '피부 장벽을 서포트하고 균형 잡힌 피부 환경 유지에 도움을 줍니다.',
      '수분을 끌어당겨 더욱 촉촉하고 탄탄한 피부 느낌을 만듭니다.',
    ],
    molecularScope: '시술 후 진정 + 보습 + 장벽 회복',
    detailNarrative:
      '이 마스크는 피부가 수분과 편안함, 부드러운 마무리를 필요로 할 때 사용하는 리셋 단계입니다. 발효 성분과 보습 성분, 장벽 서포트 성분이 루틴을 보다 균형감 있게 유지해 줍니다.',
    usageNotes: [
      '피부가 건조하거나 열감이 느껴질 때, 또는 진정 리셋이 필요할 때 사용하세요.',
      '브라이트닝 및 리커버리 루틴에서 컴포트 레이어로 제안하기 좋습니다.',
    ],
  },
  'rejo-derma-lumiglow-premium-hydrogel-mask': {
    displayName: '루미글로우 프리미엄 하이드로겔 마스크',
    tagline: '더 환한 피부 표현을 위한 하이드로겔 딜리버리 마스크.',
    shortDescription:
      '쿨링감과 프리미엄 사용감을 살린 하이드로겔 마스크로, 리조 더마 루틴 안에서 글로우 케어를 보다 고급스럽게 완성합니다.',
    ingredientHighlights: ['알파-알부틴', '트라넥사믹 애시드', '펩타이드 콤플렉스', '하이드로겔 전달력'],
    mainIngredients: '알파-알부틴; 트라넥사믹 애시드; 펩타이드 콤플렉스',
    ingredientFunctions: [
      '브라이트닝과 눈에 띄는 스팟 케어를 서포트합니다.',
      '멜라스마 및 톤 불균형 케어에 도움을 줍니다.',
      '탄력과 매끈한 피부 결 표현을 도와줍니다.',
    ],
    molecularScope: '브라이트닝 + 글로우 강화 + 탄력 서포트',
    detailNarrative:
      '루미글로우는 수딩 마스크보다 더 광채 중심적이고 감각적인 사용 경험을 제공합니다. 글로우 케어를 고밀도의 마스크 리추얼로 바꾸면서도 제품 메시지는 직관적으로 유지합니다.',
    usageNotes: [
      '세럼 위에 사용하는 브라이트닝 부스트 단계로 제안하세요.',
      '기본 루틴을 대체하기보다 루틴 효과를 끌어올리는 집중 단계로 설명하세요.',
    ],
  },
  'rejo-derma-purifying-micellar-water': {
    displayName: '퓨리파잉 미셀라 워터',
    tagline: '매일 잔여물을 부드럽게 지우는 저자극 1차 클렌징.',
    shortDescription:
      '선크림, 메이크업, 도시 오염 잔여물을 제거하면서도 첫 단계가 과하게 자극적이지 않도록 설계된 클렌징 워터입니다.',
    ingredientHighlights: ['센텔라아시아티카 추출물', '글루코노락톤', '감초뿌리 추출물', '소듐하이알루로네이트'],
    mainIngredients: '센텔라아시아티카 추출물; 글루코노락톤',
    ingredientFunctions: [
      '클렌징 중 피부를 편안하게 진정시키는 데 도움을 줍니다.',
      '건조 부담이 적은 순한 각질 케어와 보습을 함께 제공합니다.',
    ],
    molecularScope: '메이크업 제거 + 안티폴루션 클렌징 + 순한 턴오버 케어',
    detailNarrative:
      '이 제품은 선크림, 메이크업, 환경 잔여물을 제거하며 루틴의 첫 단계를 열어줍니다. 자극적인 첫 접촉 없이 다음 세안 단계가 더 깔끔하게 이어지도록 돕습니다.',
    usageNotes: ['1차 세안 또는 폼 클렌징 전의 부드러운 리셋 단계로 사용하세요.'],
  },
  'rejo-derma-clinical-cleansing-foam': {
    displayName: '클리니컬 클렌징 폼',
    tagline: '더 깔끔한 마무리를 위한 2차 클렌저.',
    shortDescription:
      '미셀라 제거 이후 사용하는 데일리 폼 클렌저로, 피부 장벽에 부담을 덜 주면서도 루틴을 깨끗하게 정리합니다.',
    ingredientHighlights: ['부틸렌글라이콜', '글리세린', '트레할로스', '포타슘 코코일 글리시네이트'],
    mainIngredients: '부틸렌글라이콜; 글리세린; 트레할로스',
    ingredientFunctions: [
      '보습제이자 용매로 작용해 포뮬러 사용감을 돕습니다.',
      '수분을 끌어당겨 세안 후 당김을 줄여줍니다.',
      '수분 유지에 도움을 주어 피부가 덜 건조하게 느껴지도록 합니다.',
    ],
    molecularScope: '순한 세정 + 수분 보존',
    detailNarrative:
      '이 폼 클렌저는 라인업에 더 정돈된 클리니컬 리듬을 부여하는 린스오프 단계입니다. 순한 세정 성분과 보습 성분, 서포트 추출물이 장벽 중심 방향성을 유지합니다.',
    usageNotes: ['아침과 저녁 모두 메인 세안 단계로 사용하세요.'],
  },
  'rejo-derma-chemical-acid-peel': {
    displayName: '케미컬 애시드 필',
    tagline: '더 매끈한 피부 결을 위한 컨트롤드 각질 케어.',
    shortDescription:
      '명확한 사용 주기를 전제로, 보다 매끈한 피부 표면을 서포트하도록 설계된 구조화된 각질 케어용 애시드 필입니다.',
    ingredientHighlights: ['AHA', 'BHA', 'PHA', 'LHA'],
    mainIngredients: 'AHA; BHA; PHA; LHA',
    ingredientFunctions: [
      '피부 표면 결을 정돈하고 눈에 보이는 광채를 높입니다.',
      '모공 정리와 유분 밸런스 케어에 도움을 줍니다.',
      '보습감을 동반한 보다 순한 각질 케어를 제공합니다.',
      '정교한 리서페이싱과 결 정돈을 서포트합니다.',
    ],
    molecularScope: '멀티 애시드 각질 케어 + 모공 정돈 + 리서페이싱',
    detailNarrative:
      '이 필은 일상적인 레이어링보다 구조화된 각질 관리 루틴에 속하는 제품입니다. 애시드 블렌드가 피부 표면 정돈을 돕고, 진정 및 보습 성분이 루틴의 밸런스를 유지합니다.',
    usageNotes: ['명확한 빈도 가이드와 함께 제안해야 하는 어드밴스드 단계입니다.'],
  },
  'rejo-derma-chemical-neutralizer-oil': {
    displayName: '케미컬 뉴트럴라이저 오일',
    tagline: '필 프로토콜을 마무리하는 중화 서포트.',
    shortDescription:
      '애시드 사용 루틴을 완성해 주는 뉴트럴라이저 오일로, 각질 케어가 단독 행동이 아니라 구조화된 프로토콜처럼 느껴지게 합니다.',
    ingredientHighlights: ['미네랄 오일', '아세틸 헥사펩타이드-8', '토코페릴아세테이트'],
    mainIngredients: '미네랄 오일; 아세틸 헥사펩타이드-8',
    ingredientFunctions: [
      '수분 손실을 줄이는 보호막을 형성합니다.',
      '피부를 매끈하게 보이도록 돕는 펩타이드 서포트를 제공합니다.',
    ],
    molecularScope: '필 후 보호 + 진정성 오클루전',
    detailNarrative:
      '이 뉴트럴라이저는 애시드 필 루틴을 마무리하는 단계입니다. 리조 더마의 각질 케어가 시작과 끝이 명확한 프로토콜임을 보여줍니다.',
    usageNotes: ['필 루틴과 반드시 함께 제안하고, 단독 히어로 SKU처럼 설명하지 마세요.'],
  },
  'rejo-derma-b5-repair-serum': {
    displayName: 'B5 리페어 세럼',
    tagline: '장벽 중심 루틴을 위한 데일리 리페어 세럼.',
    shortDescription:
      '피부 장벽을 서포트하고 피부를 더 편안하게 느끼도록 도우며, 브라이트닝 루틴의 균형을 잡아주는 리페어 세럼입니다.',
    ingredientHighlights: ['나이아신아마이드', '판테놀', '마데카소사이드', '베타글루칸'],
    mainIngredients: '나이아신아마이드; 판테놀 (프로비타민 B5)',
    ingredientFunctions: [
      '브라이트닝, 장벽 기능, 피부 편안함을 함께 서포트합니다.',
      '보습을 높이고 예민해진 피부를 진정시키는 데 도움을 줍니다.',
    ],
    molecularScope: '장벽 회복 + 진정 보습',
    detailNarrative:
      'B5 리페어 세럼은 엑토인, 센텔라 유래 성분, 보습 지원 성분을 통해 장벽 서포트 스토리를 강화합니다. 강한 루틴을 오래 유지 가능하게 만드는 균형 장치 같은 제품입니다.',
    usageNotes: ['각질 케어 후 또는 피부 장벽에 추가 서포트가 필요할 때 사용하세요.'],
  },
  'rejo-derma-repair-peptide-cream': {
    displayName: '리페어 펩타이드 크림',
    tagline: '회복 단계를 마무리하고 보강하는 펩타이드 크림.',
    shortDescription:
      '이전 단계의 케어를 밀봉해 주고 장벽 서포트를 보다 의도적으로 느끼게 하는 펩타이드 중심의 마무리 크림입니다.',
    ingredientHighlights: ['멀티 펩타이드', '세라마이드 NP', '나이아신아마이드', '카퍼트라이펩타이드-1'],
    mainIngredients: '멀티 펩타이드; 세라마이드 NP',
    ingredientFunctions: [
      '탄력을 서포트하고 잔주름 완화에 도움을 줍니다.',
      '장벽 구조를 보강하고 수분 유지에 도움을 줍니다.',
    ],
    molecularScope: '안티에이징 + 장벽 서포트 + 탄력 케어',
    detailNarrative:
      '이 크림은 펩타이드와 세라마이드, 센텔라 연계 회복 포인트를 통해 리페어 루틴을 마무리합니다. 저녁 루틴의 구조적 클로저 역할을 담당합니다.',
    usageNotes: ['리커버리 중심의 저녁 루틴에서 마무리 크림으로 사용하세요.'],
  },
  'rejo-derma-daily-tone-up-sunscreen': {
    displayName: '데일리 톤업 선스크린',
    tagline: '즉각적인 톤업 마무리를 더한 데일리 프로텍션.',
    shortDescription:
      '보호와 메이크업 베이스 같은 마무리감을 동시에 제공하며, 낮 시간 동안 톤 케어 루틴을 안정적으로 지켜주는 선스크린입니다.',
    ingredientHighlights: ['에틸헥실살리실레이트', '티타늄디옥사이드', '나이아신아마이드', '발효 성분'],
    mainIngredients: '에틸헥실살리실레이트; 티타늄디옥사이드',
    ingredientFunctions: [
      'UVB 차단 시스템을 보조합니다.',
      '무기 자외선 차단과 톤업 효과를 함께 제공합니다.',
    ],
    molecularScope: '자외선 차단 + 톤업 피니시',
    detailNarrative:
      '데일리 톤업 선스크린은 라인업 전체의 브라이트닝 성과를 보호하는 역할을 맡습니다. 자외선 필터와 톤업 피니시를 결합해 보호 단계가 타협처럼 느껴지지 않게 합니다.',
    usageNotes: ['아침 루틴의 마지막 단계이자 보호 루틴의 핵심으로 제안하세요.'],
  },
  'rejo-derma-spotless-brightening-cream': {
    displayName: '스팟리스 브라이트닝 크림',
    tagline: '집중 브라이트닝 루틴을 이어주는 마무리 크림.',
    shortDescription:
      '색소 케어를 한 가지 세럼에만 의존하지 않고 전체 루틴으로 확장해 주는 브라이트닝 서포트 크림입니다.',
    ingredientHighlights: ['토코페릴아세테이트', '나이아신아마이드', '알부틴', '비타민 C 유도체'],
    mainIngredients: '토코페릴아세테이트; 나이아신아마이드; 알부틴',
    ingredientFunctions: [
      '산화 스트레스에 대응하는 항산화 서포트를 제공합니다.',
      '피부 톤 정돈과 장벽 케어에 도움을 줍니다.',
      '눈에 띄는 다크 스팟과 색소 불균형 케어를 서포트합니다.',
    ],
    molecularScope: '다크 스팟 케어 + 톤 이브닝',
    detailNarrative:
      '스팟리스 브라이트닝 크림은 색소 케어 스토리를 마무리 단계까지 확장합니다. 알부틴과 나이아신아마이드, 다양한 비타민 C 유도체 덕분에 일반 보습 크림보다 더 선명한 브라이트닝 아이덴티티를 가집니다.',
    usageNotes: ['세럼이나 마스크 후 브라이트닝 마무리 단계로 사용하세요.'],
  },
  'rejo-derma-tone-up-whitening-cream': {
    displayName: '톤업 화이트닝 크림',
    tagline: '브라이트닝 서포트를 더한 톤업 크림.',
    shortDescription:
      '즉각적인 톤 보정 효과를 원하면서도 브랜드의 브라이트닝 스토리 안에 머물고 싶은 사용자를 위한 피니시 중심 크림입니다.',
    ingredientHighlights: ['히알루론산', '나이아신아마이드', '글루타치온', '발효 성분'],
    mainIngredients: '히알루론산; 나이아신아마이드; 글루타치온',
    ingredientFunctions: [
      '수분감을 공급하고 피부를 더 탱탱하게 느끼게 합니다.',
      '브라이트닝과 장벽 서포트에 도움을 줍니다.',
      '항산화 기반의 브라이트닝 서포트를 제공합니다.',
    ],
    molecularScope: '톤업 브라이트닝 + 보습',
    detailNarrative:
      '톤업 화이트닝 크림은 보다 즉각적인 시각적 보정 효과를 주는 제품이지만, 나이아신아마이드와 글루타치온, 보습 서포트를 통해 브라이트닝 루틴 안에 자연스럽게 연결됩니다.',
    usageNotes: ['즉각적인 톤업 효과가 필요한 브라이트닝 루틴에서 사용하세요.'],
  },
  'rejo-derma-tranexamic-acid-serum': {
    displayName: '트라넥사믹 애시드 세럼',
    tagline: '색소 고민 루틴을 위한 집중 세럼.',
    shortDescription:
      '데일리 브라이트닝 루틴에서 색소 케어의 중심 단계로 자리 잡는 트라넥사믹 중심 세럼입니다.',
    ingredientHighlights: ['트라넥사믹 애시드 2%', '나이아신아마이드', '코직 애시드', '감초뿌리 추출물'],
    mainIngredients: '트라넥사믹 애시드 2%',
    ingredientFunctions: [
      '색소 불균형을 집중 케어하고 브라이트닝과 피부 진정에 도움을 줍니다.',
    ],
    molecularScope: '집중 색소 케어 + 결 정돈 + 탄탄한 인상',
    detailNarrative:
      '이 세럼은 라인업 안에서 가장 명확한 브라이트닝 앵커입니다. 트라넥사믹 애시드와 코직 애시드, 나이아신아마이드, 감초 추출물이 눈에 보이는 톤 케어 스토리를 분명하게 만듭니다.',
    usageNotes: ['고르지 않은 피부 톤을 겨냥한 루틴의 핵심 세럼 단계로 사용하세요.'],
  },
  'rejo-derma-bringtening-mts-serum': {
    displayName: '브라이트닝 MTS 세럼',
    tagline: '전문 케어 포맷의 브라이트닝 서포트.',
    shortDescription:
      '고급 브라이트닝 케어를 위한 MTS 포맷 세럼으로, 일상적인 세럼보다 프로토콜 제품으로 제안하는 것이 적합합니다.',
    ingredientHighlights: ['아스코빅 애시드', '나이아신아마이드', '소듐하이알루로네이트', '트라넥사믹 애시드'],
    mainIngredients: '아스코빅 애시드; 나이아신아마이드; 소듐하이알루로네이트',
    ingredientFunctions: [
      '항산화 서포트와 눈에 띄는 브라이트닝을 제공합니다.',
      '피부 톤 정돈과 피부 컨디션 서포트에 도움을 줍니다.',
      '수분을 끌어당겨 피부를 더 매끈하게 보이게 합니다.',
    ],
    molecularScope: '브라이트닝 + 보습 + 탄력 서포트',
    detailNarrative:
      '브라이트닝 MTS 세럼은 프로페셔널 포맷의 브라이트닝 제품으로 읽힙니다. 펩타이드, 글루타치온, 비타민, 트라넥사믹 애시드가 함께 작동해 일반 리테일 세럼보다 더 전문적인 인상을 줍니다.',
    usageNotes: ['일상용 세럼보다 어드밴스드 프로토콜 제품으로 설명하세요.'],
  },
  'rejo-derma-aqua-repair-mts-serum': {
    displayName: '아쿠아 리페어 MTS 세럼',
    tagline: '어드밴스드 케어를 위한 수분 중심 리페어 서포트.',
    shortDescription:
      '고급 루틴에서 피부가 더 많은 케어를 필요로 할 때 수분과 편안함을 서포트하는 리페어 중심 MTS 세럼입니다.',
    ingredientHighlights: ['나이아신아마이드', '세라마이드 NP', '비피다 발효 여과물', '마데카소사이드'],
    mainIngredients: '나이아신아마이드; 세라마이드 NP',
    ingredientFunctions: [
      '브라이트닝, 장벽 케어, 유수분 밸런스 서포트에 도움을 줍니다.',
      '장벽 구조를 보강하고 수분 손실을 줄이는 데 도움을 줍니다.',
    ],
    molecularScope: '보습 + 장벽 회복 + 탄력 서포트',
    detailNarrative:
      '아쿠아 리페어 MTS 세럼은 더 밝은 프로토콜 제품들과 균형을 맞추는 수분 중심 리커버리 카운터파트입니다. 발효 성분과 세라마이드, 마데카소사이드가 편안함과 수분감, 회복감을 강화합니다.',
    usageNotes: ['어드밴스드 리커버리 서포트 또는 클리닉 프로토콜 재고로 설명하세요.'],
  },
  'rejo-derma-heal-cream': {
    displayName: '힐 크림',
    tagline: '예민하고 불편한 피부 상태를 위한 리커버리 크림.',
    shortDescription:
      '자극받고 예민해진 피부에 진정감과 쿠션감, 서포트를 더해주는 보다 리치한 리커버리 크림입니다.',
    ingredientHighlights: ['센텔라아시아티카 추출물', '시어버터', '베타글루칸', '호호바씨오일'],
    mainIngredients: '센텔라아시아티카 추출물; 시어버터',
    ingredientFunctions: [
      '피부를 진정시키고 눈에 보이는 회복을 돕습니다.',
      '에몰리언트 보습막으로 피부 장벽을 보호합니다.',
    ],
    molecularScope: '진정 리페어 + 항염 장벽 케어',
    detailNarrative:
      '힐 크림은 오일과 버터, 진정 서포트 성분을 통해 더 리치한 회복 구간으로 깊게 들어갑니다. 가벼운 리페어 제품만으로는 부족한 피부 컨디션에 적합한 제품입니다.',
    usageNotes: ['기본 마무리 크림보다 더 강한 회복감이 필요한 루틴에 사용하세요.'],
  },
  'rejo-derma-heal-serum': {
    displayName: '힐 세럼',
    tagline: '스트레스 받은 피부를 위한 가벼운 리커버리 세럼.',
    shortDescription:
      '손상되었거나 민감해진 피부를 위해 힐링 스토리를 보다 가벼운 세럼 포맷으로 확장한 리커버리 세럼입니다.',
    ingredientHighlights: ['레티닐 팔미테이트', '살리실릭 애시드', '센텔라아시아티카', '소듐 DNA'],
    mainIngredients: '레티닐 팔미테이트; 살리실릭 애시드',
    ingredientFunctions: [
      '피부 턴오버를 돕고 결을 더 매끈하게 만듭니다.',
      '모공 속 각질 케어와 트러블 루틴 서포트에 도움을 줍니다.',
    ],
    molecularScope: '트러블 케어 + 재생 + 리서페이싱',
    detailNarrative:
      '힐 세럼은 스트레스 받은 피부를 위한 보다 가벼운 회복 옵션입니다. 식물 추출물과 아미노산, 소듐 DNA, 센텔라가 어우러져 편안함과 장벽 서포트 방향성을 유지합니다.',
    usageNotes: ['브라이트닝 히어로보다 서포티브 리커버리 세럼으로 포지셔닝하세요.'],
  },
};

export const systemStepLocalizationsKO: Record<string, { label: string; emphasis: string; body: string }> = {
  '01': {
    label: '클렌즈',
    emphasis: '피부 표면을 준비합니다.',
    body: '선크림, 메이크업, 일상 잔여물을 먼저 제거해 이후 단계가 더 깨끗하고 매끈하게 작동하도록 만듭니다.',
  },
  '02': {
    label: '리파인',
    emphasis: '피부 결을 정돈합니다.',
    body: '결을 다듬고 혼잡함을 관리해 브라이트닝 레이어가 더 맑고 균일한 피부 위에 자리 잡도록 돕습니다.',
  },
  '03': {
    label: '브라이트닝',
    emphasis: '불균일한 톤을 끊어냅니다.',
    body: '세럼과 크림 레이어를 꾸준히 쌓아 피부 톤을 보다 맑고 선명하게 가꾸는 단계입니다.',
  },
  '04': {
    label: '리페어',
    emphasis: '피부 장벽을 붙잡습니다.',
    body: '광채가 불편함 없이 유지되도록 피부 장벽을 서포트하고 수분감과 안정감을 오래 유지합니다.',
  },
  '05': {
    label: '프로텍트',
    emphasis: '루틴의 성과를 지켜냅니다.',
    body: '매일 선스크린으로 루틴 결과를 자외선으로부터 보호해 브라이트닝 케어의 지속력을 높입니다.',
  },
};

export const ingredientStoryLocalizationsKO: Record<string, { name: string; claim: string; body: string }> = {
  'Tranexamic Acid': {
    name: '트라넥사믹 애시드',
    claim: '톤 이브닝 서포트',
    body: '리조 더마에서 트라넥사믹 애시드는 브라이트닝 루틴의 명확한 앵커로 사용되며, 과장된 메시지보다 꾸준한 톤 케어에 집중합니다.',
  },
  'Beta-Glucan': {
    name: '베타글루칸',
    claim: '장벽 회복',
    body: '베타글루칸은 리커버리 라인업에 컴포트 중심의 성격을 부여하며, 더 강한 루틴 후 피부를 편안하게 돌보는 방향을 강화합니다.',
  },
  'Copper Tripeptide-1': {
    name: '카퍼 트라이펩타이드-1',
    claim: '구조적 서포트',
    body: '리조 더마의 펩타이드 스토리는 추상적인 안티에이징보다, 루틴의 다른 강한 단계가 작동하는 동안 피부 구조를 안정적으로 받쳐주는 데 더 가깝습니다.',
  },
  'Madecassoside': {
    name: '마데카소사이드',
    claim: '진정, 회복, 반복',
    body: '마데카소사이드는 리커버리 제품군 전반에 걸쳐 예민하고 지친 피부를 안정적으로 서포트하는 역할을 맡습니다.',
  },
  'Ferments & Humectants': {
    name: '발효 성분 & 보습 성분',
    claim: '리커버리 환경',
    body: '발효 성분과 보습 성분은 피부가 덜 건조하고 더 편안하며 회복력 있게 느껴지도록 설계된 제품군에서 반복적으로 등장합니다.',
  },
  'Arbutin & Niacinamide': {
    name: '알부틴 & 나이아신아마이드',
    claim: '눈에 보이는 브라이트닝 연속성',
    body: '이 조합은 크림과 피니시 제품까지 브라이트닝 레이어를 확장해, 톤 케어가 단일 세럼 슬롯에만 머물지 않도록 만듭니다.',
  },
};

export const familyCardLocalizationsKO: Record<string, { title: string; eyebrow: string; description: string }> = {
  'Launch Masks': {
    title: '론칭 마스크',
    eyebrow: '우선순위 01',
    description: '마스크 듀오가 첫인상을 이끌고, 동시에 더 넓은 루틴 세계관으로 자연스럽게 연결됩니다.',
  },
  'Daily Routine': {
    title: '데일리 루틴',
    eyebrow: '데일리 케어',
    description: '매일 쓰는 핵심 제품군은 브랜드를 더 실용적이고 반복 가능하며 이해하기 쉽게 만듭니다.',
  },
  'Professional Protocols': {
    title: '프로페셔널 프로토콜',
    eyebrow: '어드밴스드 사용',
    description: '프로토콜 중심 제품은 클리닉, 파트너, 어드밴스드 케어 루틴에서 브랜드의 전문성을 더 선명하게 보여줍니다.',
  },
};

export const galleryMomentLocalizationsKO: Record<string, { title: string; body: string }> = {
  'Barrier Recovery': {
    title: '장벽 리커버리',
    body: '스트레스 받은 피부와 흔들린 장벽 상태를 위한 보다 차분한 리커버리 제품군입니다.',
  },
  'Tone Correction': {
    title: '톤 코렉션',
    body: '세럼과 브라이트닝 피니시가 여러 제형 안에서 하나의 연결된 시스템처럼 작동합니다.',
  },
  'Professional Protocol': {
    title: '프로페셔널 프로토콜',
    body: '각질 케어와 MTS 사용을 단발성 단계가 아니라 구조화된 프로토콜처럼 보이게 하는 어드밴스드 제품군입니다.',
  },
};
