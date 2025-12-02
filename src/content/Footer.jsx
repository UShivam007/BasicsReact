import { BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import { FaDribbble } from "react-icons/fa";
import { Link } from "react-router";

const Fotter = ()=> {
  return (
    <div className="p-2"style={{marginTop:"30px"}}>
    <footer className="bg-dark text-white">
      <div className="container">
        <div className="row g-4 px-3 py-4">
          <div className="col-md-3">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li><Link href="#" className="text-white">About</Link></li>
              <li><Link href="#" className="text-white">Careers</Link></li>
              <li><Link href="#" className="text-white">Brand Center</Link></li>
              <li><Link href="#" className="text-white">Blog</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Help Center</h5>
            <ul className="list-unstyled">
              <li><Link href="#" className="text-white">Discord Server</Link></li>
              <li><Link href="#" className="text-white">Twitter</Link></li>
              <li><Link href="#" className="text-white">Facebook</Link></li>
              <li><Link href="#" className="text-white">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Legal</h5>
            <ul className="list-unstyled">
              <li><Link href="#" className="text-white">Privacy Policy</Link></li>
              <li><Link href="#" className="text-white">Licensing</Link></li>
              <li><Link href="#" className="text-white">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Download</h5>
            <ul className="list-unstyled">
              <li><Link href="#" className="text-white">iOS</Link></li>
              <li><Link href="#" className="text-white">Android</Link></li>
              <li><Link href="#" className="text-white">Windows</Link></li>
              <li><Link href="#" className="text-white">MacOS</Link></li>
            </ul>
          </div>
        </div>
        <div className="bg-secondary px-3 py-4 d-flex justify-content-between align-items-center">
          <div>
            <Link href="#" className="text-white">Shivam™ © 2022</Link>
          </div>
          <div className="d-flex mt-2 mt-sm-0">
            <Link href="#" className="text-white me-4"><BsFacebook /></Link>
            <Link href="#" className="text-white me-4"><BsInstagram /></Link>
            <Link href="#" className="text-white me-4"><BsTwitter /></Link>
            <Link href="#" className="text-white me-4"><BsGithub /></Link>
            <Link href="#" className="text-white"><FaDribbble /></Link>
          </div>
        </div>
      </div>
    </footer>
    </div>
  );
}

export default Fotter;