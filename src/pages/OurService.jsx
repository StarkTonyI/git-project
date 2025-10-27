
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "../array";
import CardRepair from "./services";

export default function OurService(){
const scope = useRef(null);

useLayoutEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
        scrollTrigger:{
            trigger:scope.current,
            start:"10% top", 
            end:"+=1500",
            pin:true,
            scrub:true
        }
    })
    .to(scope.current, {
        zIndex:100
    })
.from(".service-card", {
  x: (i) => `${120 + i * 40}vh`,
  opacity: 0,
  duration:2
})




  }, scope);

  return () => ctx.revert();
}, []);

    return <section ref={scope} id="services" className="py-20 px-6 
    bg-[rgb(20,19,19)] relative min-h-[110vh]" >
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Наши <span className="text-amber-500">услуги</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Полный спектр услуг для вашего автомобиля
            </p>
          </div>
          <div className="grid grid-cols-2">
          { Array.from({length:1}).map((i, index)=> (
            <div key={index} className="service-card">
               <CardRepair/>
            </div>
          )) }
               

          </div>

                  
        </div>
      </section>
}