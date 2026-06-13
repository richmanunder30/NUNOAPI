async function test() {
  const symbol = 'VND';
  try {
    const res = await fetch(`https://apipubaws.tcbs.com.vn/tcanalysis/v1/ticker/${symbol}/overview`);
    const data = await res.json();
    console.log("TCBS:", data);
  } catch(e) {
    console.error("TCBS FAIL", e);
  }
}
test();
