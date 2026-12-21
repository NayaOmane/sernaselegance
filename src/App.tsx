import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { ProductCatalogProvider } from "@/context/ProductCatalogContext";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/pages/HomePage";

const CollectionPage = lazy(async () => ({ default: (await import("@/pages/CollectionPage")).CollectionPage }));
const SearchPage = lazy(async () => ({ default: (await import("@/pages/SearchPage")).SearchPage }));
const ProductDetailPage = lazy(async () => ({ default: (await import("@/pages/ProductDetailPage")).ProductDetailPage }));
const CartPage = lazy(async () => ({ default: (await import("@/pages/CartPage")).CartPage }));
const CheckoutPage = lazy(async () => ({ default: (await import("@/pages/CheckoutPage")).CheckoutPage }));
const OrderConfirmationPage = lazy(async () => ({ default: (await import("@/pages/OrderConfirmationPage")).OrderConfirmationPage }));
const AboutPage = lazy(async () => ({ default: (await import("@/pages/AboutPage")).AboutPage }));
const PrivacyPolicyPage = lazy(async () => ({ default: (await import("@/pages/PrivacyPolicyPage")).PrivacyPolicyPage }));
const TermsPage = lazy(async () => ({ default: (await import("@/pages/TermsPage")).TermsPage }));
const RefundPolicyPage = lazy(async () => ({ default: (await import("@/pages/RefundPolicyPage")).RefundPolicyPage }));
const NotFoundPage = lazy(async () => ({ default: (await import("@/pages/NotFoundPage")).NotFoundPage }));

function PageLoadingFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-6" role="status" aria-live="polite">
      <span className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Loading</span>
    </div>
  );
}

export function App() {
  return (
    <ProductCatalogProvider>
      <CartProvider>
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/collection/:productId" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-service" element={<TermsPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              <Route path="/refunds" element={<RefundPolicyPage />} />
              <Route path="/returns" element={<RefundPolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </CartProvider>
    </ProductCatalogProvider>
  );
}
