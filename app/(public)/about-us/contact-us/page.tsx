import ContactCards from "@/components/contact-us/ContactCards"
import ContactDetails from "@/components/contact-us/ContactDetails"
import ContactHero from "@/components/contact-us/ContactHero"

const page = () => {
  return (
    <div className='max-w-screen-xl mx-auto horizantalPaddingFromMd'>
        <ContactHero />
        <ContactCards />
        <ContactDetails />
    </div>
  )
}

export default page