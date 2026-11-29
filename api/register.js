// Vercel Serverless Function: POST /api/register
// 문수로 비스타 더파크 분양팀 방문예약 및 홈페이지 문의 접수 -> 이룬다CRM (Supabase public_inquiries) 연동
module.exports = async (req, res) => {
  // CORS 설정
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    } else if (Buffer.isBuffer(body)) {
      try {
        body = JSON.parse(body.toString('utf8'));
      } catch (e) {
        body = {};
      }
    }
    if (!body || typeof body !== 'object') {
      body = {};
    }

    const {
      userName,
      userPhone,
      visitorCount,
      visitDate,
      visitTime,
      housingType,
      userMessage
    } = body;

    if (!userName || !userName.trim()) {
      return res.status(400).json({ error: '성함을 입력해주세요.' });
    }
    if (!userPhone || !userPhone.trim()) {
      return res.status(400).json({ error: '연락처를 입력해주세요.' });
    }

    const cleanName = userName.trim();
    const cleanPhone = userPhone.trim();
    const cleanVisitorCount = (visitorCount || '1명').trim();
    const cleanVisitDate = (visitDate || '미지정').trim();
    const cleanVisitTime = (visitTime || '').trim();
    const cleanVisitDateTime = cleanVisitTime ? `${cleanVisitDate} ${cleanVisitTime}` : cleanVisitDate;
    const cleanHousingType = (housingType || '84㎡A').trim();
    const cleanMemo = (userMessage || '').trim();

    // 이룬다CRM public_inquiries 홈페이지 문의 규격에 맞춘 상세 포맷팅
    const formattedMessage = [
      `[접수구분] 문수로 비스타 더파크 방문예약 (대표번호 1866-4660)`,
      `[예약인원] ${cleanVisitorCount}`,
      `[방문희망일시] ${cleanVisitDateTime}`,
      `[관심타입] ${cleanHousingType}`,
      `[문의사항/차량번호] ${cleanMemo || '없음'}`
    ].join('\n');

    const supabaseUrl = process.env.SUPABASE_URL || 'https://lalmyznpdqzjshewndyp.supabase.co';
    const supabaseKey = process.env.SUPABASE_KEY;

    // Supabase public_inquiries 테이블에 INSERT (이룬다 Land CRM 홈페이지 문의 접수 동기화)
    const response = await fetch(`${supabaseUrl}/rest/v1/public_inquiries`, {
      method: 'POST',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({
        name: cleanName,
        phone: cleanPhone,
        inquiry_type: 'vista_thepark',
        property_title: `문수로 비스타 더파크 (방문예약 · ${cleanVisitDateTime})`,
        message: formattedMessage,
        status: 'pending'
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Supabase error:', errorText);
      return res.status(500).json({ error: '이룬다CRM 데이터베이스 저장 중 오류가 발생했습니다.' });
    }

    const data = await response.json();
    return res.status(201).json({
      success: true,
      message: '문수로 비스타 더파크 견본주택 방문예약이 완료되었습니다.',
      id: data && data[0] ? data[0].id : null,
      created_at: data && data[0] ? data[0].created_at : new Date().toISOString()
    });
  } catch (err) {
    console.error('Register API error:', err);
    return res.status(500).json({ error: '서버 내부 오류가 발생했습니다.' });
  }
};
