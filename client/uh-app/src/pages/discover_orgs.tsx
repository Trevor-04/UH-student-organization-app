import {Link} from 'react-router-dom'
import OrganizationCard from '../components/organization_card'
import OrganizationFilter from '../components/organization_filter'

export default function DiscoverOrgs() {
    return(
        <>
            <section className="flex flex-grid grids-3">
                <div>
                    <OrganizationCard key={index}
                        imageUrl = {orgCard.image_url}
                        name = {orgCard.name}
                        description = {orgCard.description}
                    />
                </div>
            </section>
        
        </>
    );
}