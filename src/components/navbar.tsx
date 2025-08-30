import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, User, ShoppingCart, X, Menu } from "lucide-react";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const dropdownMenus = {
    Ghost: [
      "Clear Cases",
      "Apple",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "Google Pixel",
      "Pixel 10 Pro XL",
      "Pixel 10 Pro",
      "Pixel 9 Pro XL",
      "Pixel 9 Pro",
      "Pixel 8 Pro",
      "Pixel 7 Pro",
      "Samsung",
      "S25 Ultra",
      "S25 Edge",
      "S24 Ultra",
      "S23 Ultra",
      "S22 Ultra",
    ],
    "Limited Edition": [],
    Cases: [
      "Cases",
      "Popular",
      "Nintendo Switch 2",
      "Steam Deck & OLED",
      "ROG Ally & ROG Ally X",
      "iPhone",
      "Darkplates",
      "Google",
      "Samsung",
      "AirPods",
      "Apple",
      "iPhone 16e",
      "16 Pro Max",
      "16 Pro",
      "16 Plus",
      "16",
      "AirPods Pro 2",
      "AirTags",
      "Shop All Apple",
      "Google Pixel",
      "Pixel 10 Pro XL",
      "Pixel 10 Pro",
      "Pixel 10",
      "Pixel 10 Pro Fold",
      "9 Pro XL",
      "9 Pro",
      "9 Pro Fold",
      "Shop All Pixel",
      "Samsung",
      "Z Fold 7",
      "Z Flip 7",
      "S25 Ultra",
      "S25 Plus",
      "S25",
      "S24 Ultra",
      "Z Series",
      "Shop All Samsung",
      "Gaming",
      "Nintendo Switch 2",
      "Steam Deck",
      "Steam Deck OLED",
      "Legion Go S",
      "ROG Ally X",
      "ROG Ally",
      "PS5",
      "PS5 Slim",
    ],
    Skins: [
      "Popular",
      "Pixel",
      "Nintendo",
      "iPhone",
      "MacBook",
      "AirPods",
      "iPad & Magic Keyboard",
      "Galaxy",
      "Steam Deck",
      "PlayStation 5",
      "New",
      "Pixel 10 Series",
      "Nintendo Switch 2",
      "Z Fold 7 / Z Flip 7",
      "Galaxy S25 Series",
      "Blade 14 (2025)",
      "Surface Pro / Surface Laptop",
      "MacBook Pro M4 / Air M4",
      "iPad Pro M4 / Air M3",
      "iPhone 16 Series",
      "Phones",
      "Apple",
      "Google",
      "Samsung",
      "Microsoft",
      "OnePlus",
      "Light Phone",
      "Laptops",
      "MacBook",
      "Razer",
      "Surface",
      "XPS",
      "Lenovo",
      "Framework",
      "Gaming",
      "Legion Go",
      "Steam Deck & OLED",
      "PlayStation 5 Slim",
      "PlayStation 5",
      "Nintendo Switch 2",
      "Nintendo Switch",
      "Nintendo Switch OLED",
      "Xbox Series X",
      "Xbox Series S",
      "Steelseries Arctis",
      "MacBook",
    ],
    "Screen Protectors": [
      "Galaxy",
      "S25 Ultra",
      "S25 Plus",
      "S25",
      "Z Fold 7",
      "Z Flip 7",
      "S24 Ultra",
      "S25 Edge",
      "Shop All Galaxy",
      "iPhone",
      "iPhone 16 Series",
      "iPhone 15 Series",
      "iPhone 14 Series",
      "iPhone 13 Series",
      "Shop All iPhone",
      "Pixel",
      "10 Pro XL",
      "10 Pro",
      "10 Pro Fold",
      "10",
      "Pixel 9 Series",
      "8 Pro",
      "Fold",
      "Shop All Pixel",
      "Nintendo",
      "Switch 2",
      "Switch OLED",
      "Switch",
      "Gaming",
      "Steam Deck OLED",
      "Steam Deck",
      "ROG Ally X",
      "ROG Ally",
      "Legion Go S",
      "Legion Go",
      "PS Portal",
    ],
    Gaming: [
      "Valve",
      "Steam Deck & OLED",
      "Sony",
      "PS5 Slim Disc Edition",
      "PS5 Slim Digital Edition",
      "PS5 Disc Edition",
      "PS5 Digital Edition",
      "Retro Darkplates",
      "PS Portal",
      "Nintendo",
      "Switch 2",
      "Switch Pro Controller 2",
      "Switch OLED",
      "Switch",
      "Switch Lite",
      "Switch Pro Controller",
      "Xbox",
      "Xbox Ally X",
      "Series X",
      "Series S",
      "Asus",
      "Xbox Ally X",
      "ROG Ally X",
      "ROG Ally",
      "Lenovo",
      "Legion Go S",
      "Legion Go",
      "MSI",
      "Claw A1M",
    ],
    Artifacts: [],
    Timeline: [],
    Help: [
      "Order Lookup",
      "Global Status",
      "Shipping",
      "Installation",
      "Contact",
      "I need a job",
    ],
  };

  const cartItems = [
    { id: 1, name: "Pixel 10 Pro Skin - Matrix", price: 24.95, quantity: 1 },
    { id: 2, name: "Pixel 10 Case - Grip", price: 49.95, quantity: 1 },
  ];
  return (
    <div>
      <header className="bg-black text-white px-6 py-5 md:py-7  w-full top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex gap-4 items-center text-xl font-bold tracking-wider">
            <div className="relative group">
              <Menu className="w-6 h-5 md:hidden cursor-pointer hover:text-yellow-500 hover:underline transition-colors" />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Menu
              </span>
            </div>
            <a href="" className="hover:text-yellow-500">
              <span className="block md:hidden lg:block">dbrand</span>
              <span className="hidden md:block lg:hidden">db</span>
            </a>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex md:justify-evenly md:flex-1 md:mx-8 md:gap-8 items-center text-sm relative">
            {Object.entries(dropdownMenus).map(([title, items]) => (
              <div
                key={title}
                className="relative"
                onMouseEnter={() => setActiveDropdown(title)}
              >
                <a
                  href="#"
                  className="hover:text-yellow-500 hover:underline transition-colors flex items-center gap-1"
                >
                  {title}
                </a>
                {activeDropdown === title && items.length !== 0 ? (
                  <div
                    className="fixed left-0 top-[72px] w-full bg-black border-t border-gray-800 shadow-lg z-40"
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="max-w-7xl mx-auto px-6 py-4">
                      <div className="py-6 flex">
                        {title === "Ghost" ? (
                          <h1 className="text-2xl flex-1">Clear Cases</h1>
                        ) : (
                          <h1 className="text-2xl flex-1">{title}</h1>
                        )}
                        {title === "Ghost" ? (
                          <button className="px-4 py-2 border-black text-black text-lg font-normal bg-yellow-500 rounded cursor-pointer">
                            Buy Now
                          </button>
                        ) : title === "Help" ? (
                          <button className="px-4 py-2 border-black text-black text-lg font-normal bg-yellow-500 rounded cursor-pointer">
                            Email Us
                          </button>
                        ) : (
                          <button className="px-4 py-2 border-black text-black text-lg font-normal bg-yellow-500 rounded cursor-pointer">
                            Shop All
                          </button>
                        )}
                      </div>
                      <hr className="border-t border-gray-300" />
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 mt-4">
                        {items.map((item) => (
                          <a key={item} href="#" className="block p-2 ">
                            <div className="text-xs font-medium text-gray-400 hover:text-yellow-500 ">
                              {item}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-8">
            <div className="relative group">
              <Search className="w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors" />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-6 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Search
              </span>
            </div>
            <div className="relative group">
              <User className=" w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors" />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-6 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Account
              </span>
            </div>
            <div className="relative group">
              <ShoppingCart
                className="w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors"
                onClick={() => setIsCartOpen(true)}
              />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-6 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Cart
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-1/3 max-w-md min-w-[320px] bg-white shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">Shopping Cart</h2>
              <X
                className="w-5 h-5 cursor-pointer"
                onClick={() => setIsCartOpen(false)}
              />
            </div>
            <div className="p-6 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-4 border-b"
                >
                  <div>
                    <h3 className="font-medium text-sm">{item.name}</h3>
                    <p className="text-gray-500 text-xs">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">${item.price}</p>
                </div>
              ))}
              <div className="pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-lg">
                    $
                    {cartItems
                      .reduce(
                        (sum, item) => sum + item.price * item.quantity,
                        0
                      )
                      .toFixed(2)}
                  </span>
                </div>
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  CHECKOUT
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
