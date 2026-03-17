import { Vortrag } from "../entities/Vortrag.js";
import { PortForVortragPflegen } from "../ports/incoming/PortForVortragPflegen.js";
import { PortForVortragLaden } from "../ports/outgoing/PortForVortragLaden.js";
import { PortForVortragSpeichern } from "../ports/outgoing/PortForVortragSpeichern.js";

export function createVortragAktualisierenUseCase(
  portForVortragLaden: PortForVortragLaden,
  portForVortragSpeichern: PortForVortragSpeichern,
): PortForVortragPflegen["aktualisiereVortrag"] {
  return (referent, aktualisierungsAnfrage) => {
    // validiere nötige Daten
    // lade Vortrag
    const vortrag = portForVortragLaden.ladeVortrag(aktualisierungsAnfrage.id);
    // aktualisiere Vortrag
    const aktualisierterVortrag: Vortrag = {
      ...vortrag,
      ...aktualisierungsAnfrage,
    };
    // Führe notwendige Geschäftsprozesse aus
    // speichere Vortrag
    portForVortragSpeichern.speichereVortrag(aktualisierterVortrag);
  };
}