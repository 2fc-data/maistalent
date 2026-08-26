'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Perfis padrão
    await queryInterface.bulkInsert('profiles', [
      { id: 1, name: 'Administrador', description: 'Acesso total ao sistema' },
      { id: 2, name: 'Gerente', description: 'Gerenciamento de processos e usuários' },
      { id: 3, name: 'Colaborador', description: 'Acesso operacional' },
      { id: 4, name: 'Cliente', description: 'Acesso limitado aos seus processos' },
    ]);

    // Rules padrão
    await queryInterface.bulkInsert('rules', [
      { name: 'dashboard.view', description: 'Visualizar dashboard' },
      { name: 'users.view', description: 'Visualizar usuários' },
      { name: 'users.create', description: 'Criar usuários' },
      { name: 'users.edit', description: 'Editar usuários' },
      { name: 'users.delete', description: 'Excluir usuários' },
      { name: 'causes.view', description: 'Visualizar processos' },
      { name: 'causes.create', description: 'Criar processos' },
      { name: 'causes.edit', description: 'Editar processos' },
      { name: 'causes.delete', description: 'Excluir processos' },
      { name: 'reports.view', description: 'Visualizar relatórios' },
      { name: 'settings.manage', description: 'Gerenciar configurações' },
    ]);

    // Status padrão (including all CNJ-compliant status IDs required by checklist migrations)
    await queryInterface.bulkInsert('status', [
      { id: 1, name: 'Ativo', description: 'Processo em andamento' },
      { id: 2, name: 'Suspenso', description: 'Processo temporariamente suspenso' },
      { id: 3, name: 'Arquivado', description: 'Processo arquivado' },
      { id: 4, name: 'Concluído', description: 'Processo finalizado' },
      { id: 6, name: 'Acórdão', description: 'Acórdão proferido pelo Tribunal' },
      { id: 29, name: 'Petição', description: 'Petição apresentada' },
      { id: 30, name: 'Aguardando citação', description: 'Aguardando citação do réu' },
      { id: 31, name: 'Conclusos para despacho', description: 'Autos conclusos para despacho do juiz' },
      { id: 32, name: 'Despacho Inicial', description: 'Despacho inicial do juiz' },
      { id: 33, name: 'Distribuído', description: 'Processo distribuído' },
      { id: 34, name: 'Petição Protocolada', description: 'Petição protocolada' },
      { id: 35, name: 'Aguardando prazo', description: 'Aguardando transcurso de prazo' },
      { id: 36, name: 'Citação cumprida', description: 'Citação cumprida com sucesso' },
      { id: 37, name: 'Citação expedida', description: 'Citação expedida para o réu' },
      { id: 38, name: 'Contestação Apresentada', description: 'Contestação apresentada pela defesa' },
      { id: 39, name: 'Réplica', description: 'Réplica à contestação apresentada' },
      { id: 40, name: 'Conclusos', description: 'Autos conclusos' },
      { id: 41, name: 'Decisão', description: 'Decisão proferida' },
      { id: 42, name: 'Processo Saneado', description: 'Decisão de saneamento e organização do processo' },
      { id: 43, name: 'Audiência Designada', description: 'Audiência designada' },
      { id: 45, name: 'Aguardando Laudo', description: 'Aguardando apresentação de laudo pericial' },
      { id: 46, name: 'Juntada de documentos', description: 'Juntada de novos documentos' },
      { id: 47, name: 'Prova Pericial', description: 'Realização de prova pericial' },
      { id: 48, name: 'Conclusos para Sentença', description: 'Autos conclusos para sentença' },
      { id: 49, name: 'Publicado no Diário', description: 'Publicado no Diário Oficial' },
      { id: 50, name: 'Acórdão Publicado', description: 'Acórdão publicado pelo Tribunal' },
      { id: 51, name: 'Contra Razões', description: 'Contrarrazões apresentadas' },
      { id: 52, name: 'Julgado o Recurso', description: 'Julgamento de recurso realizado' },
      { id: 53, name: 'Recurso Interposto', description: 'Recurso interposto por uma das partes' },
      { id: 54, name: 'Remetido ao Tribunal', description: 'Autos remetidos ao Tribunal de Justiça' },
      { id: 55, name: 'Bloqueio via Sistema', description: 'Bloqueio via sistema realizado' },
      { id: 56, name: 'Cumprimento de Sentença Iniciado', description: 'Fase de cumprimento de sentença iniciada' },
      { id: 57, name: 'Intimação para Pagamento', description: 'Intimação para cumprimento de obrigação ou pagamento' },
      { id: 58, name: 'Leilão Designado', description: 'Leilão judicial designado' },
      { id: 59, name: 'Penhora', description: 'Penhora de bens realizada' },
      { id: 62, name: 'Trânsito em Julgado', description: 'Certificado o trânsito em julgado da decisão' },
      { id: 63, name: 'Audiência Realizada', description: 'Audiência realizada' },
      { id: 64, name: 'Processo Arquivado', description: 'Processo arquivado' },
      { id: 65, name: 'Suspenso - Aguardando Decisão de Processo', description: 'Suspenso aguardando decisão em processo dependente' },
      { id: 66, name: 'Suspenso - Tentativa de Acordo', description: 'Suspenso para tentativa de acordo entre as partes' },
      { id: 67, name: 'Suspenso - Esperando Resultado de Perícia', description: 'Suspenso aguardando realização de perícia' },
      { id: 68, name: 'Suspenso - Dependência de Documento Essencial', description: 'Suspenso aguardando juntada de documento essencial' },
      { id: 69, name: 'Suspenso - Testemunha/Prova Indisponível', description: 'Processo suspenso por indisponibilidade de testemunha ou prova' },
      { id: 70, name: 'Suspense - Processo Sobrestado por Decisão Superior', description: 'Processo sobrestado por decisão de instância superior' },
      { id: 71, name: 'Suspenso - Aguardando Julgamento de Tema Repetitivo', description: 'Suspenso aguardando julgamento de tema repetitivo' },
      { id: 72, name: 'Suspenso - Devedor não Encontrado', description: 'Suspenso porque o devedor não foi localizado' },
      { id: 73, name: 'Suspenso - Falta de Bens para Penhora', description: 'Suspenso por falta de bens penhoráveis' },
      { id: 74, name: 'Suspenso - Parcelamento da Dívida', description: 'Suspenso devido a parcelamento da dívida homologado' },
      { id: 75, name: 'Suspenso - Acordo em Andamento', description: 'Suspenso com negociação de acordo em andamento' },
      { id: 76, name: 'Extinção - Sem Resolução do Mérito', description: 'Processo extinto sem resolução do mérito' },
      { id: 77, name: 'Extinção - Indeferida Petição Inicial', description: 'Processo extinto devido ao indeferimento da petição inicial' },
      { id: 80, name: 'Extinção - Homologada Desistência', description: 'Processo extinto por homologação de desistência' },
      { id: 81, name: 'Extinção - Extinto por Acordo', description: 'Processo extinto por homologação de acordo' },
      { id: 82, name: 'Extinção - Homologação de Transação', description: 'Processo extinto por homologação de transação' },
      { id: 83, name: 'Extinção - Sem Mérito', description: 'Processo extinto sem julgamento de mérito' },
      { id: 84, name: 'Extinção - Com Mérito', description: 'Processo extinto com julgamento de mérito' },
      { id: 85, name: 'Extinção - Sentença Proferida', description: 'Processo extinto por sentença proferida' },
      { id: 86, name: 'Extinção - Com Resolução do Mérito', description: 'Processo extinto com resolução do mérito' },
      { id: 87, name: 'Extinção - Recurso não Conhecido', description: 'Extinto por recurso não conhecido' },
      { id: 88, name: 'Extinção - Trânsito em Julgado', description: 'Certificado o trânsito em julgado da decisão' },
      { id: 89, name: 'Extinção - Baixa dos Autos', description: 'Extinto com a baixa dos autos' },
      { id: 90, name: 'Extinção - Execução Extinta', description: 'Fase de execução ou cumprimento de sentença extinto' },
      { id: 91, name: 'Extinção - Cumprimento de Sentença Encerrado', description: 'Cumprimento de sentença encerrado' },
      { id: 92, name: 'Extinção - Satisfação da Obrigação', description: 'Extinto pela satisfação integral da obrigação' }
    ]);

    // Estágios padrão
    await queryInterface.bulkInsert('stages', [
      { id: 1, name: 'Inicial', description: 'Fase inicial do processo' },
      { id: 2, name: 'Instrução', description: 'Fase de instrução processual' },
      { id: 3, name: 'Sentença', description: 'Fase de sentença' },
      { id: 4, name: 'Recurso', description: 'Fase recursal' },
      { id: 5, name: 'Execução', description: 'Fase de execução' },
    ]);

    // Resultados padrão (including explicit IDs and additional outcomes needed by relationships)
    await queryInterface.bulkInsert('outcomes', [
      { id: 1, name: 'Procedente', description: 'Pedido totalmente procedente - Vitória total' },
      { id: 2, name: 'Improcedente', description: 'Pedido improcedente - Derrota (quando o escritório representa o autor)' },
      { id: 3, name: 'Parcialmente Procedente', description: 'Pedido parcialmente procedente - Vitória parcial' },
      { id: 4, name: 'Procedente para a Defesa', description: 'Vitória total quando o escritório representa o réu' },
      { id: 5, name: 'Acordo', description: 'Acordo entre as partes - Sem vencedor definido' },
      { id: 6, name: 'Desistência', description: 'Desistência da ação pelo cliente' },
      { id: 7, name: 'Extinção sem Julgamento', description: 'Processo extinto por questões processuais' },
      { id: 8, name: 'Em Recurso', description: 'Aguardando julgamento de recurso' },
      { id: 9, name: 'Ganho', description: 'Sentença favorável' },
      { id: 10, name: 'Parcialmente Ganho', description: 'Sentença parcialmente favorável' },
      { id: 11, name: 'Perdido', description: 'Sentença desfavorável' },
      { id: 12, name: 'Em aberto', description: 'Processo sem resultado definido ainda' },
    ]);

    // Create Admin User
    const bcrypt = require('bcrypt');
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash('admin123', salt);

    await queryInterface.bulkInsert('users', [{
      name: 'Administrador',
      username: 'admin',
      email: 'admin@rh-consulting.com',
      password_hash: password_hash,
      document: '00000000000',
      is_active: true,
      created_at: new Date(),
      updated_at: new Date()
    }]);

    // Get Admin Profile ID (assuming it's ID 1 from the insert above, but safer to subquery if needed. 
    // consistently 1 if fresh db. Let's assume 1 for this seed script or fetch it if purely SQL).
    // Simple approach: Assume ID 1 as it is the first insert.
    await queryInterface.bulkInsert('user_profiles', [{
      user_id: 1,
      profile_id: 1, // Administrador
      created_at: new Date(),
      updated_at: new Date()
    }]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('user_profiles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('outcomes', null, {});
    await queryInterface.bulkDelete('stages', null, {});
    await queryInterface.bulkDelete('status', null, {});
    await queryInterface.bulkDelete('rules', null, {});
    await queryInterface.bulkDelete('profiles', null, {});
  }
};
