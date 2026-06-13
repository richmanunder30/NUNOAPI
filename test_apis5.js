async function test() {
  const symbol = 'VND';
  try {
    const to = Math.floor(Date.now() / 1000);
    const from = to - 86400 * 7; // Last 7 days
    let r = await fetch(`https://services.entrade.com.vn/chart-api/v2/ohlcs/stock?resolution=1D&symbol=${symbol}&from=${from}&to=${to}`);
    let data = await r.json();
    console.log("DNSE:", data);
  } catch(e) {}
}
test();
