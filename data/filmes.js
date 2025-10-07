const data = [
  {
    id: "1",
    nome: "Diário de uma paixão",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-03226709-873d-407c-8482-d4b920dffd22.png&w=1920&q=75",
    descricao: "Um romance atemporal entre dois jovens de mundos diferentes, enfrentando obstáculos sociais e familiares.",
    avaliacao: 7.2
  },
  {
    id: "2",
    nome: "Extermínio",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-43a4f9e6-f140-4b0c-8c20-0d85e92b8786.png&w=1920&q=100",
    descricao: "Após a liberação de um vírus mortal, sobreviventes tentam escapar do caos e da violência em uma Londres pós-apocalíptica.",
    avaliacao: 6.8
  },
  {
    id: "3",
    nome: "Missão Impossível: O Acerto Final",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-60d090fd-9b28-4469-933b-f756c885a814.png&w=1920&q=75",
    descricao: "Ethan Hunt enfrenta sua missão mais perigosa até agora para impedir uma nova ameaça global.",
    avaliacao: 7.9
  },
  {
    id: "4",
    nome: "Confinado",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-5c133b78-bb05-419d-8655-c81ceeb3195f.png&w=1920&q=100",
    descricao: "Um thriller psicológico onde um homem preso em um quarto precisa desvendar segredos para escapar.",
    avaliacao: 8.0
  },
  {
    id: "5",
    nome: "Miley Cyrus: Something Beautiful",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-91ed0d00-2849-4e89-a216-6b822d8988d5.png&w=1920&q=75",
    descricao: "Documentário musical que mostra a trajetória e bastidores do novo álbum de Miley Cyrus.",
    avaliacao: 7.5
  },
  {
    id: "6",
    nome: "Bailarina do Universo de John Wick",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-ed7499d8-5434-4102-b6d9-a4d394309e74.png&w=1920&q=75",
    descricao: "Spin-off do universo John Wick, uma jovem assassina busca vingança por sua família.",
    avaliacao: 9.0
  },
  {
    id: "7",
    nome: "Missão: Impossível - O Acerto Final",
    imagem: "https://www.claquete.com.br/fotos/filmes/poster/16332_medio.jpg",
    descricao: "A missão continua com mais ação, perseguições e reviravoltas que desafiam o impossível.",
    avaliacao: 8.5
  },
  {
    id: "8",
    nome: "Karate Kid Lendas",
    imagem: "https://www.claquete.com.br/fotos/filmes/poster/15167_medio.jpg",
    descricao: "Uma nova geração de lutadores aprende os valores do karatê sob a orientação dos mestres do passado.",
    avaliacao: 8.1
  },
  {
    id: "9",
    nome: "Premonição 6: Laços de Sangue",
    imagem: "https://www.claquete.com.br/fotos/filmes/poster/16499_medio.jpg",
    descricao: "A Morte volta a agir com planos ainda mais cruéis — será possível quebrar o ciclo?",
    avaliacao: 10
  },
  {
    id: "10",
    nome: "Homem com H",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-112c047f-5d2b-4fb8-89d2-85b3004f9e7d.png&w=1920&q=100",
    descricao: "A trajetória de um artista polêmico e irreverente que marcou gerações com sua música e atitude.",
    avaliacao: 5.8
  },
  {
    id: "11",
    nome: "Something Beautiful",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-91ed0d00-2849-4e89-a216-6b822d8988d5.png&w=1920&q=100",
    descricao: "Um romance inesperado floresce entre duas pessoas solitárias que compartilham paixões semelhantes.",
    avaliacao: 5.0
  },
  {
    id: "12",
    nome: "Bailarina",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-ed7499d8-5434-4102-b6d9-a4d394309e74.png&w=1920&q=100",
    descricao: "Inspirada por uma perda trágica, uma jovem embarca em uma jornada de redenção através da dança.",
    avaliacao: 6.7
  },
  {
    id: "13",
    nome: "Missão Impossível",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-60d090fd-9b28-4469-933b-f756c885a814.png&w=1920&q=100",
    descricao: "Ethan Hunt retorna para mais uma missão cheia de ação, disfarces e tecnologia de ponta.",
    avaliacao: 7.8
  },
  {
    id: "14",
    nome: "Premonição 6",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-d1a76f5f-d4df-4707-b05a-676b32014147.png&w=1920&q=100",
    descricao: "Uma nova visão do clássico suspense onde ninguém escapa do destino.",
    avaliacao: 8.8
  },
  {
    id: "15",
    nome: "Confinado",
    imagem: "https://www.cinemark.com.br/_next/image?url=https%3A%2F%2Fcdnim.prd.cineticket.com.br%2Fimages%2Fcms%2FmoviePoster%2FMoviePoster-5c133b78-bb05-419d-8655-c81ceeb3195f.png&w=1920&q=100",
    descricao: "Preso em um apartamento, um homem precisa sobreviver a uma pandemia e à própria sanidade.",
    avaliacao: 8.5
  }
];

export default data;