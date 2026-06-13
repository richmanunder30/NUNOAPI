async function test() {
  try {
    let r = await fetch(`https://iboard.ssi.com.vn/dchart/api/history?resolution=D&symbol=VND&from=1712000000&to=1714000000`);
    console.log("SSI dchart:", r.status, (await r.text()).substring(0, 50));
  } catch(e) {}
  try {
    let r = await fetch(`https://api-finfo.vndirect.com.vn/v4/stock_prices?q=code:VND`);
    console.log("VNDIRECT:", r.status, (await r.text()).substring(0, 50));
  } catch(e){}
}
test();
