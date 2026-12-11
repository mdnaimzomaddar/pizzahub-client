import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function MenuCard({ item }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden py-0">
      <img
        src={item.images?.[0]}
        alt={item.itemName}
        className="h-48 w-full object-cover"
      />
      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <Badge className="w-fit bg-orange-100 text-orange-700 hover:bg-orange-100">
          {item.category}
        </Badge>
        <h3 className="text-lg font-bold">{item.itemName}</h3>
        <p className="text-sm text-gray-500">📍 {item.location}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <span className="text-lg font-bold text-red-600">${item.price}</span>
        <Link
          href={`/menu/${item._id}`}
          className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
        >
          View Details
        </Link>
      </CardFooter>
    </Card>
  );
}