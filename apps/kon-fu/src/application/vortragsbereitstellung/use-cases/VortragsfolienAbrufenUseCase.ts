import { PortForVortragLaden } from "../ports/outgoing/PortForVortragLaden.js";

export function createVortragsfolienAbrufenUseCase(
  portForVortragLaden: PortForVortragLaden,
): PortForVortragLaden["ladeVortragsfolien"] {
  return (vortragId) => {
    // Führe notwendige Geschäftsprozesse aus
    return portForVortragLaden.ladeVortragsfolien(vortragId);
  };
}