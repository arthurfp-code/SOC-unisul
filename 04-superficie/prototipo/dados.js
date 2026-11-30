// SOC-unisul — dados fictícios do protótipo.
// Nenhum evento real: tudo abaixo é material de demonstração.

const ALERTAS = [
  {
    id: "ALT-0001",
    severidade: "Alta",
    estado: "Aberto",
    titulo: "Tentativa de acesso suspeita detectada",
    ativo: "srv-app-03 (Servidor de aplicações)",
    origem: "192.168.10.42 (rede interna)",
    horario: "12/11/2026 14:35",
    registrado: "12/11/2026 14:36",
    descricao: "Sequência de tentativas de login com credenciais inválidas em 4 minutos no serviço de aplicações."
  },
  {
    id: "ALT-0004",
    severidade: "Alta",
    estado: "Aberto",
    titulo: "Tráfego de saída para endereço bloqueado",
    ativo: "gw-perimetral-01 (Gateway de borda)",
    origem: "10.0.3.7",
    horario: "12/11/2026 11:02",
    registrado: "12/11/2026 11:03",
    descricao: "Conexão de saída para endereço constante em lista de bloqueio. Sessão encerrada pelo equipamento."
  },
  {
    id: "ALT-0007",
    severidade: "Alta",
    estado: "Em análise",
    titulo: "Alteração não autorizada em conta de administrador",
    ativo: "srv-email-02 (Servidor de e-mail)",
    origem: "10.0.1.18",
    horario: "12/11/2026 09:47",
    registrado: "12/11/2026 09:48",
    descricao: "Mudança de grupo de permissões fora da janela de manutenção registrada."
  },
  {
    id: "ALT-0011",
    severidade: "Alta",
    estado: "Aberto",
    titulo: "Antivírus desativado em estação de trabalho",
    ativo: "pc-financeiro-15 (Computador)",
    origem: "10.0.7.15",
    horario: "11/11/2026 18:20",
    registrado: "11/11/2026 18:22",
    descricao: "Agente de proteção encontrado desligado após reinicialização da máquina."
  },
  {
    id: "ALT-0013",
    severidade: "Alta",
    estado: "Aberto",
    titulo: "Varredura de portas a partir de estação interna",
    ativo: "srv-app-01 (Servidor de aplicações)",
    origem: "10.0.7.64",
    horario: "11/11/2026 16:58",
    registrado: "11/11/2026 16:59",
    descricao: "Padrão de conexões sequenciais em portas comuns identificado em menos de 60 segundos."
  },
  {
    id: "ALT-0018",
    severidade: "Alta",
    estado: "Aberto",
    titulo: "Falha repetida de autenticação no acesso remoto",
    ativo: "vpn-gateway (Acesso remoto)",
    origem: "177.92.44.10",
    horario: "11/11/2026 08:11",
    registrado: "11/11/2026 08:12",
    descricao: "Mais de 20 falhas de login para o mesmo usuário em 3 minutos."
  },
  {
    id: "ALT-0021",
    severidade: "Média",
    estado: "Aberto",
    titulo: "Certificado digital próximo do vencimento",
    ativo: "srv-intranet (Portal interno)",
    origem: "verificação agendada",
    horario: "11/11/2026 07:00",
    registrado: "11/11/2026 07:01",
    descricao: "Certificado TLS do portal vence em 9 dias. Renovação pendente de agendamento."
  },
  {
    id: "ALT-0025",
    severidade: "Média",
    estado: "Em análise",
    titulo: "Uso de software fora da lista autorizada",
    ativo: "pc-desenv-08 (Computador)",
    origem: "10.0.7.88",
    horario: "10/11/2026 15:44",
    registrado: "10/11/2026 15:45",
    descricao: "Instalação detectada em estação fora do catálogo de ferramentas aprovadas."
  },
  {
    id: "ALT-0029",
    severidade: "Média",
    estado: "Resolvido",
    titulo: "Espaço em disco crítico no servidor de arquivos",
    ativo: "srv-arquivos (Servidor de arquivos)",
    origem: "verificação agendada",
    horario: "10/11/2026 06:30",
    registrado: "10/11/2026 06:31",
    descricao: "Partição acima de 95%. Limpeza executada e armazenamento liberado."
  },
  {
    id: "ALT-0033",
    severidade: "Baixa",
    estado: "Aberto",
    titulo: "Tentativa de acesso a pasta restrita",
    ativo: "srv-intranet (Portal interno)",
    origem: "10.0.4.21",
    horario: "09/11/2026 19:12",
    registrado: "09/11/2026 19:12",
    descricao: "Acesso negado a diretório de configuração por usuário sem permissão."
  },
  {
    id: "ALT-0037",
    severidade: "Baixa",
    estado: "Resolvido",
    titulo: "Atualização de segurança pendente",
    ativo: "pc-recepcao-02 (Computador)",
    origem: "10.0.7.31",
    horario: "09/11/2026 10:05",
    registrado: "09/11/2026 10:06",
    descricao: "Correção acumulada pendente há 7 dias. Instalada e máquina reiniciada."
  },
  {
    id: "ALT-0040",
    severidade: "Baixa",
    estado: "Em análise",
    titulo: "Rotação de senha expirada",
    ativo: "srv-banco-dados (Banco de dados)",
    origem: "verificação agendada",
    horario: "08/11/2026 22:40",
    registrado: "08/11/2026 22:41",
    descricao: "Conta de serviço ultrapassou o período de 180 dias sem troca de senha."
  }
];

const SEVERIDADES = ["Alta", "Média", "Baixa"];
const ESTADOS = ["Aberto", "Em análise", "Resolvido"];

function rotuloClasse(texto) {
  const mapa = {
    "Alta": "alta",
    "Média": "media",
    "Baixa": "baixa",
    "Aberto": "aberto",
    "Em análise": "analise",
    "Resolvido": "resolvido"
  };
  return mapa[texto] || "";
}
