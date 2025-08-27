import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, User, ShoppingCart, X, ChevronDown, Menu } from "lucide-react";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const dropdownMenus = {
    Cases: [
      "iPhone Cases",
      "Samsung Cases",
      "Google Pixel Cases",
      "OnePlus Cases",
    ],
    Skins: ["Phone Skins", "Laptop Skins", "Console Skins", "Tablet Skins"],
    "Screen Protectors": ["Tempered Glass", "Privacy Glass", "Camera Glass"],
    Gaming: ["Steam Deck", "Nintendo Switch", "PlayStation", "Xbox"],
    Artifacts: ["Mousepads", "Desk Mats", "Stickers", "Wallpapers"],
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
            <a
              href="#"
              className="hover:text-yellow-500 hover:underline transition-colors"
            >
              Ghost
            </a>
            <a
              href="#"
              className="hover:text-yellow-500 hover:underline transition-colors"
            >
              Limited Edition
            </a>

            {Object.entries(dropdownMenus).map(([title, items]) => (
              <div
                key={title}
                className="relative"
                onMouseEnter={() => setActiveDropdown(title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href="#"
                  className="hover:text-yellow-500 hover:underline transition-colors flex items-center gap-1"
                >
                  {title}
                  <ChevronDown className="w-3 h-3" />
                </a>
                {activeDropdown === title && (
                  <div className="fixed left-0 top-[72px] w-full bg-black border-t border-gray-800 shadow-lg z-40">
                    <div className="max-w-7xl mx-auto px-6 py-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {items.map((item) => (
                          <a
                            key={item}
                            href="#"
                            className="block p-4 hover:bg-gray-800 transition-colors rounded-md border border-gray-700"
                          >
                            <div className="text-sm font-medium text-white">
                              {item}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              Available now
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <a
              href="#"
              className="hover:text-yellow-500 hover:underline transition-colors"
            >
              Artifacts
            </a>
            <a
              href="#"
              className="hover:text-yellow-500 hover:underline transition-colors"
            >
              Timeline
            </a>
            <a
              href="#"
              className="hover:text-yellow-500 hover:underline transition-colors"
            >
              Help
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-8">
            <div className="relative group">
              <Search className="w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors" />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Search
              </span>
            </div>
            <div className="relative group">
              <User className=" w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors" />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                Account
              </span>
            </div>
            <div className="relative group">
              <ShoppingCart
                className="w-5 h-5 cursor-pointer hover:text-yellow-500 hover:underline transition-colors"
                onClick={() => setIsCartOpen(true)}
              />
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 rounded text-black bg-yellow-400 text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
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
