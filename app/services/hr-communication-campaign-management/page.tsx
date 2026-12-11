import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "HR Communication Campaign Management", "description": "The work includes planning and scheduling of HR communication campaigns, creation and distribution of campaign materials.", "alternates": {"canonical": "https://hrcoordinators.com/services/hr-communication-campaign-management"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/hr-communication-campaign-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="hr-communication-campaign-management")!; return <Landing s={s}/>}
