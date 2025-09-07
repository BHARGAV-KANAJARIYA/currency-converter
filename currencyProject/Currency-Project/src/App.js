import { useEffect, useState } from "react";

function App(currency) {
  const [data, setdata] = useState({});
  useEffect(() => {
    fetch(
      `https://app.exchangerate-api.com/activate/https://v6.exchangerate-api.com/v6/456eb03c0e4a02440a0c5455/latest/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => setdata(res[currency]));
    console.log(data);
  }, [currency]);
  console.log(data);
  return data
}
export default App;
