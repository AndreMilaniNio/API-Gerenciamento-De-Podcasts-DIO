// Importando módulos nativos do node
import fs from "fs"; // Ela permite que você leia, escreva, exclua, renomeie e manipule arquivos e diretórios.
import path from "path"; // Usado para lidar com caminhos de arquivos e diretórios
import { PodcastModel } from "../models/podcast-model";

// Caminho do arquivo (para fazer o __dirname funcionar, tem que deixa o tipo de exportação dinâmico, apagar o "type": "module", o typescript deixa usar mesmo não definido)
const pathData = path.join(__dirname, "../repositories/podcasts.json");

// Definindo o modelo esperado para retorno, o "Model"
export const repositoryPodcast = async (
  podcastName?: string
): Promise<PodcastModel[]> => {
  const rawData = fs.readFileSync(pathData, "utf-8");
  let jsonFile: PodcastModel[] = JSON.parse(rawData);

  // Se tiver um nome, filtra. Caso contrário, retorna todos
  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast) => podcast.podcastName === podcastName
    );
  }

  return jsonFile;
};

// Usar __dirname garante que o caminho sempre aponte para o local correto, independentemente de onde o seu código for executado.
