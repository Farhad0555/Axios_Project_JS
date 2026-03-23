import React from 'react';
import pricingData from '../../../Data/pricingData.json';



const Feature = () => {
    return (
        <div >
           <ul className='grid grid-cols-3 mt-3 p-4 space-x-3'>
             {
                pricingData.map(p=>
                    <div>
                        <li className='text-2xl '>Plan : {p.plan}</li>
                        <li>Price : {p.price}</li>
                        <li>Billing : {p.billing}</li>
                        <li>Description : {p.description}</li>
                        <ul>
                            {
                                p.features.map((f,index)=>
                                    
                                    <li key={index}> Feature : {f}</li>
                                )
                            }
                        </ul>
                    </div>
                )
            }
           </ul>
        </div>
    );
};

export default Feature;