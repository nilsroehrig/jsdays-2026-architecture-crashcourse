import { FolienDatei } from "../../entities/FolienDatei.js";
import { Vortrag } from "../../entities/Vortrag.js";

export interface PortForVortragLaden {
  ladeVortrag(vortragId: Vortrag["id"]): Vortrag;
  ladeVortragsfolien(vortragId: Vortrag["id"]): FolienDatei[];
}