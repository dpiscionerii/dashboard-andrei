// ===== EDITE SOMENTE ESTA PARTE =====
const perfil = {
  nome: "Seu Nome",
  bio: "Desenvolvedor • Criador de conteúdo",
  foto: "foto.jpg",
  fundo: "fundo.jpg", // sua imagem de fundo
};

const links = [
  { titulo: "Instagram", texto: "@seuusuario", url: "https://www.instagram.com/seuusuario", icone: "fa-brands fa-instagram", cor: "#d62976" },
  { titulo: "TikTok",    texto: "@seuusuario", url: "https://www.tiktok.com/@seuusuario",   icone: "fa-brands fa-tiktok",    cor: "#111111" },
  { titulo: "GitHub",    texto: "Meus projetos", url: "https://github.com/seuusuario",      icone: "fa-brands fa-github",    cor: "#59636e" },
];
// ====================================

const $ = (id) => document.getElementById(id);

document.title = `${perfil.nome} | Links`;
$("nome").textContent = perfil.nome;
$("assinatura").textContent = perfil.nome;
$("bio").textContent = perfil.bio;
$("ano").textContent = new Date().getFullYear();
$("iniciais").textContent = perfil.nome.split(" ").map((p) => p[0]).slice(0, 2).join("");

// Se a foto não existir, aparecem as iniciais
const foto = $("foto");
foto.onerror = () => foto.remove();
foto.src = perfil.foto;

links.forEach((item, i) => {
  const a = document.createElement("a");
  a.className = "link";
  a.href = item.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.style.setProperty("--cor", item.cor);
  a.style.animationDelay = `${0.4 + i * 0.12}s`;
  a.innerHTML = `
    <span class="icone"><i class="${item.icone}"></i></span>
    <span><strong>${item.titulo}</strong><small>${item.texto}</small></span>
    <i class="seta fa-solid fa-arrow-up-right-from-square"></i>`;
  $("links").appendChild(a);
});

// Tema claro/escuro (lembra a escolha)
const raiz = document.documentElement;
try { raiz.dataset.tema = localStorage.getItem("tema") || "escuro"; } catch {}

$("tema").addEventListener("click", () => {
  raiz.dataset.tema = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  try { localStorage.setItem("tema", raiz.dataset.tema); } catch {}
});

// Compartilhar
$("compartilhar").addEventListener("click", async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      $("aviso").textContent = "Link copiado!";
    }
  } catch (erro) {
    if (erro.name !== "AbortError") $("aviso").textContent = "Não foi possível compartilhar.";
  }
});

// Inclinação 3D do cartão (apenas com mouse)
const cartao = document.querySelector(".cartao");
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  cartao.addEventListener("mousemove", (e) => {
    const r = cartao.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cartao.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  cartao.addEventListener("mouseleave", () => (cartao.style.transform = ""));
}

// ===== IMAGEM DE FUNDO =====
const fundo = $("fundo");
fundo.style.backgroundImage = `url("${perfil.fundo}")`;
// Sem a imagem, a camada some e fica o degradê
const teste = new Image();
teste.onerror = () => fundo.remove();
teste.src = perfil.fundo;

// ===== CUBO 3D COM AS REDES =====
const lados = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];
lados.forEach((giro, i) => {
  const item = links[i % links.length];
  const face = document.createElement("div");
  face.className = "face";
  face.style.background = item.cor;
  face.style.transform = `${giro} translateZ(28px)`;
  face.innerHTML = `<i class="${item.icone}"></i>`;
  $("cubo").appendChild(face);
});

// ===== BOTÕES COM INCLINAÇÃO 3D =====
const animar = matchMedia("(prefers-reduced-motion: no-preference)").matches;
if (animar) {
  document.querySelectorAll(".link").forEach((a) => {
    a.addEventListener("pointermove", (e) => {
      const r = a.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      a.style.transform = `perspective(500px) rotateX(${-y * 14}deg) rotateY(${x * 10}deg) scale(1.03)`;
    });
    a.addEventListener("pointerleave", () => (a.style.transform = ""));
    a.addEventListener("pointercancel", () => (a.style.transform = ""));
  });
}

// ===== PARTÍCULAS EM PROFUNDIDADE =====
const tela = $("particulas");
const ctx = tela.getContext("2d");
let mx = 0, my = 0;
const novas = () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() * 0.9 + 0.1 });
const pontos = Array.from({ length: 40 }, novas);

function ajustar() {
  tela.width = innerWidth;
  tela.height = innerHeight;
  if (!animar) desenhar();
}

let ultimo = 0;
function desenhar(agora) {
  // Limita a 30 quadros por segundo
  if (animar && agora - ultimo < 33) return requestAnimationFrame(desenhar);
  ultimo = agora || 0;
  ctx.clearRect(0, 0, tela.width, tela.height);
  ctx.fillStyle = raiz.dataset.tema === "claro" ? "#5b4de0" : "#ffffff";
  pontos.forEach((p) => {
    if (animar) p.z -= 0.003;
    if (p.z <= 0.1) Object.assign(p, novas(), { z: 1 });
    const x = tela.width / 2 + (p.x / p.z) * tela.width * 0.35 + mx * (1 - p.z) * 60;
    const y = tela.height / 2 + (p.y / p.z) * tela.height * 0.35 + my * (1 - p.z) * 60;
    ctx.globalAlpha = 1 - p.z * 0.85;
    ctx.beginPath();
    ctx.arc(x, y, (1 - p.z) * 2.5 + 0.4, 0, Math.PI * 2);
    ctx.fill();
  });
  if (animar) requestAnimationFrame(desenhar);
}

addEventListener("resize", ajustar);
if (animar) {
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  });
}
ajustar();
if (animar) requestAnimationFrame(desenhar);
$("tema").addEventListener("click", () => { if (!animar) desenhar(); });
