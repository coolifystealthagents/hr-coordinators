import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "HR Task Coordination", "description": "The work includes daily task scheduling and prioritization, coordination of HR team activities.", "alternates": {"canonical": "https://hrcoordinators.com/services/hr-task-coordination"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/hr-task-coordination.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="hr-task-coordination")!; return <Landing s={s}/>}
