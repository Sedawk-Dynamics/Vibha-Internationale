import { notFound } from "next/navigation"
import { CatalogShell } from "@/components/products/catalog-shell"
import { CatalogHeader, GroupGrid } from "@/components/products/catalog-grid"
import { ProductDetail } from "@/components/products/product-detail"
import { allPaths, resolvePath } from "@/lib/products"

export function generateStaticParams() {
  return allPaths().map((path) => ({ path }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>
}) {
  const { path } = await params
  const resolved = resolvePath(path)
  if (!resolved) return {}
  const target = resolved.product ?? resolved.node
  if (!target) return {}
  return {
    title: target.name,
    description: target.description,
  }
}

export default async function CatalogCatchAll({
  params,
}: {
  params: Promise<{ path: string[] }>
}) {
  const { path } = await params
  const resolved = resolvePath(path)
  if (!resolved) notFound()

  const crumbs = resolved.trail.map((node, i) => {
    const isLast = i === resolved.trail.length - 1
    const hrefPath = resolved.trail
      .slice(0, i + 1)
      .map((n) => n.slug)
      .join("/")
    return {
      label: node.name,
      href:
        isLast && !resolved.product
          ? undefined
          : `/products/${hrefPath}`,
    }
  })

  if (resolved.product) {
    crumbs.push({ label: resolved.product.name, href: undefined })
  }

  const activePath = resolved.product
    ? [...resolved.trail.map((n) => n.slug), resolved.product.slug]
    : resolved.trail.map((n) => n.slug)

  // Product detail view
  if (resolved.product) {
    return (
      <CatalogShell
        crumbs={crumbs}
        activePath={activePath}
        datasheetUrl={resolved.product.datasheetUrl}
      >
        <ProductDetail
          product={{
            ...resolved.product,
            tagline:
              resolved.product.tagline ?? resolved.node?.name ?? "Product",
            description:
              resolved.product.description ??
              "Detailed product information coming soon.",
          }}
          viewApplicationsHref={
            resolved.product.applications?.length ? "#applications" : undefined
          }
        />
      </CatalogShell>
    )
  }

  // Group / category view — list children + direct products
  const node = resolved.node!
  return (
    <CatalogShell crumbs={crumbs} activePath={activePath}>
      <CatalogHeader title={node.name} description={node.description} />

      <GroupGrid
        node={node}
        pathPrefix={resolved.trail.map((n) => n.slug)}
      />
    </CatalogShell>
  )
}
