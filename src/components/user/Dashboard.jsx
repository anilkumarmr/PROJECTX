import React, { useEffect, useState } from "react";
import ErrorBoundary from "../ErrorBoundary";

function Dashboard() {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://fakestoreapi.com/products/1");
        if (!response.ok) {
          setError(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        setError(error.message);
      }
    }
    fetchData();

    try {
      let x = 6 / 0;
      console.log(x);
    } catch (e) {
      throw e.message;
    }
  }, []);

  return (
    <ErrorBoundary>
      <div className="App">
        {error ? (
          <p>Failed...</p>
        ) : (
          <>
            <h3>{product?.title}</h3>
            <h2>{product?.price}</h2>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default Dashboard;
