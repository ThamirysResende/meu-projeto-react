import React from "react";

function Mensagem() {
  return <p>Olá! Bem-vindo ao meu primeiro projeto com React s2! </p>;
}

function Titulo() {
  return <h1>Meu Projeto React</h1>;
}


function Subtitulo() {
  return <h2>Aprendendo os componentes diferentes e aplicando</h2>;
}


function Container() {
  return <div>Esse é um container</div>;
}

function Botao() {
  return <button>Clique aqui</button>;
}

function Lista() {
  return (
    <ul>
      <li>ITEM 1</li>
      <li>ITEM 2</li>
    </ul>
  );
}

function Imagem() {
  return (
    <img
      src="https://via.placeholder.com/150"
      alt=""
    />
  );
}

function LinkSite() {
  return (
    <a href="https://react.dev" target="_blank" rel="noreferrer">
      Acesse o site do React
    </a>
  );
}

function Formulario() {
  return (
    <form>
      <input type="text" placeholder="Digite algo" />
    </form>
  );
}

function Rodape() {
  return <footer> 2026 - Meu site</footer>;
}


function App() {
  return (
    <div>
      <Titulo />
      <Subtitulo />
      <Mensagem />
      <Container />
      <Botao />
      <Lista />
      <Imagem />
      <LinkSite />
      <Formulario />
      <Rodape />
    </div>
  );
}

export default App;