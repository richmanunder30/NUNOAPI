async function test() {
  try {
    let r = await fetch(`https://apipubaws.tcbs.com.vn/stock-insight/v1/stock/bars-long-term?ticker=VND&type=stock&resolution=D&from=1700000000&to=1705000000`);
    console.log("TCBS 1:", r.status, (await r.text()).substring(0, 100));
  } catch(e) { console.error(e) }
  try {
    let r2 = await fetch(`https://fiin-core.ssi.com.vn/Master/GetInfo?language=vi`);
    console.log("SSI 1:", r2.status);
  } catch(e){}
  try {
    // 24hmoney
    let r3 = await fetch(`https://api.24hmoney.vn/v1/ios/stock/list_top_lastest?symbols=VND,SSI`);
    console.log("24hmoney:", r3.status, (await r3.text()).substring(0, 50));
  } catch(e){}
}
test();
