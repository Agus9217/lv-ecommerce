import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactPage } from "@/components/contact-page"

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ContactPage />
      </main>
      <Footer />
    </div>
  )
}
