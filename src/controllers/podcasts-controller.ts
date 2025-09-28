// Importando o request e response
import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { PodcastTransferModel } from "../models/podcast-transfer-model";

// Exporatndo função que retorna a response
export const getListEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  // Pegando o conteúdo do service para listar eps
  const content: PodcastTransferModel = await serviceListEpisodes();

  // Retornando o header da requisição
  res.writeHead(content.statusCode, { "content-type": "application/json" });
  res.write(JSON.stringify(content.body));
  // Retornando o body
  res.end();
};

export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const content: PodcastTransferModel = await serviceFilterEpisodes(req.url);

  res.writeHead(content.statusCode, { "content-type": "application/json" });
  res.end(JSON.stringify(content.body));
};
