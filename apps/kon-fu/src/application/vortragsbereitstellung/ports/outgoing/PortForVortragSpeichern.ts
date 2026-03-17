import { FolienDatei } from "../../entities/FolienDatei.js";
import { Vortrag } from "../../entities/Vortrag.js";

export interface PortForVortragSpeichern {
  speichereVortrag(vortrag: Vortrag): void;
  speichereFolien(vortragId: Vortrag["id"], folien: FolienDatei): void;
}