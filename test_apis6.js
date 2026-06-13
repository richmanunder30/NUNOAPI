async function test() {
  try {
    let r = await fetch(`https://services.entrade.com.vn/chart-api/tickers?symbol=VND`);
    let data = await r.text();
    console.log("DNSE:", data.substring(0,200));
  } catch(e) {}
}
test();
