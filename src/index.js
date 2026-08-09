import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.css'
import HelloWorld from './components/helloWorld';
import DefineReact from './components/defineReact';
import ThreeStringComp from './components/threeStringComp';
import TwoSumComp from './components/twoSumComp';
import ArrayStateComp from './components/arrayStateComp';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <HelloWorld /> */}
    {/* <DefineReact /> */}
    {/* <ThreeStringComp /> */}
    {/* <TwoSumComp /> */}
    <ArrayStateComp />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
