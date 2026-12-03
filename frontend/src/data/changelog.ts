export type ChangeKind = "novidade" | "melhoria" | "correcao";

export interface ChangelogChange {
  kind: ChangeKind;
  text: string;
}

export interface ChangelogVersion {
  version: string; // ex.: "1.0.0"
  date: string;    // ISO "YYYY-MM-DD"
  changes: ChangelogChange[];
}

// Mais recente primeiro. APP_VERSION e o selo "Versão atual" derivam de CHANGELOG[0].
export const CHANGELOG: ChangelogVersion[] = [
  {
    version: "2.19.0",
    date: "2026-12-03",
    changes: [
      { kind: "melhoria", text: "A janela de cards atrasados e travados do Dashboard ficou mais larga, e o nome do card aparece quase inteiro em vez de cortado." },
    ],
  },
  {
    version: "2.18.0",
    date: "2026-11-26",
    changes: [
      { kind: "melhoria", text: "Listas podem ser ordenadas por prazo: no menu ⋯ da lista (administrador e coordenador), \"Ordenar por prazo\" põe em cima os cards que vencem antes. As outras listas continuam na ordem manual." },
    ],
  },
  {
    version: "2.17.0",
    date: "2026-11-23",
    changes: [
      { kind: "melhoria", text: "Ao abrir um card atrasado, o modal mostra um selo com as horas úteis desde a criação (alerta de 72 h) e há quanto tempo ele está parado na lista (travados por setor) — os mesmos números do Dashboard. Visível só para administradores e coordenadores." },
    ],
  },
  {
    version: "2.16.1",
    date: "2026-11-16",
    changes: [
      { kind: "correcao", text: "Apagar toda a descrição de um card (ou tirar a data de entrega) volta a funcionar — antes, ao clicar fora, o texto antigo continuava lá." },
    ],
  },
  {
    version: "2.16.0",
    date: "2026-11-13",
    changes: [
      { kind: "melhoria", text: "O Guardi (HS.OS) passa a saber o que pode fazer no TaskHS em seu nome: nova consulta de capacidade, usada pela tela \"Capacidade\" do HS.OS. Só responde ao agente; para o login normal nada muda." },
    ],
  },
  {
    version: "2.15.1",
    date: "2026-11-10",
    changes: [
      { kind: "correcao", text: "Visualizador de PDF volta a abrir em navegadores mais antigos (antes mostrava \"Não foi possível carregar o visualizador\")." },
    ],
  },
  {
    version: "2.15.0",
    date: "2026-11-10",
    changes: [
      { kind: "melhoria", text: "Quadro pode ficar \"fora do alerta de atrasos\" (no editar quadro): os cards dele saem do alerta de 72 h e dos travados por setor do Dashboard sem precisar marcar as listas como concluídas — e continuam aparecendo em Minhas tarefas." },
      { kind: "correcao", text: "T.I. 2 e Expedição deixam de ter todas as listas marcadas como concluídas; os cards em andamento voltam a aparecer em Minhas tarefas." },
    ],
  },
  {
    version: "2.14.0",
    date: "2026-11-06",
    changes: [
      { kind: "melhoria", text: "Quem mexe no card — cria, edita título, descrição, data ou prioridade, comenta, anexa arquivo, mexe em checklist ou etiqueta — passa a ser membro dele automaticamente. Mover o card entre listas não conta." },
      { kind: "melhoria", text: "Os cards antigos foram corrigidos: quem já tinha trabalhado neles entrou como membro." },
    ],
  },
  {
    version: "2.13.0",
    date: "2026-11-05",
    changes: [
      { kind: "novidade", text: "Os assistentes do HS.OS agora podem consultar e trabalhar nos cards em nome da pessoa, sem acesso às telas de gestão." },
      { kind: "novidade", text: "Novo endpoint de \"minhas tarefas\" para integrações: lista os cards em que a pessoa é membro, em todos os quadros." },
    ],
  },
  {
    version: "2.12.1",
    date: "2026-10-28",
    changes: [
      { kind: "correcao", text: "Dashboard: o alerta de 72 h úteis e os travados por setor agora aparecem só para administradores e coordenadores, a pedido da Qualidade." },
    ],
  },
  {
    version: "2.12.0",
    date: "2026-10-27",
    changes: [
      { kind: "novidade", text: "Dashboard: travados por setor. Mostra quantos cards de cada setor (Financeiro, Laboratório, Expedição…) estão parados há mais de 24 h úteis na mesma lista, somando todos os quadros. Clique no setor para ver os cards." },
      { kind: "novidade", text: "Cada lista pode ter um setor, escolhido no drawer do quadro junto com as listas de concluído. As listas existentes já vieram preenchidas pelo nome. Confira e corrija o que estiver errado." },
      { kind: "novidade", text: "Tela de Setores (administrador): criar, renomear e desativar setores." },
    ],
  },
  {
    version: "2.11.0",
    date: "2026-10-27",
    changes: [
      { kind: "melhoria", text: "Dashboard novo: gráfico de movimentações por dia (cards mudados de lista) e rankings de quadros mais movimentados, quadros com mais cards, pessoas que mais movimentam e pessoas com mais cards. Escolha o período de 7, 30 ou 90 dias no topo." },
      { kind: "melhoria", text: "Clicar num quadro dos rankings abre o painel dele, que agora também mostra o gráfico e quem mais movimenta naquele quadro." },
      { kind: "melhoria", text: "Saíram do Dashboard o progresso geral, os vencidos, os que vencem hoje e a lista de boards recentes." },
    ],
  },
  {
    version: "2.10.0",
    date: "2026-10-27",
    changes: [
      { kind: "novidade", text: "Arquivar quadro: o administrador arquiva um quadro pelas configurações dele. O quadro sai da lista de quadros, do Dashboard, da busca e dos lembretes, sem perder nada." },
      { kind: "novidade", text: "Quadros arquivados ficam numa seção própria no fim da página de Boards e abrem só para leitura, para consulta. O administrador desarquiva quando quiser." },
    ],
  },
  {
    version: "2.9.0",
    date: "2026-10-27",
    changes: [
      { kind: "novidade", text: "Dashboard por quadro: escolha um quadro no topo do Dashboard para ver os cards ativos, listas, arquivados, prazos vencidos, os que vencem hoje e um gráfico com a quantidade de cards em cada lista." },
      { kind: "novidade", text: "Alerta de 72 horas úteis: o Dashboard mostra quantos cards foram criados há mais de 72 h (contando só dias de semana) e ainda não chegaram a uma lista de concluído. Clique no alerta para ver quais são, em que lista estão, e abrir cada card direto." },
      { kind: "melhoria", text: "Nas configurações do quadro, o dono ou o administrador marca quais listas são \"de concluído\". Cards nessas listas não entram no alerta de 72 h." },
    ],
  },
  {
    version: "2.8.2",
    date: "2026-10-27",
    changes: [
      { kind: "correcao", text: "A busca voltou a ser rápida: ela chegava a levar quase 20 segundos para mostrar resultados desde que passou a procurar também nos comentários." },
    ],
  },
  {
    version: "2.8.1",
    date: "2026-10-26",
    changes: [
      { kind: "correcao", text: "Ao mover um card para outro quadro, a tela agora vai junto: abre o quadro de destino já com o card aberto, em vez de ficar no quadro de onde ele saiu." },
    ],
  },
  {
    version: "2.8.0",
    date: "2026-10-26",
    changes: [
      { kind: "novidade", text: "Mover card para outro quadro: em \"Mover para…\", no menu do card, escolha o quadro e depois a lista. O card vai para o topo da lista com comentários, anexos e checklists." },
      { kind: "melhoria", text: "Ao mudar de quadro, as etiquetas do card são trocadas pelas de mesmo nome no quadro de destino. Etiqueta sem correspondente lá é retirada, assim como membros que não participam do quadro de destino." },
    ],
  },
  {
    version: "2.7.0",
    date: "2026-10-20",
    changes: [
      { kind: "novidade", text: "Lixeira: excluir um card ou uma lista não apaga mais nada. O item vai para a Lixeira do quadro (botão ao lado de Arquivados), e qualquer membro pode restaurá-lo. O card volta inteiro: comentários, checklists, anexos, etiquetas e membros." },
      { kind: "novidade", text: "Quadro excluído também vai para uma lixeira, que só administradores veem na página de Quadros. De lá dá para restaurar o quadro com tudo dentro." },
      { kind: "melhoria", text: "Só administradores podem apagar de vez um item que está na lixeira, e sempre com confirmação. A lixeira nunca se esvazia sozinha." },
    ],
  },
  {
    version: "2.6.1",
    date: "2026-10-07",
    changes: [
      { kind: "correcao", text: "Foto de perfil que não aparecia para algumas pessoas: em alguns navegadores a foto ficava só nas iniciais, mesmo depois de atualizar a página. Agora ela aparece para todo mundo." },
    ],
  },
  {
    version: "2.6.0",
    date: "2026-10-07",
    changes: [
      { kind: "melhoria", text: "Ao escolher a foto de perfil, agora dá para ajustar como ela vai ficar antes de salvar: arraste para posicionar e use o zoom (pelo controle ou pela rodinha do mouse). Antes o sistema cortava o meio da foto sozinho, e em foto em pé às vezes a cabeça ficava de fora." },
    ],
  },
  {
    version: "2.5.0",
    date: "2026-10-07",
    changes: [
      { kind: "novidade", text: "Meu perfil: clicando no seu nome, no canto superior direito, abre um menu com \"Meu perfil\". Lá dá para mudar o seu nome e colocar uma foto. A foto aparece no lugar das iniciais em todo o sistema — nos cards, nos comentários e na lista de membros." },
      { kind: "melhoria", text: "O botão de modo claro/escuro e o de sair foram para dentro desse mesmo menu do seu nome." },
    ],
  },
  {
    version: "2.4.1",
    date: "2026-09-29",
    changes: [
      { kind: "correcao", text: "Criar uma lista ou um card fazia ele aparecer duas vezes na tela — só sumia a cópia depois de apertar F5. Era só visual (nunca foi criado em dobro de verdade), e agora aparece uma vez só. O mesmo valia para copiar card, restaurar card ou lista arquivada e criar etiqueta." },
      { kind: "correcao", text: "Card aberto pela busca ou pelos Logs às vezes precisava ser fechado duas vezes: no primeiro clique no X ele fechava e abria de novo sozinho. Agora fecha de primeira." },
    ],
  },
  {
    version: "2.4.0",
    date: "2026-09-29",
    changes: [
      { kind: "melhoria", text: "Mover um card pelo \"Mover para…\" de dentro do card agora coloca ele no topo da lista de destino, e não mais no final. Assim ele aparece logo de cara, sem precisar rolar a lista para achar." },
      { kind: "correcao", text: "Importar do Trello um quadro com cartões que tinham data de entrega podia falhar no meio. Agora as datas de entrega vêm junto com o cartão e a importação vai até o fim." },
    ],
  },
  {
    version: "2.3.0",
    date: "2026-09-18",
    changes: [
      { kind: "novidade", text: "Agora dá para mandar imagem no comentário do card. Tire o print e cole com Ctrl+V direto na caixa de comentário — não precisa mais salvar em arquivo antes. Também dá para arrastar a imagem para cima da caixa ou escolher pelo ícone de clipe. São até 5 imagens por comentário, e o comentário pode ser só a imagem, sem texto nenhum." },
      { kind: "melhoria", text: "A imagem mandada no comentário entra sozinha na lista de Anexos do card. Ou seja: ela aparece junto do texto que a explica e também fica guardada com os outros arquivos do card, sem ninguém precisar anexar duas vezes. Apagar o comentário não apaga a imagem dos Anexos." },
    ],
  },
  {
    version: "2.2.1",
    date: "2026-08-31",
    changes: [
      { kind: "correcao", text: "Quem desistia do login com a Microsoft — voltando ou negando o acesso na tela dela — caía no TaskHS com a mensagem \"Falha na autenticação com a Microsoft\", como se algo tivesse quebrado. Agora volta para a tela de login sem mensagem nenhuma, porque não houve falha: foi uma desistência." },
      { kind: "correcao", text: "O retorno do login com a Microsoft derrubava a resposta do servidor quando recebia um endereço malformado, com acento ou emoji no lugar do código de segurança. Não dava acesso a ninguém, mas quebrava a página em vez de devolver a pessoa ao login — agora qualquer retorno estranho cai na tela de login normalmente." },
    ],
  },
  {
    version: "2.2.0",
    date: "2026-08-28",
    changes: [
      { kind: "novidade", text: "Agora dá para mover o card de lista sem fechar o cartão: no menu \"⋮\" ao lado do X, escolha \"Mover para…\" e clique na lista de destino. O card vai para o fim da lista escolhida e o cartão continua aberto, já mostrando a lista nova — não precisa mais fechar e procurar o card no meio do quadro." },
      { kind: "melhoria", text: "As ações do cartão (mover, copiar, arquivar e excluir) saíram do rodapé e foram para o menu \"⋮\" do topo. O cartão ficou menos poluído e, principalmente, \"Arquivar\" não é mais um link solto logo abaixo de \"Adicionar checklist\" — agora está dentro do menu e pede confirmação, que era de onde vinham os arquivamentos sem querer." },
    ],
  },
  {
    version: "2.1.0",
    date: "2026-08-28",
    changes: [
      { kind: "novidade", text: "Agora dá para entrar no TaskHS com a conta Microsoft da empresa: na tela de login, clique em \"Entrar com Microsoft\" e use o mesmo e-mail e senha do Outlook — sem precisar decorar mais uma senha. O login por e-mail e senha continua funcionando normalmente. Só entra quem já tem usuário cadastrado no TaskHS; se o seu e-mail não estiver na lista, fale com o administrador." },
    ],
  },
  {
    version: "2.0.2",
    date: "2026-08-20",
    changes: [
      { kind: "correcao", text: "Os números do topo da Dashboard (quadros, cards, vencidos) agora refletem tudo a que você tem acesso. Para administradores e coordenadores, isso passa a ser a empresa inteira; antes contava só os quadros de que a pessoa era membro formal, o que deixava o painel do admin sempre baixo (ex.: \"1 quadro\") mesmo tendo acesso a todos." },
    ],
  },
  {
    version: "2.0.1",
    date: "2026-08-19",
    changes: [
      { kind: "novidade", text: "Marcação de \"concluído\" nos cards: clique na bolinha à esquerda do título — ou no botão \"Marcar como concluído\" dentro do card — para marcá-lo. A marcação é compartilhada e em tempo real: quando alguém marca, todos que estão no quadro veem na hora, ficando verde. Clique de novo para desmarcar. Fica registrado no histórico do card quem marcou." },
    ],
  },
  {
    version: "2.0.0",
    date: "2026-08-19",
    changes: [
      { kind: "novidade", text: "No cartão, agora aparece a data de criação, quem criou e — nos arquivados — quem arquivou e quando. Cartões vindos da integração aparecem como criados pela \"Integração (gestor)\". Cartões antigos (anteriores ao registro de atividades) mostram só a data." },
      { kind: "novidade", text: "Administradores e coordenadores podem reordenar as listas: no menu (⋮) da lista há \"Mover para a esquerda\" e \"Mover para a direita\". É restrito a esses perfis — membros comuns não movem as listas, já que elas são as etapas do fluxo." },
      { kind: "melhoria", text: "As janelas (cartão, configurações, automações, etiquetas, arquivados, criar/editar usuário e board) não fecham mais ao clicar fora — só pelo botão \"X\" (ou Esc). Assim ninguém perde o que estava digitando com um clique acidental. Os visualizadores de imagem e PDF continuam fechando com um clique, como antes." },
      { kind: "correcao", text: "Os comentários passam a aparecer sempre do mais recente para o mais antigo, com ordenação garantida por data." },
    ],
  },
  {
    version: "1.13.8",
    date: "2026-08-13",
    changes: [
      { kind: "melhoria", text: "No aviso de erro, o botão principal passou a ser \"Voltar para o início\", que troca de tela por dentro do sistema sem recarregar a página — assim você não precisa passar pelo Fortipam de novo. Recarregar continua disponível como último recurso, agora avisando que vai pedir o login externo outra vez." },
    ],
  },
  {
    version: "1.13.7",
    date: "2026-08-13",
    changes: [
      { kind: "correcao", text: "Achada e corrigida uma das causas da tela sumir: ao abrir um PDF, o sistema busca o visualizador na hora, e bastava essa busca falhar — uma oscilação de internet, ou o servidor reiniciando durante uma atualização — para a tela inteira apagar. Agora ele tenta de novo sozinho e, se ainda assim não vier, quebra só o painel do PDF (com um \"Tentar de novo\"), mantendo o quadro e o cartão abertos. O arquivo continua disponível pelo botão de baixar." },
    ],
  },
  {
    version: "1.13.6",
    date: "2026-08-11",
    changes: [
      { kind: "correcao", text: "Quando alguma tela quebrava, o sistema inteiro sumia e ficava só o fundo em branco, sem explicação. Agora aparece um aviso com o que aconteceu e um botão para recarregar — e a barra lateral continua funcionando, então dá para ir para outra tela sem perder a sessão. Se isso acontecer com você, um print do quadro cinza mostra exatamente onde foi o defeito." },
    ],
  },
  {
    version: "1.13.5",
    date: "2026-08-10",
    changes: [
      { kind: "correcao", text: "Ao abrir um card pela aba \"Arquivados\", o painel agora fica aberto por trás — ao fechar o card você volta direto para a lista de arquivados, sem precisar reabri-la. Também corrigido um detalhe interno de estrutura do botão do card." },
    ],
  },
  {
    version: "1.13.4",
    date: "2026-08-10",
    changes: [
      { kind: "melhoria", text: "Na aba \"Arquivados\", agora dá para clicar no nome do card e abrir o conteúdo dele (descrição, comentários, checklists, anexos) sem precisar restaurar antes. Restaurar e Excluir continuam como botões ao lado." },
    ],
  },
  {
    version: "1.13.3",
    date: "2026-08-10",
    changes: [
      { kind: "correcao", text: "Ajuste de segurança: o endpoint de integração passou a devolver apenas os campos públicos dos usuários na resposta, alinhando-o com o resto da API." },
    ],
  },
  {
    version: "1.13.2",
    date: "2026-08-10",
    changes: [
      { kind: "correcao", text: "A aba \"Arquivados\" não abria em quadros cujos cartões arquivados tinham etiqueta — dava erro e a lista aparecia vazia. Agora os cartões e listas arquivados aparecem normalmente." },
    ],
  },
  {
    version: "1.13.1",
    date: "2026-07-30",
    changes: [
      { kind: "melhoria", text: "Ao criar ou editar uma etiqueta, a cor agora sai de um seletor completo — o mesmo círculo de cores do sistema, com o código da cor ao lado — em vez das oito opções fixas. Dá para usar exatamente a cor que você quiser." },
    ],
  },
  {
    version: "1.13.0",
    date: "2026-07-30",
    changes: [
      { kind: "novidade", text: "Busca global na barra do topo: encontra cards em todos os quadros a que você tem acesso, de qualquer página. Além do título e da descrição, ela varre os campos de observação que a integração preenche e o texto dos comentários — então dá para achar um atendimento pelo número de série do aparelho, mesmo quando ele só foi escrito na conversa do cartão. Ignora acentos (\"calibracao\" acha \"Calibração\"), aceita várias palavras em qualquer ordem, e o atalho Ctrl+K abre a busca de onde você estiver." },
      { kind: "novidade", text: "Cards arquivados também aparecem no resultado da busca, marcados com o selo \"Arquivado\". Ao abrir um deles, o cartão mostra um aviso no topo com um botão para restaurá-lo direto dali." },
      { kind: "melhoria", text: "Cada pessoa só encontra cards dos quadros de que participa (administradores e coordenadores continuam enxergando todos), e os cartões abrem mais rápido em quadros com muitos comentários." },
    ],
  },
  {
    version: "1.12.4",
    date: "2026-07-30",
    changes: [
      { kind: "melhoria", text: "Dentro de um cartão, a tecla Esc agora fecha o que estiver aberto: primeiro a imagem ampliada, o PDF ou a etapa em destaque; depois sai do campo que estava sendo editado (salvando o que foi digitado); e, por fim, fecha o cartão. Pedido dos usuários." },
    ],
  },
  {
    version: "1.12.3",
    date: "2026-07-22",
    changes: [
      { kind: "melhoria", text: "O título das listas agora aparece por inteiro, quebrando em mais de uma linha quando necessário, em vez de ser cortado com \"…\". Pedido dos usuários — facilita distinguir listas com nomes parecidos e longos." },
    ],
  },
  {
    version: "1.12.2",
    date: "2026-07-22",
    changes: [
      { kind: "correcao", text: "O visualizador de PDF mostrava \"Não foi possível exibir o PDF\" no site publicado, mesmo com o arquivo intacto no servidor. Era o servidor entregando um componente interno do visualizador com o tipo errado, e o navegador o bloqueava. Corrigido — os PDFs voltam a abrir normalmente, sem precisar reenviar nada." },
    ],
  },
  {
    version: "1.12.1",
    date: "2026-07-22",
    changes: [
      { kind: "melhoria", text: "Os anexos agora aceitam arquivos XML (ex.: NF-e), importante para o setor financeiro. Vale mesmo quando o navegador não identifica o tipo do arquivo — o sistema reconhece pelo final \".xml\" do nome." },
    ],
  },
  {
    version: "1.12.0",
    date: "2026-07-22",
    changes: [
      { kind: "melhoria", text: "Agora dá para selecionar e copiar o texto do PDF direto no visualizador — útil para pegar valores, CNPJ, números de OC e etc. de uma proposta sem redigitar. O visualizador continua igual (abrir pelo olho, baixar, fechar), só que o texto passou a ser selecionável em qualquer navegador." },
    ],
  },
  {
    version: "1.11.2",
    date: "2026-07-22",
    changes: [
      { kind: "melhoria", text: "Os comentários de um cartão agora aparecem do mais recente para o mais antigo — o último comentário fica no topo da lista, logo abaixo da caixa de escrever." },
    ],
  },
  {
    version: "1.11.1",
    date: "2026-07-22",
    changes: [
      { kind: "melhoria", text: "Cards novos criados pela integração (GestorHS) agora entram no topo da lista, não mais no fundo — a chegada mais recente fica logo na frente. Quando o GestorHS move um card de uma etapa para outra, o posicionamento continua como antes." },
    ],
  },
  {
    version: "1.11.0",
    date: "2026-07-22",
    changes: [
      { kind: "novidade", text: "O painel do lado direito do cartão agora tem duas abas: \"Comentários\" e \"Atividade\". Na aba Atividade você vê o histórico do cartão — quem criou, moveu (de qual lista para qual), editou, anexou, comentou e etc. — com o nome de quem fez e quando. O histórico já era registrado; agora qualquer membro do quadro consegue vê-lo direto no cartão, sem depender da tela de Logs (que é só de administrador)." },
    ],
  },
  {
    version: "1.10.1",
    date: "2026-07-20",
    changes: [
      { kind: "novidade", text: "Agora dá para anexar arrastando: arraste um arquivo do computador para cima do cartão aberto e solte — aparece um aviso \"Solte para anexar ao cartão\" e o arquivo é enviado. O botão \"+ Adicionar\" continua funcionando para quem preferir escolher pelo explorador." },
    ],
  },
  {
    version: "1.10.0",
    date: "2026-07-20",
    changes: [
      { kind: "novidade", text: "Agora dá para editar e excluir os próprios comentários de um cartão — passe o mouse sobre o comentário e use os botões de lápis e lixeira. Ao editar, o comentário mostra um \"(editado)\" que, ao clicar, revela o texto anterior; nada se perde. Administradores e coordenadores também podem excluir comentários de qualquer pessoa." },
      { kind: "melhoria", text: "Comentário excluído não some da conversa: fica no lugar marcado como \"Comentário excluído\", preservando a ordem da discussão." },
    ],
  },
  {
    version: "1.9.3",
    date: "2026-07-20",
    changes: [
      { kind: "novidade", text: "PDFs anexados agora abrem direto numa janela dentro do TaskHS, pelo botão de olho ao lado do anexo — dá para ler, dar zoom, buscar no texto e imprimir sem precisar baixar. O botão de baixar continua ali para quem quiser o arquivo." },
      { kind: "melhoria", text: "Anexo que não consegue ser baixado agora avisa: a linha fica marcada em vermelho com o motivo (ex.: arquivo indisponível no servidor), em vez de simplesmente não fazer nada ao clicar." },
    ],
  },
  {
    version: "1.9.2",
    date: "2026-07-20",
    changes: [
      { kind: "correcao", text: "No modo claro, o nome \"TaskHS\" no rodapé da barra lateral ficava branco sobre fundo claro e sumia. O mesmo acontecia com o nome da lista dentro do painel de Automações." },
    ],
  },
  {
    version: "1.9.1",
    date: "2026-07-20",
    changes: [
      { kind: "novidade", text: "A tela de Logs agora tem paginação de verdade, com números de página, \"Anterior\"/\"Próxima\" e a contagem de quantos registros você está vendo. Antes só havia \"Carregar mais\", que ia empilhando tudo numa lista sem fim — para chegar a um registro antigo era preciso clicar muitas vezes." },
      { kind: "melhoria", text: "As telas de Usuários e Logs passam a ocupar a largura inteira, igual ao Dashboard e à de Boards, em vez de ficarem espremidas no meio com espaço vazio dos lados." },
      { kind: "melhoria", text: "A janela \"O que há de novo?\" ficou mais larga e mais alta, para caber mais texto sem tanta rolagem." },
      { kind: "correcao", text: "Partes das telas de Usuários, Logs e Login seguiam o tema do Windows em vez do botão de tema do próprio sistema. Quem usava o computador no modo claro e o TaskHS no escuro (ou o contrário) via cores trocadas nessas telas." },
    ],
  },
  {
    version: "1.9.0",
    date: "2026-07-20",
    changes: [
      { kind: "melhoria", text: "Mudanças na estrutura do banco passam a ser aplicadas sozinhas quando o sistema sobe. Antes era preciso lembrar de rodar um comando à mão antes de cada atualização — e quando esse passo era esquecido o sistema saía do ar." },
      { kind: "novidade", text: "Cada quadro pode ter um ícone. Em Configurações do board, logo abaixo da Cor, há uma grade com 32 ícones (pasta, pessoas, gráfico, ferramenta, caminhão, dinheiro, laboratório, capacete, estetoscópio e outros) — escolha um e ele passa a aparecer na grade e na lista de Boards, no Dashboard e no cabeçalho do quadro, pintado com a cor do quadro. Dá para reconhecer o quadro sem precisar ler o nome. Quem preferir, é só usar \"Sem ícone\" para voltar ao símbolo padrão." },
    ],
  },
  {
    version: "1.8.3",
    date: "2026-07-20",
    changes: [
      { kind: "melhoria", text: "A cor da lista agora tinge a coluna inteira (faixa no topo, contorno e fundo), em vez de colorir só o nome. O título volta a ser branco/escuro conforme o tema, ficando mais fácil de ler, e dá para identificar as etapas do quadro de longe." },
      { kind: "correcao", text: "No modo claro as listas ficavam com um fundo escuro e um gradiente vazando por trás — agora o fundo acompanha o tema (claro no modo claro, escuro no modo escuro) e o gradiente sumiu." },
      { kind: "melhoria", text: "A borda das listas ficou mais visível, separando melhor uma coluna da outra." },
      { kind: "correcao", text: "A barra de rolagem sumia no modo claro por ser quase branca; agora é cinza nos dois temas." },
    ],
  },
  {
    version: "1.8.2",
    date: "2026-07-18",
    changes: [
      { kind: "correcao", text: "Agora dá para arrastar o quadro para os lados segurando o mouse em cima dos próprios cartões, e não só no espaço vazio. Clicar no cartão continua abrindo ele normalmente, e mover o cartão de lista continua sendo pela alcinha do canto superior direito." },
    ],
  },
  {
    version: "1.8.1",
    date: "2026-07-18",
    changes: [
      { kind: "melhoria", text: "Permissões ajustadas para a rotina da empresa: criar e importar quadro, adicionar/renomear/mudar cor/arquivar/excluir listas e gerenciar etiquetas passam a ser só de administradores e coordenadores — as listas são etapas do fluxo e não devem mudar à toa. Membros continuam trabalhando normalmente nos cartões (criar, mover, comentar, checklists, anexos e marcar etiquetas que já existem)." },
    ],
  },
  {
    version: "1.8.0",
    date: "2026-07-17",
    changes: [
      { kind: "novidade", text: "O quadro agora atualiza em tempo real: quando alguém (ou a integração) move, cria, arquiva ou edita um cartão, listas ou etiquetas, todo mundo que está com o quadro aberto vê na hora, sem precisar atualizar a página. O cartão aberto também sincroniza ao vivo, sem apagar o que você está digitando." },
    ],
  },
  {
    version: "1.7.1",
    date: "2026-07-17",
    changes: [
      { kind: "melhoria", text: "Nas observações de integração, links agora aparecem como um \"Abrir link\" azul clicável (abre em nova aba), em vez do endereço completo — que podia ficar enorme." },
    ],
  },
  {
    version: "1.7.0",
    date: "2026-07-17",
    changes: [
      { kind: "novidade", text: "Observações de integração: quadros que recebem dados de outro sistema (ex.: GestorHS) agora mostram esses dados em botões acima da descrição — um por etapa (Recebido, Laboratório, etc.) — que abrem uma janelinha com o texto. A descrição volta a ser 100% sua. Ligue e nomeie as etapas nas Configurações do quadro." },
    ],
  },
  {
    version: "1.6.0",
    date: "2026-07-17",
    changes: [
      { kind: "melhoria", text: "A integração com outros sistemas (GestorHS) agora identifica a lista pelo id, não pelo nome. Antes, renomear uma lista fazia os cards passarem a cair num quadro novo criado em silêncio; agora o sistema avisa na hora que o id não existe." },
      { kind: "correcao", text: "Excluir uma lista cujo cartão tivesse lembrete dava erro. Agora funciona." },
    ],
  },
  {
    version: "1.5.0",
    date: "2026-07-17",
    changes: [
      { kind: "novidade", text: "Marque pessoas nos comentários: digite @ e escolha alguém do quadro. A pessoa recebe uma notificação de que foi mencionada, e o nome aparece destacado no comentário." },
      { kind: "melhoria", text: "Comentários agora aceitam até 20 mil caracteres — cabe uma thread de e-mail colada. Se algo impedir o envio, a tela passa a dizer o motivo em vez de não fazer nada." },
    ],
  },
  {
    version: "1.4.1",
    date: "2026-07-16",
    changes: [
      { kind: "correcao", text: "Cartões voltaram a mostrar TODOS os membros, comentários, etiquetas, anexos e checklists. Havia uma falha que fazia cada cartão exibir apenas um item de cada — e impedia excluir um quadro que tivesse um cartão assim." },
      { kind: "correcao", text: "Só quem é membro do quadro pode ser atribuído a um cartão, como no Trello. Antes dava para atribuir qualquer pessoa da empresa, e ela recebia notificação e lembretes de um cartão que não conseguia abrir." },
      { kind: "correcao", text: "Remover alguém de um quadro agora tira essa pessoa dos cartões dela ali e apaga os lembretes pessoais dela no quadro. A tela avisa quantos cartões serão afetados antes de confirmar." },
      { kind: "correcao", text: "Mover ou copiar um cartão para outro quadro agora deixa para trás quem não é membro do quadro de destino, e as etiquetas que não existem lá." },
      { kind: "correcao", text: "Notificações de comentário e lembretes de vencimento só vão para quem é membro do quadro." },
    ],
  },
  {
    version: "1.4.0",
    date: "2026-07-16",
    changes: [
      { kind: "novidade", text: "Todos os quadros da empresa agora aparecem na listagem: os que você não participa vêm com cadeado, mostrando quem são os membros e com quem falar para pedir acesso." },
      { kind: "novidade", text: "Configurações do board agora tem a seção Membros do quadro, para adicionar e remover pessoas — antes não havia nenhuma tela para isso." },
      { kind: "correcao", text: "Correção de segurança: quadros de que você não é membro agora ficam realmente inacessíveis. Antes, qualquer pessoa logada conseguia abrir qualquer quadro pelo endereço e ler listas, cards, comentários e anexos." },
      { kind: "correcao", text: "Correção de segurança: só o dono do quadro, administradores e coordenadores podem gerenciar os membros. Antes, qualquer pessoa podia se adicionar a qualquer quadro, inclusive como dona." },
      { kind: "correcao", text: "Correção de segurança: não é mais possível mover, copiar ou alterar cards, checklists, etiquetas e anexos de um quadro do qual você não participa." },
      { kind: "correcao", text: "Membros comuns voltaram a conseguir atribuir pessoas aos cards — o seletor de membros ficava travado em \"Carregando…\" para quem não era administrador." },
      { kind: "correcao", text: "Copiar um cartão que tivesse etiquetas dava erro e não copiava. Agora funciona." },
    ],
  },
  {
    version: "1.3.1",
    date: "2026-07-13",
    changes: [
      { kind: "melhoria", text: "As listas do quadro agora ocupam a altura toda até o rodapé: a rolagem para ver os demais cards acontece dentro da lista, não na página." },
    ],
  },
  {
    version: "1.3.0",
    date: "2026-07-13",
    changes: [
      { kind: "novidade", text: "Auditoria completa: o sistema registra quem fez cada alteração (até adicionar ou remover uma etiqueta), além de logins e tentativas bloqueadas." },
      { kind: "novidade", text: "Nova página Logs (exclusiva do Administrador) com filtros por pessoa, ação, tipo, período, busca e paginação." },
    ],
  },
  {
    version: "1.2.0",
    date: "2026-06-26",
    changes: [
      { kind: "novidade", text: "Novo perfil Coordenador: faz tudo que o Administrador faz, exceto gerenciar Administradores (e áreas exclusivas de Administrador)." },
    ],
  },
  {
    version: "1.1.1",
    date: "2026-06-26",
    changes: [
      { kind: "melhoria", text: "Integração: sistemas externos podem arquivar/desarquivar um card (ex.: OS cancelada no GestorHS arquiva o card)." },
    ],
  },
  {
    version: "1.1.0",
    date: "2026-06-22",
    changes: [
      { kind: "novidade", text: "Integração com sistemas externos: o GestorHS (e outros) podem abrir e atualizar cards automaticamente via API." },
    ],
  },
  {
    version: "1.0.1",
    date: "2026-06-22",
    changes: [
      { kind: "melhoria", text: "Modal de automações redesenhada, com regras no formato \"Quando → Então\" e botão para ligar/desligar." },
      { kind: "melhoria", text: "Rodapé da barra lateral com o nome em destaque e o crédito da Health & Safety Tech." },
    ],
  },
  {
    version: "1.0.0",
    date: "2026-06-22",
    changes: [
      { kind: "novidade", text: "Lançamento oficial do TaskHS — substituto do Trello na Health & Safety." },
      { kind: "novidade", text: "Quadros, listas e cartões com arrastar e soltar." },
      { kind: "novidade", text: "Etiquetas, membros, comentários e checklists nos cartões." },
      { kind: "novidade", text: "Anexos (arquivos e imagens) nos cartões." },
      { kind: "novidade", text: "Lembretes automáticos por data de entrega e lembretes pessoais." },
      { kind: "novidade", text: "Automações por evento (ex.: ao mover um cartão para uma lista, marcar a data como concluída)." },
      { kind: "novidade", text: "Notificações no sino, importação de quadros do Trello e administração de usuários." },
    ],
  },
];

export const APP_VERSION = CHANGELOG[0].version;
