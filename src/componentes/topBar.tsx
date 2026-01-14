import './css/topBar.css';
import React from 'react';
import { Link } from 'react-router-dom';
export default function TopBar() {
  return (
    <div className="top-bar">
      <h2>Portifólio de Alison</h2>
      <div>
        <Link to="/"><button>Home</button></Link>
        <Link to="/sobre"><button>Sobre</button></Link>
        <Link to="/projetos"><button>Projetos</button></Link>
        <Link to="/contato"><button>Contato</button></Link>
      </div>
    </div>
  );
}