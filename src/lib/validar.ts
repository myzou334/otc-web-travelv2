/** Cualquier mail (Gmail, Hotmail, del trabajo…), no solo Gmail. */
export function esMailValido(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** Deja solo los dígitos: "+54 9 11 5555-5555" → "5491155555555". */
export function soloDigitos(texto: string): string {
  return texto.replace(/\D/g, "");
}
