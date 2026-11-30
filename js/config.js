/**
 * 문수로 비스타 더파크 - 분양팀 공식 문의 및 방문예약 홈페이지 설정
 * 정식 공식 홈페이지(https://munsuro-vista-park.com/) 원본 고화질 에셋 & 영상 100% 반영
 */
const SITE_CONFIG = {
  // 분양팀 대표번호 및 기본 설정
  salesTeam: {
    phone: "1866-4660",
    phoneHref: "tel:1866-4660",
    operationTitle: "문수로 비스타 더파크 분양홍보관",
    parkingNotice: "방문 예약 후 방문하시면 사은품 증정 혜택과 함께 전담 상담사의 안내로 더욱 쾌적하게 관람하실 수 있습니다."
  },

  // 단지 기본 정보
  complex: {
    name: "문수로 비스타 더파크",
    engName: "MUNSURO VISTA THE PARK",
    builder: "(주)동원개발",
    siteLocation: "울산 남구 무거동 1615-1번지(무거삼호지구 11BL) 일원",
    modelHouseLocation: "울산 남구 달동 979번지",
    scale: "지하 3층 ~ 지상 18층, 10개동 총 700세대",
    types: "전용 68㎡ · 84㎡A · 84㎡B",
    naverMapSite: "https://naver.me/Frio3LNF",
    kakaoMapSite: "https://kko.to/IQ5pyaZZv-",
    naverMapModel: "https://naver.me/G5kF5nTS",
    kakaoMapModel: "https://kko.to/uzV3nGJ2Cu"
  },

  // 관리자 설정 (단축키 Ctrl+Shift+A 또는 /#admin 으로만 접속)
  admin: {
    password: "1234",
    storageKey: "munsuro_vista_visit_reservations_v2"
  },

  // 네이버 검색광고 전환추적 (프리미엄 로그분석 공통키)
  analytics: {
    naverWcsId: "" // 네이버 검색광고 > 도구 > 프리미엄 로그분석에서 발급된 공통키 (예: "s_xxxxxxxxxxxx")
  },

  // 전체 메뉴 및 서브페이지 라우팅 데이터 (정식 홈페이지 munsuro-vista-park.com 고화질 이미지 & 유튜브 영상 & 360 VR 완벽 연동)
  menus: [
    {
      id: "business",
      title: "사업안내",
      defaultPath: "/76",
      items: [
        {
          path: "/76",
          key: "overview",
          title: "사업개요",
          subTitle: "새·옥동의 시작! 약 5,300여 세대 남구 신도시의 중심 700세대 대단지",
          images: ["https://munsuro-vista-park.com/images/info/overview1_260902.jpg"]
        },
        {
          path: "/111",
          key: "location",
          title: "입지환경",
          subTitle: "삼호산과 태화강 사이, 옥동 생활권을 누리는 프리미엄 입지",
          images: ["https://munsuro-vista-park.com/images/info/location-environment1_260914.jpg"]
        },
        {
          path: "/112",
          key: "location-video",
          title: "입지영상",
          subTitle: "문수로 비스타 더파크 입지환경 프리미엄 영상",
          videos: [
            {
              title: "문수로 비스타 더파크 입지안내 공식 영상",
              embedUrl: "https://www.youtube.com/embed/z9hf17eIJF8?rel=0&enablejsapi=1"
            }
          ]
        },
        {
          path: "/113",
          key: "premium",
          title: "프리미엄",
          subTitle: "문수로 비스타 더파크만의 NEW PREMIUM 7",
          images: ["https://munsuro-vista-park.com/images/info/premium1_260903.jpg"]
        },
        {
          path: "/114",
          key: "brand",
          title: "브랜드 소개",
          subTitle: "부울경 1위 51년 건설명가 동원개발 비스타(VISTA)",
          images: ["https://munsuro-vista-park.com/images/info/brand1_260724.jpg"]
        },
        {
          path: "/115",
          key: "directions",
          title: "오시는길",
          subTitle: "문수로 비스타 더파크 견본주택 및 현장 위치 안내",
          images: ["https://munsuro-vista-park.com/images/info/direction1_260713.jpg"]
        }
      ]
    },
    {
      id: "complex",
      title: "단지안내",
      defaultPath: "/79",
      items: [
        {
          path: "/79",
          key: "complex-special",
          title: "단지특화",
          subTitle: "남구 가장 푸른 700세대 공원형 청정 대단지",
          images: ["https://munsuro-vista-park.com/images/complex-info/special-plan1.jpg?v=3"]
        },
        {
          path: "/116",
          key: "landscape-video",
          title: "조경특화영상",
          subTitle: "자연과 예술이 어우러진 단지 조경 특화 영상",
          videos: [
            {
              title: "문수로 비스타 더파크 조경특화 공식 영상",
              embedUrl: "https://www.youtube.com/embed/TtZ9i3lof9w?rel=0&enablejsapi=1"
            }
          ]
        },
        {
          path: "/117",
          key: "complex-design",
          title: "단지설계",
          subTitle: "채광과 통풍을 극대화한 남향 위주 단지 설계",
          images: ["https://munsuro-vista-park.com/images/complex-info/plan1.jpg"]
        },
        {
          path: "/118",
          key: "complex-layout",
          title: "단지배치도",
          subTitle: "68A(86세대) · 68B(1세대) · 84A(404세대) · 84B(209세대) 총 700세대 동호수 배치",
          images: ["https://munsuro-vista-park.com/images/complex-info/layout1.jpg"]
        },
        {
          path: "/119",
          key: "community",
          title: "커뮤니티",
          subTitle: "입주민의 자부심을 높이는 고품격 커뮤니티 센터",
          images: ["https://munsuro-vista-park.com/images/complex-info/community1.jpg"]
        },
        {
          path: "/120",
          key: "system",
          title: "시스템",
          subTitle: "더 편리하고 안전한 첨단 스마트 리빙 시스템",
          images: ["https://munsuro-vista-park.com/images/complex-info/system1_260915.jpg"]
        },
        {
          path: "/121",
          key: "telecom",
          title: "이동통신설비협의서",
          subTitle: "문수로 비스타 더파크 이동통신 구내통신선로 설비 협의서",
          images: [
            "https://munsuro-vista-park.com/images/complex-info/telecom1_1.jpg",
            "https://munsuro-vista-park.com/images/complex-info/telecom1_2.jpg",
            "https://munsuro-vista-park.com/images/complex-info/telecom1_3.jpg"
          ]
        }
      ]
    },
    {
      id: "unit",
      title: "세대안내",
      defaultPath: "/125",
      items: [
        {
          path: "/125",
          key: "floor-68",
          title: "평면정보",
          tabGroup: "floorplan",
          tabLabel: "68㎡",
          subTitle: "전용 68㎡ 평면안내 (총 87세대)",
          images: ["https://munsuro-vista-park.com/images/space/unit_68_260915.jpg"],
          tabs: [
            { path: "/125", label: "68㎡" },
            { path: "/126", label: "84㎡A" },
            { path: "/127", label: "84㎡B" }
          ]
        },
        {
          path: "/126",
          key: "floor-84a",
          title: "평면정보",
          tabGroup: "floorplan",
          tabLabel: "84㎡A",
          hiddenInNav: true,
          subTitle: "전용 84㎡A 평면안내 (총 404세대)",
          images: ["https://munsuro-vista-park.com/images/space/unit_84a_260915.jpg"],
          tabs: [
            { path: "/125", label: "68㎡" },
            { path: "/126", label: "84㎡A" },
            { path: "/127", label: "84㎡B" }
          ]
        },
        {
          path: "/127",
          key: "floor-84b",
          title: "평면정보",
          tabGroup: "floorplan",
          tabLabel: "84㎡B",
          hiddenInNav: true,
          subTitle: "전용 84㎡B 평면안내 (총 209세대)",
          images: ["https://munsuro-vista-park.com/images/space/unit_84b_260915.jpg"],
          tabs: [
            { path: "/125", label: "68㎡" },
            { path: "/126", label: "84㎡A" },
            { path: "/127", label: "84㎡B" }
          ]
        },
        {
          path: "/emodel-84a",
          key: "emodel-84a",
          title: "E-모델하우스",
          tabGroup: "emodel",
          tabLabel: "84㎡A VR",
          subTitle: "전용 84㎡A 360° 사이버 모델하우스 VR 투어",
          vrEmbedUrl: "https://munsuro-vista-park.com/evr/84A/vtour/tour.html",
          tabs: [
            { path: "/emodel-84a", label: "84㎡A E-모델하우스" },
            { path: "/emodel-84b", label: "84㎡B E-모델하우스" }
          ]
        },
        {
          path: "/emodel-84b",
          key: "emodel-84b",
          title: "E-모델하우스",
          tabGroup: "emodel",
          tabLabel: "84㎡B VR",
          hiddenInNav: true,
          subTitle: "전용 84㎡B 360° 사이버 모델하우스 VR 투어",
          vrEmbedUrl: "https://munsuro-vista-park.com/evr/84B/vtour/tour.html",
          tabs: [
            { path: "/emodel-84a", label: "84㎡A E-모델하우스" },
            { path: "/emodel-84b", label: "84㎡B E-모델하우스" }
          ]
        },
        {
          path: "/129",
          key: "interior-84a",
          title: "인테리어",
          tabGroup: "interior",
          tabLabel: "84㎡A",
          subTitle: "전용 84㎡A 모델하우스 유니트 인테리어",
          images: ["https://munsuro-vista-park.com/images/space/interior_84a.jpg"],
          tabs: [
            { path: "/129", label: "84㎡A" },
            { path: "/130", label: "84㎡B" }
          ]
        },
        {
          path: "/130",
          key: "interior-84b",
          title: "인테리어",
          tabGroup: "interior",
          tabLabel: "84㎡B",
          hiddenInNav: true,
          subTitle: "전용 84㎡B 모델하우스 유니트 인테리어",
          images: ["https://munsuro-vista-park.com/images/space/interior_84b.jpg"],
          tabs: [
            { path: "/129", label: "84㎡A" },
            { path: "/130", label: "84㎡B" }
          ]
        },
        {
          path: "/131",
          key: "materials",
          title: "마감재리스트",
          subTitle: "타입별 마감자재 목록표 확인 및 PDF 다운로드",
          images: ["https://munsuro-vista-park.com/images/space/finish_list1.jpg"],
          pdfs: [
            { label: "68㎡ 마감자재 목록표 (미건립) PDF 다운로드", url: "https://munsuro-vista-park.com/free/%EB%AC%B8%EC%88%98%EB%A1%9C%20%EB%B9%84%EC%8A%A4%ED%83%80%20%EB%8D%94%ED%8C%8C%ED%81%AC_%EB%A7%88%EA%B0%90%EC%9E%90%EC%9E%AC%20%EB%AA%A9%EB%A1%9D%ED%91%9C_68%E3%8E%A1(%EB%AF%B8%EA%B1%B4%EB%A6%BD).pdf" },
            { label: "84㎡A 마감자재 목록표 (건립) PDF 다운로드", url: "https://munsuro-vista-park.com/free/%EB%AC%B8%EC%88%98%EB%A1%9C%20%EB%B9%84%EC%8A%A4%ED%83%80%20%EB%8D%94%ED%8C%8C%ED%81%AC_%EB%A7%88%EA%B0%90%EC%9E%90%EC%9E%AC%20%EB%AA%A9%EB%A1%9D%ED%91%9C_84%E3%8E%A1A(%EA%B1%B4%EB%A6%BD).pdf" },
            { label: "84㎡B 마감자재 목록표 (건립) PDF 다운로드", url: "https://munsuro-vista-park.com/free/%EB%AC%B8%EC%88%98%EB%A1%9C%20%EB%B9%84%EC%8A%A4%ED%83%80%20%EB%8D%94%ED%8C%8C%ED%81%AC_%EB%A7%88%EA%B0%90%EC%9E%90%EC%9E%AC%20%EB%AA%A9%EB%A1%9D%ED%91%9C_84%E3%8E%A1B(%EA%B1%B4%EB%A6%BD).pdf" }
          ]
        }
      ]
    },
    {
      id: "sales",
      title: "분양안내",
      defaultPath: "/132",
      items: [
        {
          path: "/132",
          key: "special-items",
          title: "특별제공품목",
          subTitle: "발코니 확장 시 무상 제공되는 프리미엄 옵션 혜택 (THE DREAM)",
          images: ["https://munsuro-vista-park.com/images/sale-info/thedream1.jpg?v=1"]
        },
        {
          path: "/133",
          key: "schedule",
          title: "분양일정",
          subTitle: "문수로 비스타 더파크 분양일정 안내",
          images: ["https://munsuro-vista-park.com/images/sale-info/schedule1.jpg?v=1"]
        },
        {
          path: "/134",
          key: "notice",
          title: "모집공고",
          subTitle: "문수로 비스타 더파크 입주자모집공고문 확인 및 다운로드",
          images: ["https://munsuro-vista-park.com/images/sale-info/recruit1.jpg"],
          pdfs: [
            { label: "입주자모집공고 (축약본) PDF 다운로드", url: "https://munsuro-vista-park.com/free/%EB%AC%B8%EC%88%98%EB%A1%9C%20%EB%B9%84%EC%8A%A4%ED%83%80%20%EB%8D%94%ED%8C%8C%ED%81%AC_%EC%9E%85%EC%A3%BC%EC%9E%90%EB%AA%A8%EC%A7%91%EA%B3%B5%EA%B3%A0_%EC%B6%95%EC%95%BD.pdf" },
            { label: "입주자모집공고 (전문) PDF 다운로드", url: "https://munsuro-vista-park.com/free/%EB%AC%B8%EC%88%98%EB%A1%9C%20%EB%B9%84%EC%8A%A4%ED%83%80%20%EB%8D%94%ED%8C%8C%ED%81%AC_%EC%9E%85%EC%A3%BC%EC%9E%90%EB%AA%A8%EC%A7%91%EA%B3%B5%EA%B3%A0_%EC%A0%84%EB%AC%B8.pdf" }
          ]
        },
        {
          path: "/135",
          key: "supply",
          title: "공급안내",
          subTitle: "1차 계약금 500만원(5% 분납) · 중도금 60% 전액 무이자",
          images: ["https://munsuro-vista-park.com/images/sale-info/supply1.jpg"]
        },
        {
          path: "/136",
          key: "stamp-tax",
          title: "인지세납부안내",
          subTitle: "부동산 분양계약서 인지세 납부 절차 안내",
          images: ["https://munsuro-vista-park.com/images/sale-info/stamp1.jpg?v=1"]
        }
      ]
    },
    {
      id: "pr",
      title: "홍보센터",
      defaultPath: "/138",
      items: [
        {
          path: "/138",
          key: "pr-video",
          title: "홍보영상",
          subTitle: "문수로 비스타 더파크 공식 홍보영상",
          videos: [
            {
              title: "문수로 비스타 더파크 공식 홍보영상",
              embedUrl: "https://www.youtube.com/embed/tJpKefoJ4WA?rel=0&enablejsapi=1"
            }
          ]
        },
        {
          path: "/short-form",
          key: "short-form",
          title: "숏폼영상",
          subTitle: "핵심만 빠르게 보는 문수로 비스타 더파크 숏폼 영상 시리즈",
          videos: [
            {
              title: "1편 : 울산이 기다린 새옥동의 시작",
              embedUrl: "https://www.youtube.com/embed/UDwiA5SGAiY?rel=0&enablejsapi=1"
            },
            {
              title: "2편 : 답답하게 닫고 살래? 쾌적한 공원형 대단지",
              embedUrl: "https://www.youtube.com/embed/ZqZTXjYfZSM?rel=0&enablejsapi=1"
            },
            {
              title: "3편 : 문수로 비스타 더파크 제품특화",
              embedUrl: "https://www.youtube.com/embed/GLckzOQhAHw?rel=0&enablejsapi=1"
            }
          ]
        },
        {
          path: "/youtube-pr",
          key: "youtube-pr",
          title: "유튜버영상",
          subTitle: "미리보는 울산 무거 삼호동의 완성된 모습! 문수로 비스타 더파크",
          videos: [
            {
              title: "여기가 이렇게 바뀐다고?! 미리보는 울산 무거 삼호동의 완성된 모습!",
              embedUrl: "https://www.youtube.com/embed/hJ1cGU_wFZQ?rel=0&enablejsapi=1"
            }
          ]
        },
        {
          path: "/magazine",
          key: "magazine",
          title: "홍보매거진",
          subTitle: "문수로 비스타 더파크 프리미엄 홍보 매거진",
          images: ["https://munsuro-vista-park.com/images/customer/magazine1_260903.jpg"]
        },
        {
          path: "/139",
          key: "event",
          title: "이벤트 발표",
          subTitle: "관심고객등록 이벤트 당첨자 안내",
          images: ["https://munsuro-vista-park.com/images/customer/event_winner1.jpg"]
        }
      ]
    },
    {
      id: "reservation",
      title: "방문예약",
      defaultPath: "/104",
      items: [
        {
          path: "/104",
          key: "reservation",
          title: "방문예약",
          subTitle: "견본주택 방문예약 및 선착순 동호지정 상담 신청",
          isReservationPage: true
        }
      ]
    }
  ]
};
