import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Temporary HR Project Assistance", "description": "The work includes provision of skilled HR coordinators for project tasks, support in executing defined HR projects.", "alternates": {"canonical": "https://hrcoordinators.com/services/temporary-hr-project-assistance"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/temporary-hr-project-assistance.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="temporary-hr-project-assistance")!; return <Landing s={s}/>}
