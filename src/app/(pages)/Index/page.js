import Contact from "@/app/components/contact";
import Count from "@/app/components/count"; 
import Footer from "@/app/components/footer";
import Hero from "@/app/components/hero";
import Projects from "@/app/components/projects";
import Testimonals from "@/app/components/testimonals";
import Who from "@/app/components/who";

  

export default function Index() {
  return (
    <main>
  <Hero />
   <Count />
   <Who />
   <Projects />
   <Testimonals />
   <Contact />
   <Footer />
 
 
    </main>
  );
}
