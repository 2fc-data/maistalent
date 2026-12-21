# Recon — site alvo https://www.maistalent.com.br/

**Data:** 2026-12-21 · **Fonte:** webfetch + `curl -A "Mozilla/5.0 …"` (home devolve 406 sem UA)
**Snapshot do tema:** `wp-content/themes/etalent/css/style-core.css?ver=7.1.5` + `wp-content/uploads/rftr-style-custom.css`

---

## Estrutura global (todas as páginas)

```
TopBar   : +55 (17) 99719-7078 · Seg–Sex 9:00–18:00 · redes sociais
Header   : logo · menu · info blocks ("18 anos de expertise em recursos humanos",
           "RH estratégico foco em resultado", "Treinamento e desenvolvimento") · botão "Fale Conosco"
           → sticky no scroll (menu preto, texto branco, hover/ativo #81d8d0)
Conteúdo : por página (abaixo)
Footer   : "Empresa sediada em São José do Rio Preto, com 18 anos de atuação…" + "Acesse por Aqui"
           · menu (Home, Sobre Nós, Serviços, Coaching, Artigos, Contato)
           · Atendimento: +55 (17) 99719-7078 · +55 (11) 9 7318-8870 · contato@maistalent.com.br
           · "Copyright 2017 Direitos Reservados - Mais Talent - Site desenvolvido por SmMind Comunicação Ltda."
```

**Menu exato (confirmado no HTML):**
`Home · Sobre Nós · Serviços · Mentoria de Carreira · Em busca de recolocação · Para Clientes ▾ (Etapas do Projeto | Contratamos Talentos) · Artigos · Contato`

---

## `/` — Home

1. **Slider (3 slides):**
   - "MAIS TALENT — Treinando e Desenvolvendo Pessoas" + texto institucional + "Bem-vindo a"
   - "Recrutamento de Pessoal — SELEÇÃO E HUNTING — 97% DE ASSERTIVIDADE" + "Saiba Mais"
   - "Preparatório — Como conseguir meu emprego — Curso" + "Saiba Mais"
2. **Faixa CTA:** "Obrigado pela visita. Em caso de dúvidas, estamos à disposição." + botão "Fale Conosco"
3. **3 destaques:** Recrutamento e Seleção/Hunting · Treinamento e Desenvolvimento · Diagnóstico Organizacional/Pesquisa de Clima + link "Todos os Nossos Serviços"
4. **Bloco Recolocação:** título "Recolocação no Mercado de Trabalho" + 2 parágrafos + 3 sub-blocos (Metodologia · Orientação Especializada · Nossa equipe à sua disposição) + cidades de atendimento (São José do Rio Preto, Ribeirão Preto, Campinas e Região) + botão "Contato"
5. **Nossos Serviços (cards):** Implantação de Políticas RH · Assessment e Perfil Psicoprofissional · Programas: Prêmio Destaque/Ideia Premiada/Mudança de Cultura (legendas "Mais detalhes, uma ou duas linhas") + "Todos os Nossos Serviços"
6. **"Somos focados em:"** lista de 6 tópicos (contratar pessoas certa…, motivação…, resultados através de pessoas…, desenvolver carreiras…, facilitar mudanças…, potencializar desempenho…, relocação & mentoria)
7. **"Resultados?":** Sucesso nas contratações · Sua gestão otimizada · 97% de assertividade + CTA "Solicite um atendimento personalizado…" + "Contato"
8. **Nossos Parceiros:** carrossel de logos

## `/sobre-nos/` — Sobre Nós

- Título + subtítulo "Apresentação"
- **Nossa História** (parágrafo + "Mudança de Marca." — slogan "Mais" profissionalismo/confiabilidade/talentos)
- **Quem Somos** (18 anos de atuação…)
- **Nossos Serviços** (âncora)
- **Nossa Missão** ("Ser referência na área de Gestão Humana Organizacional…")
- **Nossos Valores** (sigilo, transparência, ética)
- **Liriani Guardiano** (bio da fundadora: Psicologia, Administração, Pós-Graduação RH, Especialização Psicanálise, mentora de carreira, workshops e palestras)
- Faixa "Mais Talent Desenvolvendo e Treinando Pessoas" + "Atendimento ao Cliente"

