import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
          
          {/* About */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">SkillUp</h3>
            <p className="text-blue-100 text-sm leading-relaxed">
              Empower your skills with our curated courses.  
              Learn from experts and join thousands of learners worldwide.
            </p>
          </div>

          {/* Courses */}
<div>
  <h3 className="text-lg md:text-xl font-bold mb-4">Courses</h3>
  <ul className="space-y-2 text-blue-100 text-sm">
    <li>
      <Link to="/course/computer-science" className="hover:text-white cursor-pointer">Programming</Link>
    </li>
    <li>
      <Link to="/course/design" className="hover:text-white cursor-pointer">Design</Link>
    </li>
    <li>
      <Link to="/course/marketing" className="hover:text-white cursor-pointer">Marketing</Link>
    </li>
    <li>
      <Link to="/course/business" className="hover:text-white cursor-pointer">Business</Link>
    </li>
  </ul>
</div>

{/* Quick Links */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-blue-100 text-sm">
    <li>
      <Link to="/enroll" className="hover:text-white cursor-pointer">Enroll</Link>
    </li>
    <li>
      <Link to="/about" className="hover:text-white cursor-pointer">About</Link>
    </li>
    <li>
      <Link to="/contact" className="hover:text-white cursor-pointer">Contact</Link>
    </li>
    <li>
      <Link to="/course" className="hover:text-white cursor-pointer">Courses</Link>
    </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">Contact</h3>
            <p className="text-blue-100 text-sm">Email: support@skillupacademy.com</p>
            <p className="text-blue-100 text-sm">Phone: +91 1234 567 890</p>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              <a href="https://www.facebook.com/" className="hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/" className="hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/?flo=true" className="hover:text-white">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/jobs?mcid=7389968267391488000&src=go-pa&trk=sem-ga_campid.23205437885_asid._crid._kw._d.c_tid._n.x_mt._geo.9050528&cid=&gclsrc=aw.ds&gad_source=1&gad_campaignid=23200214304&gbraid=0AAAAAogN_Ly-zIUJc4xkKQlo_vyNY_-RX&gclid=EAIaIQobChMIirfLtvX4kAMVyKlmAh2DlS39EAAYASAAEgKTa_D_BwE" className="hover:text-white">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-12 border-t border-blue-500 pt-6 text-center text-blue-200 text-xs md:text-sm">
          &copy; {new Date().getFullYear()} SkillUp. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
