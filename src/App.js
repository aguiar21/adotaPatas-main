import React, { useState } from 'react';
import './App.css';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import SalveUmaVida from './components/SalveUmaVida';
import Footer from './components/Footer';
import PetsAdocao from './components/PetsAdocao';
import DoacoesOng from './components/DoacoesOng';
import RegistrarPet from './components/RegistrarPet';

function App() {
  const [pagina, setPagina] = useState('home');

  if (pagina === 'registrar') {
    return <RegistrarPet onVoltar={() => setPagina('home')} />;
  }

  return (
    <div className="app">
      <Hero onRegistrar={() => setPagina('registrar')} />
      <WhyChooseUs />
      <PetsAdocao />
      <DoacoesOng />
      <SalveUmaVida />
      <Footer />
    </div>
  );
}

export default App;