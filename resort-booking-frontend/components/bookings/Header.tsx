import Link from "next/link";
import { Button } from "../ui/button";

const Header = () => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Bookings</h1>
        <p className="text-muted-foreground">
          Manage and view all hotel bookings
        </p>
      </div>
      <div className="flex gap-4">
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
