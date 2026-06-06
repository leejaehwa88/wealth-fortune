// api/payment/success.js
// 토스페이먼츠 결제 성공 후 서버 검증

export default async function handler(req, res) {
  const { paymentKey, orderId, amount } = req.query;

  if (!paymentKey || !orderId || !amount) {
    return res.redirect('/payment/fail?message=파라미터 누락');
  }

  try {
    // 토스페이먼츠 결제 승인 API 호출
    const tossSecretKey = process.env.TOSS_SECRET_KEY; // 환경변수
    const authHeader = 'Basic ' + Buffer.from(tossSecretKey + ':').toString('base64');

    const confirmRes = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paymentKey, orderId, amount: parseInt(amount) }),
    });

    if (!confirmRes.ok) {
      const err = await confirmRes.json();
      console.error('Toss confirm error:', err);
      return res.redirect(`/payment/fail?message=${encodeURIComponent(err.message || '결제 승인 실패')}`);
    }

    const payment = await confirmRes.json();
    console.log('Payment confirmed:', payment.orderId);

    // 결제 완료 — 결과 페이지로 리다이렉트 (orderId를 파라미터로 전달)
    return res.redirect(`/?orderId=${orderId}&status=paid`);

  } catch (error) {
    console.error('Payment confirm error:', error);
    return res.redirect('/payment/fail?message=서버 오류');
  }
}
