import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="w-full h-[1px] bg-neutralLight/20"></div>
      <About />
      <div className="w-full h-[1px] bg-neutralLight/20"></div>
      <Services />
      <div className="w-full h-[1px] bg-neutralLight/20"></div>
      <Partners />
    </>
  );
}
