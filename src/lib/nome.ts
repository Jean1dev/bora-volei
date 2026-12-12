/**
 * Valida o nome de quem entra na lista. Devolve a mensagem de erro, ou null se
 * estiver ok. Regras de propósito simples: o objetivo é barrar "S", "asdf",
 * "123" e "aaaa", sem barrar apelidos curtos como "Zé" ou "Gu".
 */
export function validarNome(bruto: string): string | null {
  const nome = bruto.trim().replace(/\s+/g, " ");
  if (!nome) return "Põe seu nome primeiro";

  const letras = nome.match(/\p{L}/gu) ?? [];
  if (letras.length < 2) return "Escreve seu nome, com pelo menos 2 letras";
  if (/\d/.test(nome)) return "O nome não pode ter números";
  if (!/^[\p{L}][\p{L}\p{M} .'’-]*$/u.test(nome)) return "Usa só letras no nome";
  if (/(.)\1{2,}/iu.test(nome)) return "Esse nome não parece certo, confere aí";
  if (nome.length > 40) return "O nome pode ter até 40 caracteres";
  return null;
}

/** Nome limpo para salvar: sem espaços sobrando. */
export const limparNome = (bruto: string) => bruto.trim().replace(/\s+/g, " ");
