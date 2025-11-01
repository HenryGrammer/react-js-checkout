import { Item, ItemContent, ItemHeader, ItemTitle } from "@/components/ui/item";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";

interface Food {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface Quantity extends Food {
  quantity: number;
}

interface Props {
  cartItem: Food[];
  removeCart: (index: number) => void;
  checkout: () => void;
}

function CartList({ cartItem, removeCart, checkout }: Props) {
  const cartListItem: Quantity[] = cartItem.reduce<Quantity[]>(
    (accumulate, currentVal) => {
      const existItem = accumulate.find((item) => item.id === currentVal.id);

      if (existItem) {
        existItem.quantity += 1;
      } else {
        accumulate.push({ ...currentVal, quantity: 1 });
      }

      return accumulate;
    },
    []
  );

  const price: number = cartItem.reduce((accumulate, current) => {
    return accumulate + current.price;
  }, 0);

  return (
    <>
      {cartItem.length > 0 ? (
        <>
          {cartListItem.map((item, index) => (
            <Item key={item.id}>
              <ItemHeader>
                <p>{`Order #${index + 1}`}</p>
                <Trash2
                  className="text-red-500 h-5 w-5 cursor-pointer"
                  onClick={() => removeCart(index)}
                />
              </ItemHeader>
              <ItemContent>
                <div className="flex flex-row justify-start items-start">
                  <img src={item.image} className="w-max h-20" />
                  <div className="grow ml-5 self-center">
                    <ItemTitle className="font-semibold text-lg">
                      {item.title}
                    </ItemTitle>
                    <p className="text-xs font-normal">{item.price} PHP</p>
                  </div>
                  <p className="self-center mr-2">{item.quantity}x</p>
                </div>
                <hr />
              </ItemContent>
            </Item>
          ))}
          <div className="flex flex-row mb-4 items-center">
            <p className="ml-4 font-medium text-gray-900 grow">Total</p>
            <p className="mr-4 font-bold text-lg">{price} PHP</p>
          </div>
          <Button className="w-full" onClick={checkout}>
            Checkout
          </Button>
        </>
      ) : (
        <p className="italic text-center m-2 text-gray-500">Empty cart...</p>
      )}
    </>
  );
}

export default CartList;
