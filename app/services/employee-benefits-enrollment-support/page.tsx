import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Employee Benefits Enrollment Support", "description": "The work includes guidance and assistance for employees during benefits enrollment, clarification of benefits options and eligibility.", "alternates": {"canonical": "https://hrcoordinators.com/services/employee-benefits-enrollment-support"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/employee-benefits-enrollment-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="employee-benefits-enrollment-support")!; return <Landing s={s}/>}
