import React from 'react';

const DaisyFeature = ({ pricingData }) => {

    return (
        <div className='grid grid-cols-3 mt-5'>
            {
                pricingData.map(iteam =>
                    <div className='cardBorder space-y-2'>
                        <p>Price:{iteam.price}</p>
                        <p>Billing:{iteam.billing}</p>
                        <p>Description:{iteam.description}</p>
                        <ul>
                            {
                                iteam.features.map(f=>
                                    <li key={f}>{f}</li>
                                )
                            }
                        </ul>
                    </div>
                )
            }

        </div>
    );
};

export default DaisyFeature;