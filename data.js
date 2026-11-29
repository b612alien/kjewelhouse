// Localized supplier and portfolio fields accept ko, ja, and en.
const suppliers = [
  {
    "id": "gyeol",
    "slug": "gyeol",
    "name": "GYEOL STUDIO",
    "supplierType": "hybrid",
    "services": [
      "wholesale",
      "oem",
      "odm"
    ],
    "materials": [
      "silver"
    ],
    "productCategories": [
      "rings",
      "bracelets"
    ],
    "styles": [
      "organic"
    ],
    "wholesaleMOQ": 10,
    "productionMOQ": 2,
    "leadTime": 28,
    "sampleAvailability": true,
    "reorderAvailability": null,
    "images": [
      "assets/jewel-1.jpg"
    ],
    "descriptions": {
      "ko": "망치 자국을 살려 금속의 표면을 빚는 소량 제작 공방.",
      "ja": "槌目を活かして金属の表情をつくる少量制作の工房。",
      "en": "A small-batch workshop that builds metal surfaces around the marks of the hammer."
    },
    "locations": {
      "ko": "서울 종로",
      "ja": "ソウル・鍾路",
      "en": "Jongno, Seoul"
    },
    "portfolio": [
      {
        "name": {
          "ko": "결의 반지",
          "ja": "槌目のリング",
          "en": "Hammered Grain Ring"
        },
        "image": "assets/jewel-11.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "mun",
    "slug": "mun",
    "name": "MUN FORGE",
    "supplierType": "atelier",
    "services": [
      "oem"
    ],
    "materials": [
      "silver"
    ],
    "productCategories": [
      "rings",
      "bracelets"
    ],
    "styles": [
      "organic"
    ],
    "wholesaleMOQ": null,
    "productionMOQ": 2,
    "leadTime": 35,
    "sampleAvailability": true,
    "reorderAvailability": null,
    "images": [
      "assets/jewel-2.jpg"
    ],
    "descriptions": {
      "ko": "단조와 산화 착색으로 어두운 색감의 은 장신구를 만듭니다.",
      "ja": "鍛造といぶし加工で深い色合いの銀装身具を制作します。",
      "en": "Forging and oxidation give this workshop’s silver pieces their dark finish."
    },
    "locations": {
      "ko": "경기 수원",
      "ja": "京畿道・水原",
      "en": "Suwon, Gyeonggi"
    },
    "portfolio": [
      {
        "name": {
          "ko": "현무암 링",
          "ja": "玄武岩リング",
          "en": "Basalt Ring"
        },
        "image": "assets/jewel-2.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "cheong",
    "slug": "cheong",
    "name": "CHEONG ENAMEL",
    "supplierType": "atelier",
    "services": [
      "oem",
      "odm"
    ],
    "materials": [
      "silver",
      "other"
    ],
    "productCategories": [
      "earrings",
      "necklaces"
    ],
    "styles": [
      "color"
    ],
    "wholesaleMOQ": null,
    "productionMOQ": 4,
    "leadTime": 42,
    "sampleAvailability": null,
    "reorderAvailability": null,
    "images": [
      "assets/jewel-3.jpg"
    ],
    "descriptions": {
      "ko": "유리질 에나멜을 여러 번 구워 선명한 색을 완성합니다.",
      "ja": "ガラス質の七宝釉薬を重ねて焼き、鮮やかな色を生み出します。",
      "en": "Layers of vitreous enamel are kiln-fired to achieve saturated color."
    },
    "locations": {
      "ko": "대구 중구",
      "ja": "大邱・中区",
      "en": "Jung-gu, Daegu"
    },
    "portfolio": [
      {
        "name": {
          "ko": "청연 이어링",
          "ja": "コバルト七宝のピアス",
          "en": "Cobalt Enamel Earrings"
        },
        "image": "assets/jewel-3.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "daram",
    "slug": "daram",
    "name": "DARAM OBJECTS",
    "supplierType": "atelier",
    "services": [
      "oem"
    ],
    "materials": [
      "silver",
      "other"
    ],
    "productCategories": [
      "necklaces",
      "earrings"
    ],
    "styles": [
      "color"
    ],
    "wholesaleMOQ": null,
    "productionMOQ": 2,
    "leadTime": 42,
    "sampleAvailability": true,
    "reorderAvailability": null,
    "images": [
      "assets/jewel-4.jpg"
    ],
    "descriptions": {
      "ko": "옥을 손으로 연마하고 은으로 테를 둘러 자연스러운 색과 결을 살립니다.",
      "ja": "手磨きした翡翠を銀の枠で包み、自然な色と模様を引き出します。",
      "en": "Hand-polished jade is framed in silver to reveal its natural color and grain."
    },
    "locations": {
      "ko": "전주 완산",
      "ja": "全州・完山",
      "en": "Wansan, Jeonju"
    },
    "portfolio": [
      {
        "name": {
          "ko": "옅은 숲 펜던트",
          "ja": "淡い森のペンダント",
          "en": "Pale Forest Pendant"
        },
        "image": "assets/jewel-4.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "sori",
    "slug": "sori",
    "name": "SORI METAL",
    "supplierType": "atelier",
    "services": [
      "oem",
      "odm"
    ],
    "materials": [
      "14k"
    ],
    "productCategories": [
      "rings",
      "bracelets",
      "necklaces"
    ],
    "styles": [
      "minimal"
    ],
    "wholesaleMOQ": null,
    "productionMOQ": 2,
    "leadTime": 28,
    "sampleAvailability": true,
    "reorderAvailability": null,
    "images": [
      "assets/jewel-5.jpg"
    ],
    "descriptions": {
      "ko": "가는 금선을 꼬아 가볍고 유연한 형태의 장신구를 제작합니다.",
      "ja": "細い金線を撚り、軽やかでしなやかな形の装身具をつくります。",
      "en": "Fine gold wire is twisted into light, fluid forms."
    },
    "locations": {
      "ko": "부산 영도",
      "ja": "釜山・影島",
      "en": "Yeongdo, Busan"
    },
    "portfolio": [
      {
        "name": {
          "ko": "흐름 링",
          "ja": "フローリング",
          "en": "Flow Ring"
        },
        "image": "assets/jewel-5.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "eun",
    "slug": "eun",
    "name": "EUN FORM",
    "supplierType": "hybrid",
    "services": [
      "wholesale",
      "oem"
    ],
    "materials": [
      "silver"
    ],
    "productCategories": [
      "bracelets"
    ],
    "styles": [
      "minimal"
    ],
    "wholesaleMOQ": 12,
    "productionMOQ": 20,
    "leadTime": 28,
    "sampleAvailability": null,
    "reorderAvailability": true,
    "images": [
      "assets/jewel-6.jpg"
    ],
    "descriptions": {
      "ko": "건축적인 비례와 무광 표면을 탐구하는 실버 주얼리 브랜드.",
      "ja": "建築的なプロポーションとマットな質感を探求するシルバージュエリーブランド。",
      "en": "A silver jewelry label exploring architectural proportions and matte surfaces."
    },
    "locations": {
      "ko": "서울 성동",
      "ja": "ソウル・城東",
      "en": "Seongdong, Seoul"
    },
    "portfolio": [
      {
        "name": {
          "ko": "아치 커프",
          "ja": "アークカフ",
          "en": "Arc Cuff"
        },
        "image": "assets/jewel-6.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "mulgyeol",
    "slug": "mulgyeol",
    "name": "MULGYEOL",
    "supplierType": "brand",
    "services": [
      "wholesale"
    ],
    "materials": [
      "silver",
      "other"
    ],
    "productCategories": [
      "earrings"
    ],
    "styles": [
      "organic"
    ],
    "wholesaleMOQ": 10,
    "productionMOQ": null,
    "leadTime": 35,
    "sampleAvailability": true,
    "reorderAvailability": true,
    "images": [
      "assets/jewel-7.jpg"
    ],
    "descriptions": {
      "ko": "담수진주가 지닌 서로 다른 형태를 그대로 드러냅니다.",
      "ja": "一粒ずつ異なる淡水真珠の形をそのまま活かします。",
      "en": "Freshwater pearls are selected for individually expressive shapes."
    },
    "locations": {
      "ko": "제주 제주시",
      "ja": "済州・済州市",
      "en": "Jeju City"
    },
    "portfolio": [
      {
        "name": {
          "ko": "잔물결 이어링",
          "ja": "さざ波のパールピアス",
          "en": "Ripple Pearl Earrings"
        },
        "image": "assets/jewel-7.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "heuk",
    "slug": "heuk",
    "name": "HEUK EDITIONS",
    "supplierType": "brand",
    "services": [
      "wholesale"
    ],
    "materials": [
      "silver",
      "other"
    ],
    "productCategories": [
      "rings"
    ],
    "styles": [
      "minimal"
    ],
    "wholesaleMOQ": 12,
    "productionMOQ": null,
    "leadTime": 35,
    "sampleAvailability": true,
    "reorderAvailability": true,
    "images": [
      "assets/jewel-8.jpg"
    ],
    "descriptions": {
      "ko": "검은 원석과 은의 대비를 간결한 형태에 담습니다.",
      "ja": "黒い天然石と銀のコントラストを端正な形に落とし込みます。",
      "en": "Black gemstones and silver meet in spare, graphic shapes."
    },
    "locations": {
      "ko": "광주 동구",
      "ja": "光州・東区",
      "en": "Dong-gu, Gwangju"
    },
    "portfolio": [
      {
        "name": {
          "ko": "월식 시그넷",
          "ja": "月食のシグネットリング",
          "en": "Eclipse Signet"
        },
        "image": "assets/jewel-8.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "noyul",
    "slug": "noyul",
    "name": "NOYUL",
    "supplierType": "brand",
    "services": [
      "wholesale"
    ],
    "materials": [
      "14k"
    ],
    "productCategories": [
      "necklaces"
    ],
    "styles": [
      "minimal"
    ],
    "wholesaleMOQ": 8,
    "productionMOQ": null,
    "leadTime": 28,
    "sampleAvailability": null,
    "reorderAvailability": true,
    "images": [
      "assets/jewel-9.jpg"
    ],
    "descriptions": {
      "ko": "일상에서 여러 길이로 겹쳐 착용하기 좋은 골드 주얼리를 선보입니다.",
      "ja": "長さの異なる重ね着けが楽しめる、温かみのあるゴールドジュエリー。",
      "en": "Warm-toned gold jewelry designed to layer at different lengths."
    },
    "locations": {
      "ko": "서울 용산",
      "ja": "ソウル・龍山",
      "en": "Yongsan, Seoul"
    },
    "portfolio": [
      {
        "name": {
          "ko": "여운 네크리스",
          "ja": "余韻のネックレス",
          "en": "Afterglow Necklace"
        },
        "image": "assets/jewel-9.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  },
  {
    "id": "boro",
    "slug": "boro",
    "name": "BORO STONES",
    "supplierType": "brand",
    "services": [
      "wholesale"
    ],
    "materials": [
      "silver",
      "other"
    ],
    "productCategories": [
      "earrings"
    ],
    "styles": [
      "color"
    ],
    "wholesaleMOQ": 10,
    "productionMOQ": null,
    "leadTime": null,
    "sampleAvailability": true,
    "reorderAvailability": true,
    "images": [
      "assets/jewel-10.jpg"
    ],
    "descriptions": {
      "ko": "크기와 빛깔이 다른 원석을 비대칭으로 배열합니다.",
      "ja": "色と大きさの異なる天然石を左右非対称に配します。",
      "en": "Gemstones in different hues and sizes are arranged in asymmetric pairs."
    },
    "locations": {
      "ko": "인천 중구",
      "ja": "仁川・中区",
      "en": "Jung-gu, Incheon"
    },
    "portfolio": [
      {
        "name": {
          "ko": "색의 조각 이어링",
          "ja": "色のかけらのピアス",
          "en": "Chromatic Pair"
        },
        "image": "assets/jewel-10.jpg"
      }
    ],
    "verifiedAt": null,
    "specSheetUrl": null,
    "demo": true
  }
];
