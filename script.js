/* =========================================================
   Clube de Afiliados — script.js
   - Configure URLs e TOKEN_LOJA abaixo
   - Mobile nav, máscara CPF/CNPJ, validação, redirecionamentos
   ========================================================= */

const CONFIG = {
  // Substitua pelo token único da loja
  TOKEN_LOJA: "TOKEN_LOJA",
  URL_LOGIN: "https://admin-afiliados.fidelizarmais.com/pt-br/affiliate/auth",
  URL_REGISTER: "https://admin-afiliados.fidelizarmais.com/pt-br/affiliate/register?storeid=",
};

/* ---------- Ano dinâmico no rodapé ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobile-nav");
navToggle?.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  navToggle.setAttribute("aria-label", open ? "Abrir menu" : "Fechar menu");
  mobileNav.hidden = open;
});
mobileNav?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  })
);

/* ---------- Redirecionamentos login / cadastro ---------- */
document.querySelectorAll('[data-action="login"]').forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = CONFIG.URL_LOGIN;
  });
});
document.querySelectorAll('[data-action="register"]').forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = CONFIG.URL_REGISTER + encodeURIComponent(CONFIG.TOKEN_LOJA);
  });
});

/* ---------- Máscara e validação CPF/CNPJ ---------- */
const docInput = document.getElementById("document");
const docError = document.getElementById("document-error");
const balanceForm = document.getElementById("balance-form");

function onlyDigits(v) { return (v || "").replace(/\D+/g, ""); }

function maskDoc(v) {
  const d = onlyDigits(v).slice(0, 14);
  if (d.length <= 11) {
    // CPF 000.000.000-00
    return d
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2");
  }
  // CNPJ 00.000.000/0000-00
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function isValidCPF(cpf) {
  cpf = onlyDigits(cpf);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let s = 0;
  for (let i = 0; i < 9; i++) s += parseInt(cpf[i]) * (10 - i);
  let d1 = (s * 10) % 11; if (d1 === 10) d1 = 0;
  if (d1 !== parseInt(cpf[9])) return false;
  s = 0;
  for (let i = 0; i < 10; i++) s += parseInt(cpf[i]) * (11 - i);
  let d2 = (s * 10) % 11; if (d2 === 10) d2 = 0;
  return d2 === parseInt(cpf[10]);
}

function isValidCNPJ(cnpj) {
  cnpj = onlyDigits(cnpj);
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  const calc = (base) => {
    const w = base.length === 12
      ? [5,4,3,2,9,8,7,6,5,4,3,2]
      : [6,5,4,3,2,9,8,7,6,5,4,3,2];
    let sum = 0;
    for (let i = 0; i < base.length; i++) sum += parseInt(base[i]) * w[i];
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  const d1 = calc(cnpj.slice(0, 12));
  const d2 = calc(cnpj.slice(0, 12) + d1);
  return d1 === parseInt(cnpj[12]) && d2 === parseInt(cnpj[13]);
}

function setError(message) {
  if (message) {
    docError.textContent = message;
    docError.hidden = false;
    docInput.setAttribute("aria-invalid", "true");
  } else {
    docError.textContent = "";
    docError.hidden = true;
    docInput.removeAttribute("aria-invalid");
  }
}

docInput?.addEventListener("input", (e) => {
  const cursor = e.target.selectionStart;
  e.target.value = maskDoc(e.target.value);
  // mantém o cursor próximo do final ao digitar
  e.target.setSelectionRange(e.target.value.length, e.target.value.length);
  if (docError && !docError.hidden) setError("");
});

balanceForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = onlyDigits(docInput.value);
  if (!raw) return setError("Informe seu CPF ou CNPJ para consultar.");
  const valid = raw.length <= 11 ? isValidCPF(raw) : isValidCNPJ(raw);
  if (!valid) return setError("Documento inválido. Verifique os dígitos e tente novamente.");
  setError("");
  // TODO: integrar com sua API de saldo. Por padrão, redireciona para o login.
  window.location.href = CONFIG.URL_LOGIN;
});

/* ---------- Reveal on scroll (suave, respeitando reduced motion) ---------- */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced && "IntersectionObserver" in window) {
  const els = document.querySelectorAll(".step, .comm-card, .benefit, .usage, .cta-copy, .balance-card");
  els.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity .6s ease, transform .6s ease";
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "none";
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}
