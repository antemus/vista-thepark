// Vercel Serverless Function: GET /api/render?route=...
// 서브페이지별 고유 SEO 메타태그(<title>, description, canonical, OG, BreadcrumbList JSON-LD) 서버사이드 주입
const fs = require('node:fs');
const path = require('node:path');

const BASE_URL = 'https://munsuro-vista-park.co.kr';

const PATH_REDIRECTS = {
  '/37': '/',
  '/39': '/76',
  '/47': '/79',
  '/89': '/125',
  '/90': '/125',
  '/128': '/129',
  '/92': '/132',
  '/97': '/138',
  '/info/overview': '/76',
  '/info/location-environment': '/111',
  '/info/loc-pr': '/112',
  '/info/premium': '/113',
  '/info/brand': '/114',
  '/info/direction': '/115',
  '/complex-info/special-plan': '/79',
  '/complex-info/gardening-pr': '/116',
  '/complex-info/plan': '/117',
  '/complex-info/layout': '/118',
  '/complex-info/community': '/119',
  '/complex-info/system': '/120',
  '/complex-info/telecom': '/121',
  '/space/unit': '/125',
  '/space/emodel': '/emodel-84a',
  '/space/interior': '/129',
  '/space/finish_list': '/131',
  '/sale-info/thedream': '/132',
  '/sale-info/schedule': '/133',
  '/sale-info/recruit': '/134',
  '/sale-info/supply': '/135',
  '/sale-info/stamp': '/136',
  '/customer/pr-video': '/138',
  '/customer/short-form': '/short-form',
  '/customer/youtube-pr': '/youtube-pr',
  '/customer/magazine': '/magazine',
  '/customer/event_win': '/139',
  '/customer/client': '/104'
};

