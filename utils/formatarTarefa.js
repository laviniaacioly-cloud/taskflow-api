function formatarTarefa(tarefa) {
  const { projetos, usuario, prioridades, ...resto } = tarefa;

  return {
    ...resto,
    projeto: projetos?.nome,
    usuario: usuario?.nome,
    prioridade: prioridades?.descricao,
    prioridade_cor: prioridades?.cor,
  };
}

module.exports = formatarTarefa;