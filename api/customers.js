// Vercel Serverless Function: GET/DELETE /api/customers (분양팀 방문예약 관리자 전용)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-password');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const adminPassword = process.env.ADMIN_PASSWORD || '1234';
  const providedPassword = req.headers['x-admin-password'] || req.query.password;

  if (providedPassword !== adminPassword) {
    return res.status(401).json({ error: '관리자 비밀번호가 일치하지 않습니다.' });
  }

  const supabaseUrl = process.env.SUPABASE_URL || 'https://lalmyznpdqzjshewndyp.supabase.co';
  const supabaseKey = process.env.SUPABASE_KEY;

  if (req.method === 'DELETE') {
    const id = req.query.id;
    if (!id) {
      return res.status(400).json({ error: '삭제할 고객 ID가 필요합니다.' });
    }

    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/public_inquiries?id=eq.${id}&inquiry_type=eq.vista_thepark`, {
        method: 'DELETE',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`
        }
      });

      if (!response.ok) {
        return res.status(500).json({ error: '고객 데이터 삭제 중 오류가 발생했습니다.' });
      }

      return res.status(200).json({ success: true, message: '삭제되었습니다.' });
    } catch (err) {
      console.error('Delete customer error:', err);
      return res.status(500).json({ error: '서버 오류' });
    }
  }

  if (req.method === 'GET') {
    try {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/public_inquiries?inquiry_type=eq.vista_thepark&order=created_at.desc`,
        {
          headers: {
            'apikey': supabaseKey,
            'Authorization': `Bearer ${supabaseKey}`
          }
        }
      );

      if (!response.ok) {
        return res.status(500).json({ error: '데이터 조회 실패' });
      }

      const rows = await response.json();

      const parsedList = rows.map((r, index) => {
        const msg = r.message || '';
        const visitorMatch = msg.match(/\[예약인원\]\s*([^\n]+)/);
        const dateTimeMatch = msg.match(/\[방문희망일시\]\s*([^\n]+)/);
        const typeMatch = msg.match(/\[(?:관심타입|희망평형)\]\s*([^\n]+)/);
        const memoMatch = msg.match(/\[(?:문의사항\/차량번호|상담메모)\]\s*([\s\S]*)$/);

        return {
          no: rows.length - index,
          id: r.id,
          name: r.name,
          phone: r.phone,
          visitorCount: visitorMatch ? visitorMatch[1].trim() : '1명',
          visitDateTime: dateTimeMatch ? dateTimeMatch[1].trim() : '-',
          housingType: typeMatch ? typeMatch[1].trim() : '84㎡A',
          message: memoMatch && memoMatch[1].trim() !== '없음' ? memoMatch[1].trim() : '',
          property_title: r.property_title || '문수로 비스타 더파크',
          created_at: r.created_at,
          status: r.status || 'pending'
        };
      });

      if (req.query.export === 'csv') {
        let csvContent = '\uFEFF';
        csvContent += '번호,성함,연락처,예약인원,방문희망일시,관심타입,메모/차량번호,구분,접수일시\n';

        parsedList.forEach(item => {
          const escapeCsv = val => `"${String(val || '').replace(/"/g, '""')}"`;
          const dateStr = new Date(item.created_at).toLocaleString('ko-KR');
          csvContent += [
            item.no,
            escapeCsv(item.name),
            escapeCsv(item.phone),
            escapeCsv(item.visitorCount),
            escapeCsv(item.visitDateTime),
            escapeCsv(item.housingType),
            escapeCsv(item.message),
            escapeCsv(item.property_title),
            escapeCsv(dateStr)
          ].join(',') + '\n';
        });

        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="munsuro_vista_visit_reservations.csv"');
        return res.status(200).send(csvContent);
      }

      return res.status(200).json({
        success: true,
        count: parsedList.length,
        customers: parsedList
      });
    } catch (err) {
      console.error('Fetch customers error:', err);
      return res.status(500).json({ error: '서버 오류' });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
};