const ROUTE_META = {
  '/76': {
    title: '문수로 비스타 더파크 사업개요 | 700세대 대단지',
    desc: '울산 남구 무거동 1615-1번지 지하3층~지상18층 10개동 총 700세대. 동원개발 시공 문수로 비스타 더파크 사업개요.',
    group: '사업안내',
    groupPath: '/76',
    name: '사업개요'
  },
  '/111': {
    title: '문수로 비스타 더파크 입지환경 | 옥동 생활권',
    desc: '삼호산·태화강 숲세권, 옥현초·삼호중·옥동학원가, 문수로 우회도로 및 트램 1호선 수혜 입지환경 안내.',
    group: '사업안내',
    groupPath: '/76',
    name: '입지환경'
  },
  '/112': {
    title: '문수로 비스타 더파크 입지영상 | 공식 안내',
    desc: '울산 남구 무거삼호지구 문수로 비스타 더파크 핵심 입지환경과 미래가치를 영상으로 확인하세요.',
    group: '사업안내',
    groupPath: '/76',
    name: '입지영상'
  },
  '/113': {
    title: '문수로 비스타 더파크 프리미엄 | NEW PREMIUM 7',
    desc: '옥동 생활인프라, 청정 자연, 명문학군, 쾌속교통, 68·84㎡ 대단지, 동원개발 비스타 브랜드 프리미엄.',
    group: '사업안내',
    groupPath: '/76',
    name: '프리미엄'
  },
  '/114': {
    title: '문수로 비스타 더파크 브랜드 소개 | 동원개발 비스타',
    desc: '51년 건설명가 부울경 1위 동원개발의 프리미엄 주거 브랜드 비스타(VISTA) 소개.',
    group: '사업안내',
    groupPath: '/76',
    name: '브랜드 소개'
  },
  '/115': {
    title: '문수로 비스타 더파크 오시는길 | 모델하우스 위치',
    desc: '견본주택 울산 남구 달동 979번지, 사업지 무거동 1615-1번지 오시는길 및 지도 안내. 문의 1866-4660',
    group: '사업안내',
    groupPath: '/76',
    name: '오시는길'
  },
  '/79': {
    title: '문수로 비스타 더파크 단지특화 | 공원형 대단지',
    desc: '지상 차 없는 청정 공원형 설계, 삼성물산 에버스케이프 조경 특화 및 세대창고 제공 단지 안내.',
    group: '단지안내',
    groupPath: '/79',
    name: '단지특화'
  },
  '/116': {
    title: '문수로 비스타 더파크 조경특화영상 | 에버스케이프',
    desc: '삼성물산 에버스케이프 프리미엄 조경이 어우러진 문수로 비스타 더파크 조경특화 공식 영상.',
    group: '단지안내',
    groupPath: '/79',
    name: '조경특화영상'
  },
  '/117': {
    title: '문수로 비스타 더파크 단지설계 | 남향 위주 배치',
    desc: '채광과 통풍을 극대화한 남향 위주 동배치와 여유로운 세대당 1.4대 주차 단지설계 안내.',
    group: '단지안내',
    groupPath: '/79',
    name: '단지설계'
  },
  '/118': {
    title: '문수로 비스타 더파크 단지배치도 | 동호수 배치',
    desc: '68A 86세대, 68B 1세대, 84A 404세대, 84B 209세대 총 700세대 문수로 비스타 더파크 단지배치도.',
    group: '단지안내',
    groupPath: '/79',
    name: '단지배치도'
  },
  '/119': {
    title: '문수로 비스타 더파크 커뮤니티 | 입주민 시설',
    desc: '피트니스, 실내골프연습장, 독서실 등 입주민의 품격을 높이는 문수로 비스타 더파크 커뮤니티 안내.',
    group: '단지안내',
    groupPath: '/79',
    name: '커뮤니티'
  },
  '/120': {
    title: '문수로 비스타 더파크 시스템 | 스마트 IoT',
    desc: '첨단 스마트 홈 IoT, 미세먼지 저감, 보안·에너지 절감 시스템 안내.',
    group: '단지안내',
    groupPath: '/79',
    name: '시스템'
  },
  '/121': {
    title: '문수로 비스타 더파크 이동통신설비협의서',
    desc: '문수로 비스타 더파크 구내 이동통신설비 협의서 안내.',
    group: '단지안내',
    groupPath: '/79',
    name: '이동통신설비협의서'
  },
  '/125': {
    title: '문수로 비스타 더파크 68㎡ 평면도 | 세대안내',
    desc: '전용 68㎡ 총 87세대 혁신 평면도, 면적표 및 확장 옵션 안내. 문수로 비스타 더파크 분양문의 1866-4660',
    group: '세대안내',
    groupPath: '/125',
    name: '평면정보 68㎡'
  },
  '/126': {
    title: '문수로 비스타 더파크 84㎡A 평면도 | 세대안내',
    desc: '전용 84㎡A 총 404세대 주력 평면도, 면적표 및 확장 옵션 안내. 문수로 비스타 더파크 분양문의 1866-4660',
    group: '세대안내',
    groupPath: '/125',
    name: '평면정보 84㎡A'
  },
  '/127': {
    title: '문수로 비스타 더파크 84㎡B 평면도 | 세대안내',
    desc: '전용 84㎡B 총 209세대 특화 평면도, 면적표 및 확장 옵션 안내. 문수로 비스타 더파크 분양문의 1866-4660',
    group: '세대안내',
    groupPath: '/125',
    name: '평면정보 84㎡B'
  },
  '/emodel-84a': {
    title: '문수로 비스타 더파크 84㎡A E-모델하우스 VR',
    desc: '전용 84㎡A 사이버 모델하우스 360도 VR 투어. 집에서 생생하게 내부 인테리어를 관람하세요.',
    group: '세대안내',
    groupPath: '/125',
    name: '84㎡A E-모델하우스'
  },
  '/emodel-84b': {
    title: '문수로 비스타 더파크 84㎡B E-모델하우스 VR',
    desc: '전용 84㎡B 사이버 모델하우스 360도 VR 투어. 집에서 생생하게 내부 인테리어를 관람하세요.',
    group: '세대안내',
    groupPath: '/125',
    name: '84㎡B E-모델하우스'
  },
  '/129': {
    title: '문수로 비스타 더파크 84㎡A 인테리어 | 모델하우스',
    desc: '전용 84㎡A 견본주택 거실, 주방, 안방, 드레스룸 인테리어 실물 안내.',
    group: '세대안내',
    groupPath: '/125',
    name: '인테리어 84㎡A'
  },
  '/130': {
    title: '문수로 비스타 더파크 84㎡B 인테리어 | 모델하우스',
    desc: '전용 84㎡B 견본주택 거실, 주방, 안방, 드레스룸 인테리어 실물 안내.',
    group: '세대안내',
    groupPath: '/125',
    name: '인테리어 84㎡B'
  },
  '/131': {
    title: '문수로 비스타 더파크 마감재리스트 | PDF 다운로드',
    desc: '전용 68㎡, 84㎡A, 84㎡B 타입별 공식 마감자재 목록표 확인 및 PDF 다운로드.',
    group: '세대안내',
    groupPath: '/125',
    name: '마감재리스트'
  },
  '/132': {
    title: '문수로 비스타 더파크 특별제공품목 | 무상옵션',
    desc: '발코니 확장 시 무상 제공되는 20여 개 품목 및 고급옵션 6종(THE DREAM) 특별 혜택 안내.',
    group: '분양안내',
    groupPath: '/132',
    name: '특별제공품목'
  },
  '/133': {
    title: '문수로 비스타 더파크 분양일정 | 선착순 진행',
    desc: '울산 남구 문수로 비스타 더파크 분양일정 및 선착순 동호지정 진행 안내. 문의 1866-4660',
    group: '분양안내',
    groupPath: '/132',
    name: '분양일정'
  },
  '/134': {
    title: '문수로 비스타 더파크 입주자모집공고 | PDF',
    desc: '문수로 비스타 더파크 공식 입주자모집공고(축약본·전문) 확인 및 PDF 다운로드.',
    group: '분양안내',
    groupPath: '/132',
    name: '모집공고'
  },
  '/135': {
    title: '문수로 비스타 더파크 공급안내 | 분양가·조건',
    desc: '1차 계약금 500만원(5% 분납), 중도금 60% 전액 무이자. 타입별 공급금액 및 분양 조건 안내.',
    group: '분양안내',
    groupPath: '/132',
    name: '공급안내'
  },
  '/136': {
    title: '문수로 비스타 더파크 인지세 납부안내',
    desc: '부동산 분양계약서 인지세 납부 방법 및 절차 안내.',
    group: '분양안내',
    groupPath: '/132',
    name: '인지세납부안내'
  },
  '/138': {
    title: '문수로 비스타 더파크 홍보영상 | 공식 영상',
    desc: '새 옥동의 시작, 700세대 청정 대단지 문수로 비스타 더파크 공식 홍보영상.',
    group: '홍보센터',
    groupPath: '/138',
    name: '홍보영상'
  },
  '/short-form': {
    title: '문수로 비스타 더파크 숏폼영상 | 핵심 요약',
    desc: '문수로 비스타 더파크 입지·단지·제품특화 핵심만 빠르게 보는 공식 숏폼 영상 3편.',
    group: '홍보센터',
    groupPath: '/138',
    name: '숏폼영상'
  },
  '/youtube-pr': {
    title: '문수로 비스타 더파크 유튜버 현장 리뷰 영상',
    desc: '울산 무거 삼호동의 변화와 문수로 비스타 더파크 입지·상품성 심층 리뷰 영상.',
    group: '홍보센터',
    groupPath: '/138',
    name: '유튜버영상'
  },
  '/magazine': {
    title: '문수로 비스타 더파크 홍보매거진',
    desc: '문수로 비스타 더파크 프리미엄 라이프스타일 공식 홍보 매거진.',
    group: '홍보센터',
    groupPath: '/138',
    name: '홍보매거진'
  },
  '/139': {
    title: '문수로 비스타 더파크 이벤트 발표',
    desc: '문수로 비스타 더파크 관심고객 이벤트 당첨자 안내.',
    group: '홍보센터',
    groupPath: '/138',
    name: '이벤트 발표'
  },
  '/104': {
    title: '문수로 비스타 더파크 방문예약 | 모델하우스 1866-4660',
    desc: '견본주택(울산 남구 달동 979번지) 방문예약 신청. 선착순 동호지정 상담 및 방문 사은품 증정.',
    group: '방문예약',
    groupPath: '/104',
    name: '방문예약'
  }
};