## `/servicos/` — Serviços

- Título + subtítulo "O que fazemos"
- Introdução ("Mais Talent Desenvolvendo e Treinando Pessoas…") + observação sobre "Coaching de Acompanhamento e Adaptabilidade" (custo zero) + "média de 98% nos processos"
- **Grid "Todos os nossos serviços" (8):** Headhunter · Mentoria de Carreira · Recolocação no mercado de trabalho · Curso Preparatório · Treinamento e Desenvolvimento · Teste Vocacional · Diagnóstico Organizacional/Pesquisa de Clima · Gestão de Carreira e Sucessão
- CTA "Entre em contato…Atendimento"

> Observação: o menu footer tem item **"Coaching"** que não existe no menu principal nem como rota aparente.

## `/portfolio/mentoria-de-carreira/` — Mentoria de Carreira

1. Título da página
2. **Texto de abertura** (história pessoal da Liriani → insight → "método Mentoria de Carreira Ouro")
3. **O que é a Carreira Ouro:** mentoria de reconexão com essência; **programa de 8 encontros, 50 minutos**, objetivo específico por sessão
4. **"A Carreira Ouro é para você que:"** — lista de 10 itens (dúvidas sobre o lugar onde está · transição de carreira · desconectado · refém do trabalho · dificuldade de identificar a carreira ideal · sair da CLT · exausto · alavancar carreira · promoção · qualidade de vida)
5. **CTA final:** telefone (17) 997197078 para bate-papo inicial + botão "Conversar no WhatsApp"

## `/em-busca-de-recolocacao/` — Em busca de recolocação

1. Título + subtítulo "Processo de Recolocação Profissional: da qualificação do currículo ao resultado de carreira"
2. **3 parágrafos** do processo (plano personalizado, transferência de experiência, método)
3. **"Passo a passo do processo" — 10 fases:**
   1. Conhecendo o perfil do profissional – Quem é você?
   2. Aprofundamento na história de vida e carreira / Revisão de currículo e linkedin
   3. Definição de objetivo profissional / satisfações e insatisfações
   4. Simulação de Entrevista & Histórico das realizações
   5. Aplicação de Testes comportamentais e Psicológicos
   6. Identificar talentos e crenças limitantes / Interação com o mercado
   7. Expansão da consciência e conexão com o processo – sugestão de leituras
   8. Prática com fundamentação na Neurociência e PNL
   9. Reconhecendo potencialidades / Alinhamento de estratégia / Tomada de decisão
   10. Fechamento do processo / Insights / feedbacks
4. Faixa "O seu sucesso é nosso sucesso!"
5. **"Depoimentos de nossos clientes" — 4 depoimentos longos** (Eva Cristina da Silva Lopes Pereira — Analista de Suporte Técnico em Departamento Pessoal; Karine Salti Coutinho — Analista de RH; Patrício Galhardo Oliveira — Analista de Marketing; Tiago Alves Ferreira — Gestor de Operações)

> **Decisão de escopo:** o alvo não tem formulário nesta página (só telefone/WhatsApp). O plano prevê `RelocationForm` consumindo `POST /contact/relocation` — **acréscimo funcional do clone** (endpoint órfão no `rh_api`). Registrar como delta em `audit.md`.

## `/etapas-do-projeto/` — Etapas do Projeto (menu "Para Clientes")

1. Título + subtítulo "Veja todas as fases"
2. **Resumo das 4 etapas** (lista com títulos curtos):
   - Mapeamento de perfil — identificação do perfil profissiográfico do cargo
   - Divulgação e Triagem dos currículos dentro do perfil
   - Seleção / Entrevistas
   - Indicação dos Candidatos ao Cliente
3. **Detalhamento por etapa** (4 blocos numerados: "Primeira Etapa…", "Segunda Etapa…", "Terceira Etapa…", "Quarta Etapa…" com parágrafo explicativo cada)
4. CTA "Lembre-se. Estamos sempre à disposição. Fale conosco quando desejar!" + "Contato"

