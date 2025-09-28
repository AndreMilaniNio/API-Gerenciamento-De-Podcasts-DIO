# Nome da API

Gerenciador de Podcasts - DIO - NodeJs.

A pasta docs serve para guardar alguns documentos sobre o projeto.

## Descrição
Um app ao estilo netflix, aonde possa centralizar diferentes episódios de podcasts separados por categoria

## Features
 - Listar os podcasts em sessões e categorias
    - [saúde, fitness, mentalidade, humor]
 - Filtrar episódios por nome de podcast

## Como:

#### Features:
Listar os episódios de podcasts em sessões de categorias

#### Como vou implementar:
Vou retornar em uma api rest o nome do podcast, nome do episódio, imagem de capa, link

```js
[
    {
        podcastName: "Flow",
        epName: "CBUM - flow #319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/live/pQSuQmUfS30?si=WX0AaPaZlgpYgyez",
        categories: ["saúde", "fitness"]
    },
    {
        podcastName: "flow",
        epName: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdi0V4I",
        cover: "https://i.ytimg.com/vi/4KDGTdi0V4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdi0V4I",
        categories: ["esporte", "corrida"]
    }
]
```
