// api/calcular.js
// Esta função roda no SERVIDOR (Vercel), nunca no navegador da pessoa.
// Por isso, a base de produtos e as fórmulas de cálculo não aparecem
// se alguém inspecionar o código-fonte do site.

const produtos = require('../data/produtos.json');

function unidadeParaGramas(qtd, unidade) {
  if (unidade === 'g') return qtd;
  if (unidade === 'kg') return qtd * 1000;
  if (unidade === 'ton') return qtd * 1000000;
  return qtd;
}

function calcularItem(item, doseHomoAlvo, doseHeteroAlvo) {
  if (!item || !item.nome) return null;

  const produto = produtos.find((p) => p.nome === item.nome);
  if (!produto) return null;

  const valor = Number(item.valor);
  const quantidade = Number(item.quantidade);
  const unidade = item.unidade || 'g';

  const qtdGramas = unidadeParaGramas(quantidade, unidade);
  const precoPorGrama =
    valor > 0 && qtdGramas > 0 ? valor / qtdGramas : null;

  const categorias = [];
  const composicao = {};

  if (produto.heterofermentativo && produto.heterofermentativo.concentracao > 0) {
    const conc = produto.heterofermentativo.concentracao;
    const dose = (Number(doseHeteroAlvo) * 1000000) / conc;
    const rston = precoPorGrama !== null ? dose * precoPorGrama : null;
    categorias.push({
      tipo: 'Heterofermentativo',
      concentracao: conc,
      dose,
      rston,
    });
    composicao.hetero = produto.heterofermentativo.composicao;
  }

  if (produto.homofermentativo && produto.homofermentativo.concentracao > 0) {
    const conc = produto.homofermentativo.concentracao;
    const dose = (Number(doseHomoAlvo) * 1000000) / conc;
    const rston = precoPorGrama !== null ? dose * precoPorGrama : null;
    categorias.push({
      tipo: 'Homofermentativo',
      concentracao: conc,
      dose,
      rston,
    });
    composicao.homo = produto.homofermentativo.composicao;
  }

  return {
    nome: produto.nome,
    precoPorGrama,
    categorias,
    composicao,
  };
}

module.exports = (req, res) => {
  // CORS básico (permite o próprio site chamar a função sem bloqueio)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ erro: 'Método não permitido' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { doseHomoAlvo, doseHeteroAlvo, itens } = body || {};

    const listaItens = Array.isArray(itens) ? itens.slice(0, 3) : [];
    const resultados = listaItens.map((item) =>
      calcularItem(item, doseHomoAlvo || 0, doseHeteroAlvo || 0)
    );

    res.status(200).json({ resultados });
  } catch (err) {
    res.status(400).json({ erro: 'Requisição inválida' });
  }
};
