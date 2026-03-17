import { PortForVortragLaden } from "../ports/outgoing/PortForVortragLaden.js";

export function createVortragsdatenAbrufenUseCase(
  portForVortragLaden: PortForVortragLaden,
): PortForVortragLaden["ladeVortrag"] {
  return (vortragId) => {
    // Führe notwendige Geschäftsprozesse aus
    return portForVortragLaden.ladeVortrag(vortragId);
  };
}
