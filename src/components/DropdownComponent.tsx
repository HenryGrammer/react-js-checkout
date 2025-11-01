import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingBasket } from "lucide-react";
import CartList from "./CartList";

interface Food {
    id: number,
    title: string;
    price: number;
    image: string;
  }

interface Props {
  count: number;
  cartItem: Food[]
  removeCart: (index: number) => void
  checkout: () => void
}

function DropdownComponent({ count, cartItem, removeCart, checkout }: Props) {
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <div className="relative">
            <ShoppingBasket className="mr-1" />
            <span
              className="
                    absolute 
                    -top-1 -right-1 
                    bg-red-500 text-white 
                    rounded-full 
                    text-xs 
                    w-5 h-5 
                    flex items-center justify-center
                    font-medium
                    "
            >
              {count}
            </span>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-150 mr-5 p-5">
          <DropdownMenuLabel>View cart</DropdownMenuLabel>
          <DropdownMenuSeparator /> 
          <CartList cartItem={cartItem} removeCart={removeCart} checkout={checkout}/>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

export default DropdownComponent;
