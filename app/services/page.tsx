import {Catalog} from './ServiceCollection';
import {ServicesExperience} from '../refresh-experience.directory';

export const metadata={title:'Services',description:"Choose support for the recurring details that shape your employee experience. Clear ownership and careful follow-through give HR leaders a more dependable operating rhythm.",alternates:{canonical:'/services'}};
export default function Page(){return <><main id="main-content"><ServicesExperience/><></></main></>}
