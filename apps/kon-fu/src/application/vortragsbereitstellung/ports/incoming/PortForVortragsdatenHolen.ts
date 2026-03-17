import { FolienDatei } from "../../entities/FolienDatei.js";
import { Vortrag } from "../../entities/Vortrag.js";

export interface PortForVortragsdatenHolen {
  holeVortrag(vortragsId: Vortrag["id"]): Vortrag;
  holeVortragsfolien(vortragId: Vortrag["id"]): FolienDatei[];
}