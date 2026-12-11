import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "HR Workflow Automation", "description": "The work includes implementation of automated HR process workflows, integration with existing HR systems.", "alternates": {"canonical": "https://hrcoordinators.com/services/hr-workflow-automation"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/hr-workflow-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="hr-workflow-automation")!; return <Landing s={s}/>}
