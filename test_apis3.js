async function test() {
  try {
    let r = await fetch(`https://api-finfo.vndirect.com.vn/v4/stock_prices?sort=-date&q=code:VND&size=1`);
    console.log("VNDIRECT stock_prices:", r.status, await r.json());
  } catch(e){}
  
  try {
    let r = await fetch(`https://finfo-api.vndirect.com.vn/v4/stock_prices?sort=-date&q=code:VND&size=1`); // this was the one that timed out before but now let's see api-finfo
  } catch(e){}
}
test();
