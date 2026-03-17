import { Referent } from "../model/Referent";

export async function getReferentById(id: string): Promise<Referent> {
  return Promise.resolve({ id });
}