let temperaturas = [];

// CREATE (gerar temperatura)
export function gerarTemperatura() {
  const temp = 30 + Math.random() * (48 - 30);   // gera temperaturas com no minimo 30 e entre 48 e 30 graus
  temperaturas.push(temp);
}

// READ (listar)
export function listar() {   //vai listar e retornar as temperaturas
  return temperaturas;
}

// DELETE (opcional)
export function limpar() {    //limpa as temperaturas antgas e põem as novas (+ temperaturas). cado nao limpe, vai ficar bauncado
  temperaturas = [];
}