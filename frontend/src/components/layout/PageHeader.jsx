import logo from "@/assets/logo-icon.png";
import textLogo from "@/assets/university-text-logo.png";

const PageHeader = () => {
  return (
    <header className="flex items-center justify-center -mb-2">
      {/* Icon logo: fixed height, width auto to preserve aspect ratio */}
      <img src={logo} alt="Logo Icon" className="h-22 w-auto" />
      
      {/* Text logo: taller height and padding offset whitespace in the PNG for optical alignment */}{" "}
      <img
        src={textLogo}
        alt="University Text Logo"
        className="h-32 w-auto object-contain p-3 translate-y-2 "
      />
    </header>
  );
};

export default PageHeader;
