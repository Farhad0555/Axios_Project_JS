
import ManualNav from './Component/Navbar/ManualNav'
import './App.css'
import DaisyFeature from './Component/DaisyFeature/DaisyFeature';
import pricingData from './Data/pricingData.json'
import Rechevtool from './Component/Rechevtool/Rechevtool';
import axios from 'axios';
import { Suspense } from 'react';
import User from './Component/User/User';

const dataPromise = axios.get("https://jsonplaceholder.typicode.com/users");

function App() {

  return (
    <>
      <ManualNav></ManualNav>
      <DaisyFeature pricingData={pricingData}></DaisyFeature>
      <Rechevtool pricingData={pricingData}></Rechevtool>
      <Suspense fallback={<p>Loading...</p>}>
        <User dataPromise={dataPromise} />
      </Suspense>

    </>
  )
}

export default App
