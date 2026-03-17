import { PortForVortragPflegen } from "../ports/incoming/PortForVortragPflegen.js";
import { PortForVortragLaden } from "../ports/outgoing/PortForVortragLaden.js";
import { PortForVortragSpeichern } from "../ports/outgoing/PortForVortragSpeichern.js";

export function createVortragsFolienErgaenzenUseCase(
  portForVortragSpeichern: PortForVortragSpeichern,
  portForVortragLaden: PortForVortragLaden,
): PortForVortragPflegen["fuegeFolienZuVortragHinzu"] {
  return (referent, vortragId, folien) => {
    const vortrag = portForVortragLaden.ladeVortrag(vortragId);
    if (vortrag.referent !== referent) {
      throw new Error("Nicht autorisierter Zugriff auf Vortrag");
    }

    // führe notwendige Geschäftsprozesse aus

    // füge Folien zu Vortrag hinzu
    portForVortragSpeichern.speichereFolien(vortragId, folien);
  };
}