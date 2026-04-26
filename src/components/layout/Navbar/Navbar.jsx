import Logo from "../../../assets/axis-logo.png";
import Link from "../../Link/Link";
import Style from "./Navbar.module.css";

export default function Navbar() {
  return (
    <>
      <nav className="d-flex justify-content-between align-items-center">
        <div className="d-flex px-4">
          <img className={Style.navLogo} src={Logo} alt="Axis Logo" />
        </div>

        <div className="d-flex gap-3">
          {/* <a href="/">Home</a>
    <a href="/products">Products</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a> */}
          {/* <div className="d-flex gap-3">
          <Link name="home" href="/"/>
          <Link name="products" href="/products"/>
          <Link name="about" href="/about"/>
          <Link name="contact" href="/contact"/>
          </div> */}
        </div>
      </nav>
    </>
  );
}
