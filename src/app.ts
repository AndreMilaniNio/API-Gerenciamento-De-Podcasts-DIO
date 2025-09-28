// Importando módulo http padrão do node
import * as http from "http";

import {
  getFilterEpisodes,
  getListEpisodes,
} from "./controllers/podcasts-controller";

// Importando as variáveis de rota
import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/http-methods";



export const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  // Aplicando QueryString (texto pra consulta)
  // http://localhost:3333/api/episode?p=flow
  const baseUrl = request.url?.split("?")[0];

  // Requisição GET
  if (request.method === HttpMethods.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(request, response);
  }

  if (request.method === HttpMethods.GET && baseUrl === Routes.EPISODE) {
    await getFilterEpisodes(request, response);
  }
};
