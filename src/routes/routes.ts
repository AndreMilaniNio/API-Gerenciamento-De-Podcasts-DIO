// Um enum em TypeScript serve para criar um conjunto de valores "fixos",
// que podem ser usados no código sem risco de erro de digitação,
// deixando tudo mais organizado e centralizado.
export enum Routes {
  // Aqui você está definindo a rota de listagem de podcasts.
  // Quando no código usar "Routes.LIST", o valor real será a string "/api/list".
  LIST = "/api/list",

  // Aqui você define a rota para episódios de podcast.
  // Ao usar "Routes.EPISODE", o valor real será a string "/api/episode".
  EPISODE = "/api/episode"
}