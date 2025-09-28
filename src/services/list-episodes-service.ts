import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/http-status-code";

// Função que lista os eps dos podcasts
export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
  // Define contrato
  let responseFormat: PodcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  // Busca os dados
  const data = await repositoryPodcast();

  // Verifico tipo de resposta
  responseFormat = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NOCONTENT,
    body: data,
  };

  // retorna a data, que é o array de coisas no caso
  return responseFormat;
};
