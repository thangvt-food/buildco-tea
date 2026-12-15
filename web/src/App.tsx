import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./components/Toast";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { BuyBox } from "./components/BuyBox";
import { Ingredients } from "./components/Ingredients";
import { Usage } from "./components/Usage";
import { AppMate } from "./components/AppMate";
import { Comparison } from "./components/Comparison";
import { Process } from "./components/Process";
import { PartnerForm } from "./components/PartnerForm";
import { Faq } from "./components/Faq";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutDialog } from "./components/checkout/CheckoutDialog";

export default function App() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <ToastProvider>
      <CartProvider>
        <a className="skip-link" href="#main">
          Bỏ qua tới nội dung
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Benefits />
          <BuyBox />
          <Ingredients />
          <Usage />
          <AppMate />
          <Comparison />
          <Process />
          <PartnerForm />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <CartDrawer onCheckout={() => setCheckoutOpen(true)} />
        {checkoutOpen && <CheckoutDialog onClose={() => setCheckoutOpen(false)} />}
      </CartProvider>
    </ToastProvider>
  );
}
