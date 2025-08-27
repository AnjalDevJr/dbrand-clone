import {
  Twitter,
  Instagram,
  Youtube,
  Mail,
  CircleDollarSign,
  MessageSquare,
} from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <div>
      <footer className="bg-black text-white mt-34">
        {/* Top Section with Newsletter */}
        <div className="px-6 py-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:flex md:justify-between md:items-center gap-8 text-center">
            <div className="flex flex-col items-center w-full md:items-center">
              <h2 className="text-md text-gray-400 mb-4">Meet our Robots</h2>
              <div className="flex justify-center space-x-8">
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-400 transition-colors">
                  <Twitter className="w-5 h-5 text-black" />
                </div>
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-400 transition-colors">
                  <Instagram className="w-5 h-5 text-black" />
                </div>
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-400 transition-colors">
                  <MessageSquare className="w-5 h-5 rounded-sm text-black" />
                </div>
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-400 transition-colors">
                  <Youtube className="w-5 h-5 text-black" />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center w-full md:items-center">
              <h2 className="text-lg text-gray-400 mb-4">
                Subscribe to our Newsletter
              </h2>
              <div className="flex flex-col items-center gap-2 md:flex-col md:justify-center lg:flex-row lg:justify-center">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="border-b border-gray-600 text-white placeholder-gray-500 px-0 py-2 focus:outline-none focus:border-yellow-500 min-w-[300px] text-center"
                />
                <Button className="bg-yellow-500 text-black hover:bg-yellow-400 px-30 py-7 font-bold lg:px-9 lg:py-7">
                  SIGN UP
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="px-6 py-0">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 ">
              <div className="col-span-3 bg-accent-foreground p-6 rounded-lg">
                {/* Skins Section */}
                <div>
                  <h3 className="text-white font-medium mb-2">
                    skins <span className="text-gray-500 ml-1">//</span>
                  </h3>
                  <ul className="space-y-2 text-sm grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ">
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        <span></span>
                        iphone skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        samsung galaxy skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        pixel skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        oneplus skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        macbook skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        airpods skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        ipad keyboard skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        ipad keyboard skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        ipad skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        razer blade skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        dell xps skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        levono skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        surface skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        steam deck skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        nintendo swtich 2 skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        playstation compatible skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        xbox skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        dbrand pyramid skins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        steelseries skins
                      </a>
                    </li>
                  </ul>

                  <h3 className="text-white font-medium mb-2 mt-4">
                    grip cases //
                  </h3>
                  <ul className="space-y-2 text-sm grid grid-cols-4">
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        steam deck case
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        iphone phone cases
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        pixel phone cases
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        samsung galaxy phone cases
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        airpods cases
                      </a>
                    </li>
                  </ul>

                  <h3 className="text-white font-medium mb-2 mt-4">
                    clear cases //
                  </h3>
                  <ul className="space-y-2 text-sm grid grid-cols-4">
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        ghost
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Screen Protectors Section */}
                <div>
                  <h3 className="text-white font-medium mb-2 mt-4">
                    screen protectors{" "}
                    <span className="text-gray-500 ml-1">//</span>
                  </h3>
                  <ul className="space-y-3 text-sm grid grid-cols-4">
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        iphone 16 screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        iphone 15 screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        iphone 14 screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        iphone 13 screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        google pixel screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        samsung galaxy screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        steam deck screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        asus rog ally screen protectors
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        nintendo switch 2 screen protectors
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className=" bg-accent-foreground rounded-lg mb-2 mt-4">
                    <h3 className="text-white font-medium mb-4">
                      bits and bytes{" "}
                      <span className="text-gray-500 ml-1">//</span>
                    </h3>
                    <div className="flex flex-wrap gap-8 text-sm">
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        contact us
                      </a>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        giveaways
                      </a>
                      <a
                        href="#"
                        className="text-yellow-500 hover:text-white transition-colors"
                      >
                        shipping
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-1 rounded-lg flex flex-col w-xs">
                {/* Company Section */}
                <div className="bg-accent-foreground p-6 rounded-lg mb-6">
                  <h3 className="text-white font-medium mb-2">
                    company <span className="text-gray-500 ml-1">//</span>
                  </h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-4">
                      <div>
                        <Mail className="w-8 h-8 text-yellow-500 shrink-0" />
                      </div>
                      <div className="flex flex-col">
                        <p>robots@dbrand.com</p>
                        <a
                          href="#"
                          className="text-yellow-500 hover:text-white transition-colors"
                        >
                          contact us
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 mt-6">
                      <div>
                        <CircleDollarSign className="text-yellow-500 w-8 h-8 flex-shrink-0 mt-4 mr-2" />
                      </div>
                      <div className="text-white text-sm">
                        <div>180 John Street, Suite 100</div>
                        <div>Toronto Ontario M5T 1X5</div>
                        <div>Canada</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Methods Section */}
                <div className="bg-accent-foreground p-4 rounded-lg">
                  <h3 className="text-white font-medium mb-3">
                    payment methods{" "}
                    <span className="text-gray-500 ml-1">//</span>
                  </h3>
                  <div className="flex gap-2 mb-0">
                    <div className="w-20 h-10 bg-white rounded flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-md">
                        VISA
                      </span>
                    </div>
                    <div className="w-20 h-10 bg-white rounded flex items-center justify-center">
                      <div className="flex">
                        <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                        <div className="w-6 h-6 bg-yellow-500 rounded-full -ml-1"></div>
                      </div>
                    </div>
                    <div className="w-20 h-10 bg-white rounded flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-md">
                        PayPal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
      </footer>
    </div>
  );
};

export default Footer;
