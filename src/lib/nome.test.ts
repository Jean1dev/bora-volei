import { describe, expect, it } from "vitest";
import { limparNome, validarNome } from "./nome";

describe("validarNome", () => {
  it.each(["Jeanluca", "Zé", "Gu", "Ana Paula", "João-Pedro", "D'Ávila", "Jéssica", "  Maria   Clara "])(
    "aceita %s",
    (n) => expect(validarNome(n)).toBeNull(),
  );

  it.each(["", "   ", "S", "s.", "123", "João2", "aaaa", "Biiiia", "@@", "😀😀", "-Ana"])(
    "recusa %j",
    (n) => expect(validarNome(n)).not.toBeNull(),
  );

  it("limpa espaços", () => expect(limparNome("  Maria   Clara ")).toBe("Maria Clara"));
});
