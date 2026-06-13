async function test() {
  const symbol = 'VND';
  try {
    const res = await fetch(`https://finfo-api.vndirect.com.vn/v4/stock_quotes?q=code:${symbol}`);
    const data = await res.json();
    console.log("VNDIRECT:", data);
  } catch(e) {
    console.error("VNDIRECT FAIL", e);
  }
}
test();
