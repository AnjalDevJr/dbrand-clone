import { Button } from "@/components/ui/button";
import pic1 from "../../public/pixel-hero-main.png";
import pic2 from "../../public/camera-module-detail.png";
import pic3 from "../../public/skin-application.png";
import pic4 from "../../public/phone-skin-lifestyle.png";

const Hero = () => {
  return (
    <div>
      <main className="pt-20">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 min-h-screen">
          <div
            className="flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-0 relative"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="max-w-md ml-12 mb-36">
              <h1 className="text-4xl lg:text-7xl font-bold text-black tracking-tight">
                PIXEL 10
              </h1>
              <h1 className="text-4xl lg:text-7xl font-bold text-black mb-6 tracking-tight">
                SERIES
              </h1>
              <p className="text-3xl text-gray-800 font-normal leading-relaxed">
                Skins, cases and
              </p>
              <p className="text-3xl text-gray-800 font-normal leading-relaxed mb-8">
                glass: available now.
              </p>
              <Button className="bg-black text-white hover:bg-gray-800 px-10 py-10 text-xl font-medium tracking-wider uppercase transition-colors">
                TAKE A LOOK
              </Button>
            </div>
          </div>

          <div
            className="relative bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center"
            style={{
              transform: `translateY(${scrollY * -0.6}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={pic1}
                alt="Pixel 10 Series Phone"
                className="max-w-sm lg:max-w-md h-auto object-contain"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 min-h-screen">
          <div
            className="flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-0 bg-black text-white"
            style={{
              transform: `translateY(${scrollY * 0.08}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">
                PRECISION ENGINEERED
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Every skin is laser-cut to perfection, ensuring a flawless fit
                for your device.
              </p>
              <Button className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-sm font-medium tracking-wider uppercase transition-colors">
                EXPLORE SKINS
              </Button>
            </div>
          </div>

          <div
            className="relative bg-gradient-to-br from-gray-800 to-black flex items-center justify-center"
            style={{
              transform: `translateY(${scrollY * -0.5}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="text-center text-white">
              <img
                src={pic2}
                alt="Precision Engineering"
                className="w-64 h-64 object-cover rounded-lg mx-auto mb-6"
              />
              <p className="text-sm text-gray-400">
                Precision meets perfection
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 min-h-screen">
          <div
            className="relative bg-gradient-to-br from-gray-200 to-white flex items-center justify-center"
            style={{
              transform: `translateY(${scrollY * 0.06}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="text-center">
              <img
                src={pic3}
                alt="Ultimate Protection"
                className="w-64 h-64 object-cover rounded-lg mx-auto mb-6"
              />
              <p className="text-sm text-gray-600">Military-grade protection</p>
            </div>
          </div>

          <div
            className="flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-0"
            style={{
              transform: `translateY(${scrollY * -0.4}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold text-black mb-6 tracking-tight">
                ULTIMATE PROTECTION
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Cases engineered to withstand the toughest conditions while
                maintaining style.
              </p>
              <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-sm font-medium tracking-wider uppercase transition-colors">
                SHOP CASES
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 min-h-screen">
          <div
            className="flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-0 bg-red-600 text-white"
            style={{
              transform: `translateY(${scrollY * 0.04}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tight">
                GAMING REDEFINED
              </h2>
              <p className="text-lg text-red-100 mb-8 leading-relaxed">
                Transform your gaming setup with precision-cut skins for Steam
                Deck, Switch, and more.
              </p>
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 text-sm font-medium tracking-wider uppercase transition-colors">
                LEVEL UP
              </Button>
            </div>
          </div>

          <div
            className="relative bg-gradient-to-br from-red-800 to-black flex items-center justify-center"
            style={{
              transform: `translateY(${scrollY * -0.3}px)`,
              transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <div className="text-center text-white">
              <img
                src={pic4}
                alt="Gaming Setup"
                className="w-80 h-64 object-cover rounded-lg mx-auto mb-6"
              />
              <p className="text-sm text-red-300">
                Next-level gaming aesthetics
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Hero;
