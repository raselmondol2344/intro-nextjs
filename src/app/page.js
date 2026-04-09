import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import Image from "next/image";
import bannerImg from "../../public/bannar.jpg"

export default function Home() {
  return (
    <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src="/bannar.jpg"
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Rangpur Polytacnic Institute</h1>
      <p className="py-6">
        Rangpur Polytechnic Institute was established in 1963 to provide mid-level engineering education and support industrial development in northern Bangladesh.
      Over the years, it has grown into a leading technical institute, producing skilled engineers across multiple technologies.

      </p>
      <button className="btn btn-primary">sign up</button>
    </div>
  </div>
</div>
   
        
      
    
  );
}
