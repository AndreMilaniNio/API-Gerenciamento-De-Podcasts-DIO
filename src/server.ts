// Importando módulo http padrão do node
import * as http from "http";
import { app } from "./app";

// Salvando na constante server
const server = http.createServer(app);

// Salvando a porta numa constante
const port = process.env.PORT;
// Abrindo o servirdor na porta 3333
server.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}...`);
});
