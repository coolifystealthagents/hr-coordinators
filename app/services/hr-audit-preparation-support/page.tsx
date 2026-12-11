import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "HR Audit Preparation Support", "description": "The work includes compilation of required HR documentation, organization of audit-related records.", "alternates": {"canonical": "https://hrcoordinators.com/services/hr-audit-preparation-support"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/hr-audit-preparation-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="hr-audit-preparation-support")!; return <Landing s={s}/>}
