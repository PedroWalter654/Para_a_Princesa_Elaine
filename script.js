// =====================
//  Configuração do Dono
// =====================
const SEU_NUMERO = "5542999297510"; 

// =====================
//  Controle de Áudio (Ativação por Clique Inicial)
// =====================
let musicaIniciada = false;

function iniciarMusica() {
  const musica = document.getElementById('musicaFundo');
  if (!musicaIniciada && musica) {
    musica.play().then(() => {
      musicaIniciada = true;
    }).catch(error => {
      console.log("Aguardando clique real na tela.");
    });
  }
}

function entrarNoConvite() {
  iniciarMusica();
  document.getElementById('welcomeScreen').style.display = 'none';
  document.getElementById('mainCard').style.display = 'block';
}

// =====================
//  Partículas flutuantes
// =====================
const emojis = ['❤️', '💕', '✨', '💖', '🌹', '💗', '💝', '🌟'];
const particlesContainer = document.getElementById('particles');

function spawnParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  p.style.left = Math.random() * 100 + '%';
  p.style.bottom = '0px';
  p.style.animationDuration = (4 + Math.random() * 4) + 's';
  p.style.animationDelay = '0s';
  p.style.fontSize = (12 + Math.random() * 10) + 'px';
  if (particlesContainer) {
    particlesContainer.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}

setInterval(spawnParticle, 600);

// =====================
//  Botão "Não" fujão
// =====================
const noBtn  = document.getElementById('noBtn');
const noMsg  = document.getElementById('noMsg');

const mensagensFuga = [
  'Ei, para quieto! 😡',
  'Não tente me pegar! 🏃',
  'Tô com medo de você... 👀',
  'Socorro!! 😱',
  'Você não vai conseguir! 😤',
  'Já disse que não fujo... mentira 😂',
  'Ok ok... mas clica no Sim! 🥺',
];

let tentativas = 0;

function moverBotaoNao() {
  const maxMovimento = 160; 
  const x = (Math.random() * maxMovimento * 2) - maxMovimento;
  const y = (Math.random() * maxMovimento * 2) - maxMovimento;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  if (noMsg) {
    noMsg.textContent = mensagensFuga[Math.min(tentativas, mensagensFuga.length - 1)];
  }
  tentativas++;
}

// =====================
//  Tela 1 → Tela 2
// =====================
function handleYes() {
  document.getElementById('mainContent').style.display = 'none';
  document.getElementById('planContent').style.display = 'block';
  // Removido a linha do inputData que causava erro
}

// =====================
//  Chips de seleção única (Atualizado para o Jogo)
// =====================
const selecionados = { comida: null, bebida: null, palpite: null };

function toggleChip(el, grupo) {
  const grupoId = 'chips' + grupo.charAt(0).toUpperCase() + grupo.slice(1);
  document.querySelectorAll('#' + grupoId + ' .chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selecionados[grupo] = el.textContent.trim();
}

// =====================
//  Tela 2 → Tela 3
// =====================
let resumoTextoParaWhats = "";

function confirmar() {
  const hora = document.getElementById('inputHora').value;

  const linhasHtml = [];
  const linhasTexto = [];

  // Fixo já que o convite é pro jogo de quarta!
  linhasHtml.push('📅 <span>Dia:</span> Quarta-feira (Dia do Jogo!)');
  linhasTexto.push('📅 Dia: Quarta-feira (Dia do Jogo!)');

  if (hora) {
    linhasHtml.push('🕐 <span>Hora:</span> ' + hora);
    linhasTexto.push('🕐 Hora: ' + hora);
  }
  if (selecionados.comida) {
    linhasHtml.push('🍿 <span>Comida:</span> ' + selecionados.comida);
    linhasTexto.push('🍿 Comida: ' + selecionados.comida);
  }
  if (selecionados.bebida) {
    linhasHtml.push('🥤 <span>Bebida:</span> ' + selecionados.bebida);
    linhasTexto.push('🥤 Bebida: ' + selecionados.bebida);
  }
  if (selecionados.palpite) {
    linhasHtml.push('⚽ <span>Palpite:</span> ' + selecionados.palpite);
    linhasTexto.push('⚽ Palpite: ' + selecionados.palpite);
  }

  if (linhasHtml.length > 0) {
    document.getElementById('resultSummary').innerHTML = linhasHtml.join('<br>');
    resumoTextoParaWhats = linhasTexto.join('\n');
  } else {
    document.getElementById('resultSummary').innerHTML = 'Combinado! A surpresa fica por minha conta 😉';
    resumoTextoParaWhats = 'Combinado! A surpresa fica por minha conta 😉';
  }

  document.getElementById('planContent').style.display = 'none';
  document.getElementById('resultContent').style.display = 'block';

  for (let i = 0; i < 30; i++) {
    setTimeout(spawnParticle, i * 70);
  }
}

// =====================
//  Integração WhatsApp Direct
// =====================
function enviarWhatsApp() {
  const mensagemBase = `Oii! Eu aceitei seu convite para ver o jogo! 🇧🇷🥰\n\nAqui está o nosso plano:\n\n${resumoTextoParaWhats}`;
  const urlEncoded = encodeURIComponent(mensagemBase);
  const linkWhats = `https://api.whatsapp.com/send?phone=${SEU_NUMERO}&text=${urlEncoded}`;
  
  window.open(linkWhats, '_blank'); // Abre em nova aba para não fechar o site do date
}