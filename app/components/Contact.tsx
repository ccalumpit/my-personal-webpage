import { Facebook, Github, Mail } from "lucide-react";

export default function Contact() {
  const socialLinks = [
    { 
      name: "Facebook", 
      url: "https://www.facebook.com/cindymariel.calumpit", 
      icon: <Facebook size={20} />, 
      style: "border-[#1877F2] text-black hover:bg-[#1877F2]/20"    
    },
    { 
      name: "GitHub", 
      url: "https://github.com/ccalumpit", 
      icon: <Github size={20} />, 
      style: "border-[#8b5cf6] text-black hover:bg-[#8b5cf6]/20"
    },
    { 
      name: "Email", 
      url: "mailto:calumpitcindy@gmail.com", 
      icon: <Mail size={20} />, 
      style: "border-[#EA4335] text-black hover:bg-[#EA4335]/20"
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 text-center">
      <h2 className="text-4xl font-bold mb-12 text-center">Contacts</h2>
      <p className="text-1xl mb-8 text-center">Reach out, connect or send me a message!</p>
      
      <div className="flex flex-wrap justify-center gap-4">
        {socialLinks.map((link) => (
          <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
            className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 font-medium transition-all duration-200 shadow-sm hover:shadow-md ${link.style}`}
          >
            {link.icon}
            <span>{link.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}