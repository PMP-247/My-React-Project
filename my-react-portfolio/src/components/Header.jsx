import react from "react"

function Header (){
  return(

 <header className="flex items-center justify-center md:items-strech px-8 py-4 bg-gray-100 sticky top-0 z-50 ">

<nav>  
<a href="about" class="rounnded-lg px-3 py-2 text-md font-medium text-red-800 hover:bg-white/5 hover:text-gray"> About </a>
<a href="skills" class="rounnded-lg px-3 py-2 text-md font-medium text-red-800 hover:bg-white/5 hover:text-gray"> Skills </a>
<a href="projects" class="rounnded-lg px-3 py-2 text-md font-medium text-red-800 hover:bg-white/5 hover:text-gray"> Projects </a>
<a href="contacts" class="rounnded-lg px-3 py-2 text-md font-medium text-red-800 hover:bg-white/5 hover:text-gray"> Contact </a>
<a href="mailto:ruvarashi.m@gmail.com"
className=" bg-red-800 text-white px-4 py-3 rounded-md hover:bg-gray-200 transition"> Get In Touch</a>
</nav>
<div className="flex items-center">
</div>

</header>



  )
}

export default Header; 