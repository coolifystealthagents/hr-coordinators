import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Employee Recognition Program Support", "description": "The work includes coordination of recognition program activities, tracking and documenting employee achievements.", "alternates": {"canonical": "https://hrcoordinators.com/services/employee-recognition-program-support"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/employee-recognition-program-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="employee-recognition-program-support")!; return <Landing s={s}/>}
