import React, { useState } from 'react';
import './RegistrarPet.css';

function RegistrarPet({ onVoltar }) {
  const [form, setForm] = useState({
    nome: '',
    especie: '',
    idade: '',
    porte: '',
    raca: '',
    sexo: '',
    vacinado: '',
    vermifugado: '',
    castrado: '',
  });
  const [foto, setFoto] = useState(null);
  const [fotoPreview, setFotoPreview] = useState(null);
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(file);
      setFotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="registro-sucesso">
        <div className="sucesso-card">
          {fotoPreview && <img src={fotoPreview} alt="Pet" className="sucesso-foto" />}
          <span className="sucesso-icone">🐾</span>
          <h2>Pet registrado com sucesso!</h2>
          <p>Obrigado por ajudar <strong>{form.nome}</strong> a encontrar um novo lar.</p>
          <button className="btn-voltar" onClick={onVoltar}>Voltar ao início</button>
        </div>
      </div>
    );
  }

  return (
    <div className="registro-page">
      <div className="registro-container">
        <button className="btn-voltar-topo" onClick={onVoltar}>← Voltar</button>
        <h1 className="registro-titulo">Registre seu <span>Pet</span></h1>
        <p className="registro-subtitulo">Preencha as informações do seu pet para colocá-lo para adoção.</p>

        <form className="registro-form" onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="form-group full-width">
              <label>Foto do Pet</label>
              <div className="foto-upload" onClick={() => document.getElementById('fotoInput').click()}>
                {fotoPreview ? (
                  <img src={fotoPreview} alt="Preview" className="foto-preview" />
                ) : (
                  <div className="foto-placeholder">
                    <span className="foto-icone">🐾</span>
                    <span>Clique para adicionar uma foto</span>
                  </div>
                )}
              </div>
              <input id="fotoInput" type="file" accept="image/*" onChange={handleFoto} style={{ display: 'none' }} />
            </div>

            <div className="form-group">
              <label>Nome do Pet</label>
              <input type="text" name="nome" placeholder="Ex: Rex" value={form.nome} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Espécie</label>
              <input type="text" name="especie" placeholder="Ex: Cachorro ou Gato" value={form.especie} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Idade</label>
              <input type="text" name="idade" placeholder="Ex: 2 anos e 3 meses" value={form.idade} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Porte</label>
              <input type="text" name="porte" placeholder="Ex: Pequeno, Médio ou Grande" value={form.porte} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Raça</label>
              <input type="text" name="raca" placeholder="Ex: Labrador, Vira-lata..." value={form.raca} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Sexo</label>
              <input type="text" name="sexo" placeholder="Ex: Macho ou Fêmea" value={form.sexo} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Vacinado</label>
              <input type="text" name="vacinado" placeholder="Ex: Sim ou Não" value={form.vacinado} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Vermifugado</label>
              <input type="text" name="vermifugado" placeholder="Ex: Sim ou Não" value={form.vermifugado} onChange={handleChange} required />
            </div>

            <div className="form-group full-width">
              <label>Castrado</label>
              <input type="text" name="castrado" placeholder="Ex: Sim ou Não" value={form.castrado} onChange={handleChange} required />
            </div>

          </div>

          <button type="submit" className="btn-registrar">Registrar Pet 🐾</button>
        </form>
      </div>
    </div>
  );
}

export default RegistrarPet;