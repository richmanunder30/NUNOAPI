async function test() {
  try {
    let r = await fetch(`https://services.entrade.com.vn/chart-api/v2/ohlcs/stock?resolution=1D&symbol=VND&from=1672531200&to=1692531200`);
    console.log("DNSE:", r.status, (await r.text()));
  } catch(e) {}
}
test();
