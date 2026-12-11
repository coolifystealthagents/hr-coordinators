import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Performance Review Coordination", "description": "The work includes scheduling of performance review meetings between employees and managers, collection and organization of review documentation and feedback.", "alternates": {"canonical": "https://hrcoordinators.com/services/performance-review-coordination"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/performance-review-coordination.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="performance-review-coordination")!; return <Landing s={s}/>}
