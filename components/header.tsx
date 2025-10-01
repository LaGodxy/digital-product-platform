import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-foreground">
          DigitalStore
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground">
            Products
          </Link>
          <Link href="/order" className="text-sm text-muted-foreground hover:text-foreground">
            Order
          </Link>
          <Link href="/products" aria-label="Browse products">
            <Button size="sm">Browse</Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
