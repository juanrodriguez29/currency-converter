import { useMemo, useState } from "react";

import "./CurrencyConverter.css";

export function CurrencyConverter() {

  const [amount, setAmount] = useState(1);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [targetedCurrency, setTargetedCurrency] = useState('EUR');
  
  const options = [
    { id: 1, currency: "USD", value: 1 },
    { id: 2, currency: "EUR", value: 0.85 },
    { id: 3, currency: "GBP", value: 0.75 },
    { id: 4, currency: "JPY", value: 155.51 }
  ];

  const handleAmount = (event) => {
    setAmount(event.target.value);
  }

  const handleSelectedCurrency = (event) => {
    setSelectedCurrency(event.target.value);
  };
  
  const handleTargetedCurrency = (event) => {
    setTargetedCurrency(event.target.value);
  };

  const fromRate = options.find((option) => selectedCurrency === option.currency);
  const toRate = options.find((option) => targetedCurrency === option.currency);

  const memoizedUsd = useMemo(() => { 
    const numericAmount = Number(amount) || 0;
    return numericAmount/fromRate.value;
   }, [amount, selectedCurrency]); 


  const result = memoizedUsd * toRate.value 

  const roundedResult = Math.round(result * 100)/100;

  const displayResult = roundedResult.toFixed(2);

  


  return (
    <div>
      <div className="mainContainer">
        <h1>Currency Converter</h1>
        <form>
          <label htmlFor="amount">{selectedCurrency} to {targetedCurrency} conversion</label>
          <input 
            id="amount"
            type="number"
            value={amount}
            onChange={handleAmount}
          />
          <label htmlFor="firstCurrency">Start Currency</label>
          <select value={selectedCurrency} onChange={handleSelectedCurrency}>{options.map((option) => (
            <option key={option.id}>{option.currency}
            </option>))}
          </select>
          <label htmlFor="targetedCurrency">Target Currency</label>
          <select value={targetedCurrency} onChange={handleTargetedCurrency}>{options.map((option) => (
            <option key={option.id}>{option.currency}
            </option>))}
          </select>   
        </form>
        <p>Coverted amount: <span>{displayResult} {targetedCurrency}</span></p>
      </div>
    </div>
  );
};