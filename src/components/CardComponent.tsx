import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";

interface Food {
  title: string;
  price: number;
  image: string;
  id: number;
}
interface Props {
  items: Food[];
  addToCart: (item: Food) => void;
}

function CardComponent({ items, addToCart }: Props) {
  return (
    <>
      {items.map((item, index) => (
        <div className={`col-start-${(index % 5) + 1}`} key={item.id}>
          <Card>
            <CardContent>
              <img src={item.image} className="h-50 w-full max-w-full" />
              <p className="m-1">{item.title}</p>
              <div className="flex flex-row mt-4 justify-center items-center">
                <div className="grow">
                  <p className="font-light text-sm">Price</p>
                  <p className="font-semibold">{item.price} PHP</p>
                </div>

                <Button onClick={() => addToCart(item)}>
                  <ShoppingCart />
                  <p>Add to cart</p>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </>
  );
}

export default CardComponent;
