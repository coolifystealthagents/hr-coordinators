import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote HR Team Support", "description": "The work includes remote coordination of HR tasks such as onboarding and interview scheduling, support for employee records management and training administration.", "alternates": {"canonical": "https://hrcoordinators.com/services/remote-hr-team-support"}, "openGraph": {"images": ["https://hrcoordinators.com/service-photos/remote-hr-team-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-hr-team-support")!; return <Landing s={s}/>}
