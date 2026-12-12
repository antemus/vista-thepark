/**
 * 문수로 비스타 더파크 분양팀 공식 방문예약 홈페이지 - 로컬 개발 및 독립 호스팅용 Node.js 서버
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// .env.local 환경변수 로드
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) process.env[key] = val;
      }
    }
  });
}

const PORT = process.env.PORT || 3000;
const registerHandler = require('./api/register.js');
const customersHandler = require('./api/customers.js');
const renderHandler = require('./api/render.js');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

// 공식 홈페이지 서브페이지 라우트 목록 (/76, /104, /short-form 등 직접 접속 시 index.html 제공)
const SPA_ROUTES = new Set([
  '/', '/37', '/39', '/47', '/76', '/79', '/89', '/90', '/92', '/97', '/104',
  '/111', '/112', '/113', '/114', '/115', '/116', '/117', '/118', '/119',
  '/120', '/121', '/125', '/126', '/127', '/128', '/129', '/130', '/131',
  '/132', '/133', '/134', '/135', '/136', '/138', '/139',
  '/emodel-84a', '/emodel-84b', '/short-form', '/youtube-pr', '/magazine'
]);

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);
  const pathname = reqUrl.pathname;
  const query = Object.fromEntries(reqUrl.searchParams);

  const enhanceResponse = () => {
    res.status = function (code) {
      this.statusCode = code;
      return this;
    };
    res.json = function (data) {
      this.setHeader('Content-Type', 'application/json; charset=utf-8');
      this.end(JSON.stringify(data));
      return this;
    };
    res.send = function (data) {
      this.end(data);
      return this;
    };
  };

  enhanceResponse();
  req.query = query;

  // 1. API 라우트 분기
  if (pathname === '/api/register') {
    let bodyData = '';
    req.on('data', chunk => { bodyData += chunk; });
    req.on('end', async () => {
      try {
        req.body = bodyData ? JSON.parse(bodyData) : {};
      } catch (e) {
        req.body = bodyData;
      }
      await registerHandler(req, res);
    });
    return;
  }

  if (pathname === '/api/customers') {
    let bodyData = '';
    req.on('data', chunk => { bodyData += chunk; });
    req.on('end', async () => {
      try {
        req.body = bodyData ? JSON.parse(bodyData) : {};
      } catch (e) {
        req.body = bodyData;
      }
      await customersHandler(req, res);
    });
    return;
  }

  if (pathname === '/api/render') {
    await renderHandler(req, res);
    return;
  }

  // 2. SPA 서브페이지 라우트 (서버사이드 메타태그 주입)
  if (SPA_ROUTES.has(pathname) && pathname !== '/') {
    req.query = { route: pathname };
    await renderHandler(req, res);
    return;
  }

  // 3. 정적 파일 서비스
  const targetRelPath = pathname === '/' ? 'index.html' : pathname;
  let filePath = path.join(__dirname, targetRelPath);

  if (!filePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end('<h1>404 Not Found</h1>');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🏢 [문수로 비스타 더파크] 분양팀 방문예약 홈페이지 구동 완료!`);
  console.log(`📞 방문예약 대표번호: 1866-4660`);
  console.log(`📡 접속 URL: http://localhost:${PORT}`);
  console.log(`🗄️  이룬다CRM (Supabase public_inquiries) 연동 활성`);
  console.log(`======================================================\n`);
});