## `/contratamos-talentos/` — Contratamos Talentos (menu "Para Clientes")

⚠️ **Página praticamente vazia no alvo:** apenas o título "Contratamos Talentos" (nenhuma seção, nenhum parágrafo).

> **Decisão de escopo:** o clone mantém a rota e a página com título + CTA mínimo; **não inventar conteúdo**. Registrar em `audit.md` como S3 (alvo sem conteúdo).

## `/contato/` — Contato

- Título da página (fundo `consultoria-rio-preto-contato.jpg`, overlay preto, 55px, sem uppercase)
- **Bio lateral:** "Liriani Guardiano — Profissional com sólida formação em Psicologia e Administração de Empresas, com MBA em Recursos Humanos e especialização em Psicanálise… 15 anos de experiência… Consultora de RH, Headhunter e Mentora de Carreira…" (⚠️ **15 anos aqui × 18 anos no resto do site** — inconsistência do próprio alvo)
- **Formulário CF7 (4 campos obrigatórios):**
  | name | type | placeholder |
  |---|---|---|
  | `your-name` | text | `Nome*` |
  | `your-email` | email | `Email*` |
  | `your-subject` | text | `Assunto*` |
  | `your-message` | textarea | `Mensagem*` |

## `/category/artigos/` — Artigos (blog)

1. Título "Novidades" + aba/categoria "Artigos"
2. **Cards de post:** date-box lateral (dia grande `02` + mês abbr `ago` + data por extenso "2 de agosto de 2018") · categoria "Artigos" · título · excerpt (≈200 chars) · link "Leia Mais"
3. **5 posts publicados:**
   | slug | data | título |
   |---|---|---|
   | `aplicando-o-circulo-de-zorro` | 2018-08-02 | Aplicando o Círculo de Zorro |
   | `linha-de-losada-ja-ouviu-falar` | 2018-08-02 | Linha de Losada, já ouviu falar? |
   | `dolce-far-niente` | 2018-08-02 | Dolce far niente! |
   | `o-poder-da-gratidao` | 2018-04-09 | O PODER DA GRATIDÃO! |
   | `forca-impulsionadora-do-sucesso-autoestima` | 2018-04-05 | FORÇA IMPULSIONADORA DO SUCESSO – AUTOESTIMA |
4. **Sidebar:** busca (`Pesquisar por:` — **fora de escopo**) · widget "Sobre Nós" · widget "Principais Serviços"
5. Categoria única: `Artigos` (id 48, slug `artigos`, count 5)

## `/<slug>/` — Post individual

⚠️ **Bug no alvo:** `GET /aplicando-o-circulo-de-zorro/` retorna **500** (erro do WordPress). O conteúdo só está disponível via REST API (`/wp-json/wp/v2/posts`).

- Estrutura esperada (tema): título do post · date-box · meta (autor/categoria) · conteúdo HTML · excerpt/"leia mais" na listagem
- REST API funciona: 5 posts, `_embed` disponível (`wp:featuredmedia` para capa)

---

## Estados e interações

| Elemento | Estados |
|---|---|
| Menu desktop | normal · hover · ativo (`#81d8d0`) · dropdown "Para Clientes" aberto |
| Menu mobile | hamburger (`realfactory-mobile-button-hamburger`) · aberto/fechado |
| Slider home | slide ativo · navegação · autoplay |
| Forms | vazio · preenchendo · enviando · sucesso · erro (CF7 mostra mensagens inline) |
| Blog | listagem · card hover · "Leia Mais" · página de post · (busca — fora de escopo) |
| 404 | fundo `#23618e`, título branco, caption `#c3e7ff` (CSS `.realfactory-not-found-*`) |
| Breadcrumb | fundo `#efefef`, texto `#898989` |

## Dados de contato (fonte da verdade)

- Telefone principal: **+55 (17) 99719-7078** · secundário: **+55 (11) 9 7318-8870**
- E-mail: **contato@maistalent.com.br**
- Horário: Seg–Sex 9:00–18:00
- Instagram: `maistalentconsultoria`
- Cidades: São José do Rio Preto, Ribeirão Preto, Campinas e Região
