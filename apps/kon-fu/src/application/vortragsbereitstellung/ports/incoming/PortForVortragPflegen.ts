import { FolienDatei } from "../../entities/FolienDatei.js";
import { Referent } from "../../entities/Referent.js"
import { Vortrag } from "../../entities/Vortrag.js"

export type VortragsErstellungsAnfrage = Omit<Vortrag, "id" | "referent">
export type VortragsAktualisierungsAnfrage = Partial<Vortrag> & Pick<Vortrag, "id">;

export interface PortForVortragPflegen {
  trageVortragEin(referent: Referent, erstellungsAnfrage: VortragsErstellungsAnfrage): void;
  aktualisiereVortrag(referent: Referent, aktualisierungsAnfrage: VortragsAktualisierungsAnfrage): void;
  fuegeFolienZuVortragHinzu(referent: Referent, vortragId: Vortrag["id"], folien: FolienDatei): void;
}