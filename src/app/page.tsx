import { BagProvider } from "@/components/sites/nocte/bag";
import { Header } from "@/components/sites/nocte/header";
import { Hero } from "@/components/sites/nocte/hero";
import { Statement } from "@/components/sites/nocte/statement";
import { Anatomy } from "@/components/sites/nocte/anatomy";
import { Signature } from "@/components/sites/nocte/signature";
import { Finder } from "@/components/sites/nocte/finder";
import { Shop } from "@/components/sites/nocte/shop";
import { Edition } from "@/components/sites/nocte/edition";
import { Footer } from "@/components/sites/nocte/footer";

export default function Home() {
  return (
    <BagProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <Statement />
        <Anatomy />
        <Signature />
        <Finder />
        <Shop />
        <Edition />
      </main>
      <Footer />
    </BagProvider>
  );
}
