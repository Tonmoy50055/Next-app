import { staticPageMetadata } from "@/lib/metadata/static-metadata";
import ContactUsFormContent from "./contact-us";
export const metadata = staticPageMetadata['/contact']
export default function ContactUs() {
  return <ContactUsFormContent/>
}
