import react from "react";
import Logo from "../assets/Logo.png";

function About() {
 (
    <div className="w-full bg-gray 200 py-16 px-4 ">
      <div className="max-w-[1200] mx-auto grid md:grid-cols-2">
        <img classname= " w-[500px] mx-auto my-4"  src={Logo} alt="the company"  className />
        <div className="flex flex-col justify-center">
          <h1 className="">About me</h1>
          <p className="text-red 800 font-bold">Where do we start </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Distinctio
            nihil, illum obcaecati laboriosam architecto iste aliquid saepe
            quasi facere accusantium nostrum consequuntur animi provident
            necessitatibus inventore quis a laudantium sed.
          </p>
        </div>
      </div>
    </div>
  );
}
export default About;
