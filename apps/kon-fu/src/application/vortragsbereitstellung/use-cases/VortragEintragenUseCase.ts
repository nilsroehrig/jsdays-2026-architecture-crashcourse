import { Vortrag } from "../entities/Vortrag.js";
import { PortForVortragPflegen } from "../ports/incoming/PortForVortragPflegen.js";
import { PortForVortragSpeichern } from "../ports/outgoing/PortForVortragSpeichern.js";

export function createVortragEintragenUseCase(
  portForVortragSpeichern: PortForVortragSpeichern,
): PortForVortragPflegen["trageVortragEin"] {
  return (referent, erstellungsAnfrage) => {
    // validiere nötige Daten
    // erstelle Vortrag
    const vortrag: Vortrag = {
      id: "id",
      referent,
      ...erstellungsAnfrage,
    };

    // Führe notwendige Geschäftsprozesse aus

    // speichere Vortrag
    portForVortragSpeichern.speichereVortrag(vortrag);
  };
}
