
import './App.css'

// Dados fictícios/descritivos dos destinos para alimentar os cartões

const destinos = [
  {
    nome: 'Parque Nacional da Serra da Capivara',
    local: 'São Raimundo Nonato',
    descricao: 'Um lugar extraordinário, conhecido por suas paisagens e pinturas rupestres.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Pinturas_Rupestres_Serra_da_Capivara_Piau%C3%AD.jpg',
    categoria: 'Natureza e história',
  },
  {
    nome: 'Delta do Parnaíba',
    local: 'Parnaíba',
    descricao: 'Um cenário incrível de ilhas, dunas, rios e uma natureza exuberante.',
    imagem: 'https://i.pinimg.com/736x/35/09/b3/3509b386caf595c0597fdf7e3bca17af.jpg',
    categoria: 'Ecoturismo',
  },
  {
    nome: 'Parque Nacional de Sete Cidades',
    local: 'Piracuruca',
    descricao: 'Formações rochosas impressionantes em meio à beleza do cerrado piauiense.',
    imagem: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_Nacional_de_Sete_Cidades,_PI,_Brasil.jpg',
    categoria: 'Aventura',
  },
  {
    nome: 'Cânion do Rio Poti',
    local: 'Buriti dos Montes',
    descricao: 'Grandes paredões rochosos e paisagens que impressionam os visitantes.',
    imagem: 'https://media.viagora.com.br/images/2020/12/14/parque-estadual-canion-do-rio-poti-no-municipio-de-buriti.jpg',
    categoria: 'Natureza',
  },
  {
    nome: 'Cachoeira do Urubu',
    local: 'Esperantina',
    descricao: 'Uma bela paisagem natural, ideal para quem gosta de conhecer cachoeiras.',
    imagem: 'https://www.gp1.com.br/media/images/2018/04/02/cachoeira-do-urubu.jpg',
    categoria: 'Ecoturismo',
  },
]


// Componente de cabeçalho
function Cabecalho() {
  return (
    <header className="cabecalho">
      <a href="#inicio" className="logo">
        Piauí<span>ra.</span>
      </a>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#destinos">Destinos</a>
        <a href="#sobre">Sobre</a>
      </nav>

      <a href="#destinos" className="botao-cabecalho">
        Explorar destinos
      </a>
    </header>
  )
}

// Componente reutilizável de cartão
function CartaoDestino({ nome, local, descricao, imagem, categoria }) {
  return (
    <article className="cartao-destino">
      <div className="imagem-destino">
        <img src={imagem} alt={nome} />
        <span className="categoria">{categoria}</span>
      </div>

      <div className="conteudo-cartao">
        <span className="localizacao">📍 {local}</span>
        <h3>{nome}</h3>
        <p>{descricao}</p>
        <a href="#sobre" className="link-destino">
          Conhecer destino →
        </a>
      </div>
    </article>
  )
}

// Componente de rodapé
function Rodape() {
  return (
    <footer className="rodape" id="sobre">
      <a href="#inicio" className="logo">
        Piauí<span>ra.</span>
      </a>

      <p>Descubra as belezas e experiências do Piauí.</p>

      <small>Projeto acadêmico desenvolvido para a disciplina Web 2.</small>
      <small>Integrantes: [Matheus Souza]</small>
    </footer>
  )
}

// Componente principal
function App() {
  return (
    <>
      <Cabecalho />

      <main>
        <section className="banner" id="inicio">
          <div className="banner-conteudo">
            <span className="subtitulo">DESCUBRA O PIAUÍ</span>

            <h1>
              Um destino surpreendente
              <br />
              espera por <span>você.</span>
            </h1>

            <p>
              Explore paisagens incríveis, conheça lugares históricos
              e descubra experiências inesquecíveis pelo Piauí.
            </p>

            <a href="#destinos" className="botao-principal">
              Explorar destinos →
            </a>
          </div>
        </section>

        <section className="secao-destinos" id="destinos">
          <div className="titulo-secao">
            <span className="subtitulo">LUGARES INCRÍVEIS</span>
            <h2>Explore nossos destinos</h2>
            <p>
              Selecionamos alguns lugares especiais para você conhecer
              as belezas do nosso estado.
            </p>
          </div>

          <div className="grade-destinos">
            {destinos.map((destino) => (
              <CartaoDestino
                key={destino.nome}
                nome={destino.nome}
                local={destino.local}
                descricao={destino.descricao}
                imagem={destino.imagem}
                categoria={destino.categoria}
              />
            ))}
          </div>
        </section>
      </main>

      <Rodape />
    </>
  )
}

export default App
