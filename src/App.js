import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Product from './components/Product';
import Hero from './components/Hero';
import Features from './components/Features';
import Showcase from './components/Showcase';
import About from './components/About';
import CTA from './components/CTA';

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <Hero />

        <div className="container">
        <section id="shop" className="products">
          <h2>Featured Products</h2>
          <div className="product-grid">
            <Product
              title="Aurora Lamp"
              subtitle="Calming gradients, smart dimming"
              price="$129"
              image="https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=1200&auto=format&fit=crop"
            />
            <Product
              title="Silk Notebook"
              subtitle="Lay-flat, 120gsm, fountain-friendly"
              price="$24"
              image="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop"
            />
            <Product
              title="Ceramic Mug"
              subtitle="Double-walled, hand glazed"
              price="$32"
              image="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop"
            />
          </div>
        </section>
        </div>

        <Features />
        <Showcase />
        <About />
        <div className="container"><CTA /></div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
