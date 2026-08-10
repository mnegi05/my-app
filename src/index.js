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
import StudentArrayComp from './components/studentArrayComp';
import QuizComp from './components/quizComp';
import ShowDataOnClickComp from './components/showDataOnClickComp';
import ShowContactDetailsComp from './components/showContactDetailsComp';
import ShowArrayListComp from './components/showArrayListComp';
import ShowStoreProductComp from './components/showStoreProductComp';
import CountingMachineComp from './components/countingMachineComp';
import PhotoPage from './components/photoPage';
import VisitorSystem from './components/visitorSystem';
import ProductNavDisplay from './components/productNavDisplay';
import CourseComponent from './components/courseComponent';
import MainComponents from './components/mainComponents';
import MainComponents2 from './components/mainComponents2';
import MainComponent from './components/laptop/mainComponent';
import MainComponents3 from './components/mainComponents3';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <HelloWorld /> */}
    {/* <DefineReact /> */}
    {/* <ThreeStringComp /> */}
    {/* <TwoSumComp /> */}
    {/* <ArrayStateComp /> */}
    {/* <StudentArrayComp /> */}
    {/* <QuizComp /> */}
    {/* <ShowDataOnClickComp /> */}
    {/* <ShowContactDetailsComp /> */}
    {/* <ShowArrayListComp /> */}
    {/* <ShowStoreProductComp /> */}
    {/* <CountingMachineComp /> */}
    {/* <PhotoPage /> */}
    {/* <VisitorSystem /> */}
    {/* <ProductNavDisplay /> */}
    {/* <CourseComponent /> */}
    {/* <MainComponents /> */}
    {/* <MainComponents2 /> */}
    {/* <MainComponent /> */}
    <MainComponents3 />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
