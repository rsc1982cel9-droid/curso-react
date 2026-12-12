// Servidor local simples para abrir o curso no navegador.
// Uso: npm start   → http://localhost:5500
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const porta = Number(process.env.PORT) || 5500;
const tipos = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".md": "text/plain" };

createServer(async (req, res) => {
  try {
    let caminho = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([\\/]\.\.)+/, "");
    let arquivo = join(raiz, caminho);
    if ((await stat(arquivo)).isDirectory()) arquivo = join(arquivo, "index.html");
    const dados = await readFile(arquivo);
    res.writeHead(200, { "Content-Type": (tipos[extname(arquivo)] || "application/octet-stream") + "; charset=utf-8", "Cache-Control": "no-store" });
    res.end(dados);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Não encontrado");
  }
}).listen(porta, () => console.log(`Curso rodando em http://localhost:${porta}`));
