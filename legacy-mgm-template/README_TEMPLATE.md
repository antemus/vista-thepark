# 기존 관심고객 등록 홈페이지 (다른 아파트 재사용 템플릿)

이 폴더(`legacy-mgm-template/`)에는 기존에 운영하던 **문수로 비스타 더파크 MGM 관심고객 등록 & 청약케어 랜딩페이지** 원본 소스코드가 안전하게 보관되어 있습니다.

## 📁 보관 파일 목록
- `index.html`: 기존 관심고객 등록 및 MGM 혜택/청약케어 메인 페이지
- `css/style.css`: 다크 그린 & 샴페인 골드 테마 스타일시트
- `js/config.js`: 공인중개사 정보 및 단지 기본 설정 파일 (`SITE_CONFIG`)
- `js/main.js`: 관심고객 등록 폼(생년월일 6자리 포함), 라이트박스, 관리자 모달 스크립트
- `api/register.js`, `api/customers.js`: 기존 MGM 등록 API 핸들러

## 🔄 추후 다른 신규 분양 아파트로 변경하여 재사용하는 방법
1. 새 프로젝트를 만들거나 이 폴더의 파일들을 루트 경로로 복사합니다.
2. `js/config.js`에서 `complex.name`, `complex.siteLocation`, `complex.modelHouseLocation`, `complex.scale`, `complex.types`를 새로운 아파트 정보로 수정합니다.
3. `index.html`의 타이틀, 메타태그, 이미지(`images/` 폴더)를 새 아파트 이미지로 교체하여 즉시 배포할 수 있습니다.
