import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import type { Organization } from '../types';

const OrganizationCard = ({imageUrl, name, description}: Organization) => {

    // const OrgCard = ({imageUrl, name, description}: {imageUrl: string, name: string, description: string}) => {
    //     const navigate = useNavigate();

    //     const handleClick = () => {
    //         console.log(name);
    //         navigate(`/orgs/${name}`, {state: {name, imageUrl, description}});
    //     }
    // }

    return(
        <>

            {/* for every organization create a card to correspond with their information */}
                <div className="flex flex-col items-center justify-center">
                    <div className="bg-gray-200 text-black w-full h-full max-w-80 max-h-60 rounded-lg p-6 ml-10">
                        <img alt="" src="src\assets\cougarcs_logo.jpg" className="w-auto h-auto max-w-20 max-h-20"></img>
                        <h2 className="flex flex-row text-xl font-bold mb-2 justify-center">Org Name</h2>
                        <p className="flex flex-wrap items-center justify-center mb-4">
                            Org Description this is some made up description in order to test how much the wrap will work

                        </p>
                        <button className="flex flex-row mt-10 ml-auto">Take me to org website</button>
                    </div>
                </div>
        </>
    );
}

export default OrganizationCard;