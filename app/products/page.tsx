import type { Metadata } from "next"
import { CatalogShell } from "@/components/products/catalog-shell"
import { CatalogHeader, CatalogTile, countProducts } from "@/components/products/catalog-grid"
import { catalog } from "@/lib/products"

export const metadata: Metadata = {
  title: "Products",
  description:
    "Brazing filler metals, fluxes, pastes and industrial cleaning chemicals from Vibha Internationale.",
}

export default function ProductsPage() {
  return (
    <CatalogShell crumbs={[{ label: "All Products" }]}>
      <CatalogHeader
        title="Product Catalog"
        description="Browse our full range of brazing filler metals, fluxes, pastes and industrial cleaning chemicals. Select a category to explore subcategories and individual grades."
      />

      <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {catalog.map((cat) => {
          const total = countProducts(cat)
          return (
            <CatalogTile
              key={cat.slug}
              href={`/products/${cat.slug}`}
              title={cat.name}
              description={cat.description}
              image={cat.bannerImage}
              countLabel={total === 0 ? "Coming soon" : `${total} product${total === 1 ? "" : "s"}`}
              cta="Browse"
            />
          )
        })}
      </div>
    </CatalogShell>
  )
}
