import Footer from "@/components/layouts/footer.tsx";
import Home from "@/pages/Home.tsx";
import Header from "@/components/layouts/header/index.tsx";

export default function Index() {
  return (
    <div>
      <Header />
      <main className="mx-auto w-full max-w-[85rem] px-4 py-5">
        <Home />
      </main>
      <Footer />
    </div>
  );
}
