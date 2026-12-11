import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual HR Assistant Benefits", "description": "The work includes remote HR administrative support, improved HR process efficiency.", "alternates": {"canonical": "https://hrcoordinators.com/services/virtual-hr-assistant-benefits"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/virtual-hr-assistant-benefits.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-hr-assistant-benefits")!; return <Landing s={s}/>}