let cachedHtml = null;

function getTemplateHtml() {
  if (cachedHtml) return cachedHtml;
  const candidates = [
    path.join(process.cwd(), 'index.html'),
    path.join(__dirname, '..', 'index.html')
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      cachedHtml = fs.readFileSync(p, 'utf8');
      return cachedHtml;
    }
  }
  throw new Error('index.html template not found');
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteMeta(html, rawRoute) {
  let route = '/' + String(rawRoute || '').replace(/^\/+/, '').replace(/\/+$/, '');
  if (route === '/') route = '/';
  if (PATH_REDIRECTS[route]) route = PATH_REDIRECTS[route];

  const meta = ROUTE_META[route];
  if (!meta) return html;

  const canonicalUrl = `${BASE_URL}${route}`;
  const titleEsc = escapeHtmlText(meta.title);
  const titleAttr = escapeAttr(meta.title);
  const descAttr = escapeAttr(meta.desc);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${descAttr}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonicalUrl}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${canonicalUrl}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${titleAttr}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${descAttr}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${titleAttr}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${descAttr}">`);

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: '홈', item: `${BASE_URL}/` }
  ];
  if (meta.groupPath !== route) {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: meta.group, item: `${BASE_URL}${meta.groupPath}` });
    breadcrumbItems.push({ '@type': 'ListItem', position: 3, name: meta.name, item: canonicalUrl });
  } else {
    breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: meta.name, item: canonicalUrl });
  }

  const breadcrumbScript = `\n  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems
  })}</script>\n</head>`;

  out = out.replace('</head>', breadcrumbScript);
  return out;
}

module.exports = async (req, res) => {
  try {
    const rawRoute = (req.query && req.query.route) || '/';
    const template = getTemplateHtml();
    const html = injectRouteMeta(template, rawRoute);

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(html);
  } catch (err) {
    console.error('Render API error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Internal Server Error');
  }
};

module.exports.ROUTE_META = ROUTE_META;
module.exports.injectRouteMeta = injectRouteMeta;
