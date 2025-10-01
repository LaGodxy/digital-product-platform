import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getProductById } from "@/lib/products"
import { formatPrice } from "@/lib/utils/format"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(Number.parseInt(params.id))

  if (!product) {
    notFound()
  }

  const Icon = product.icon

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-12 flex items-center justify-center mb-6">
                <Icon className="h-32 w-32 text-primary" />
              </div>
              <span className="inline-block px-3 py-1 text-sm font-medium bg-muted text-muted-foreground rounded-full">
                {product.category}
              </span>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{product.name}</h1>
              <p className="text-xl text-muted-foreground mb-6 text-pretty">{product.description}</p>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-bold text-foreground">{formatPrice(product.price)}</span>
              </div>

              {product.features && (
                <Card className="mb-8">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-4">What&apos;s Included:</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              <Link href={`/order?product=${product.id}`}>
                <Button size="lg" className="w-full md:w-auto">
                  Purchase Now
                </Button>
              </Link>

              {product.fullDescription && (
                <div className="mt-8 pt-8 border-t">
                  <h3 className="font-semibold text-lg mb-3">About This Product</h3>
                  <p className="text-muted-foreground leading-relaxed">{product.fullDescription}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
