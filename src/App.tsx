import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import CardComponent from "./components/CardComponent";
import {
  logo,
  hotsilog,
  chicksilog,
  embosilog,
  masilog,
  porksilog,
  mixsilog,
} from "./composable/Image";
import DropdownComponent from "./components/DropdownComponent";
import { useEffect, useState } from "react";
import AlertComponent from "./components/Alert";

function App() {
  interface Food {
    id: number;
    title: string;
    price: number;
    image: string;
  }

  const [cart, setCart] = useState<Food[]>([]);
  const [isCheckout, setIsCheckout] = useState<boolean>(false)

  const handleAddToCart = (foodItem: Food) => {
    setCart((prevState) => {
      const updateCart = [...prevState, foodItem];
      localStorage.setItem("cart", JSON.stringify(updateCart));

      return updateCart
    });

  };

  const items: Food[] = [
    {
      id: 1,
      title: "Hotsilog",
      price: 65,
      image: hotsilog,
    },
    {
      id: 2,
      title: "Embosilog",
      price: 70,
      image: embosilog,
    },
    {
      id: 3,
      title: "Chicksilog",
      price: 90,
      image: chicksilog,
    },
    {
      id: 4,
      title: "Masilog",
      price: 70,
      image: masilog,
    },
    {
      id: 5,
      title: "Porksilog",
      price: 70,
      image: porksilog,
    },
    {
      id: 6,
      title: "Mixsilog",
      price: 100,
      image: mixsilog,
    },
  ];

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(cart)
  }, []);

  const handleCheckout = () => {
    if (cart.length > 0) {
        setIsCheckout(prevState => !prevState)
        setCart([])
        localStorage.removeItem('cart')
    }
  }

  const handleRemoveCart = (index: number) => {
    setCart(prevState => {
        const updatedCart = [...prevState]
        updatedCart.splice(index, 1)
        localStorage.setItem('cart', JSON.stringify(updatedCart))

        return updatedCart
    })
    
  }

  return (
    <SidebarProvider>
      <SidebarInset>
        <header className="flex h-16 shrink-0 justify-end items-center gap-2 border-b px-4">
          <div className="grow">
            <img src={logo} alt="Logo" className="h-15 w-15 w-max-content" />
          </div>
          <DropdownComponent count={cart.length} cartItem={cart} removeCart={handleRemoveCart} checkout={handleCheckout}/>
        </header>
        <main className="p-5">
            {isCheckout ? <AlertComponent /> : ''}
            <div className="grid p-5 gap-3 auto-rows-auto grid-cols-5">
              <CardComponent items={items} addToCart={handleAddToCart} />
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
