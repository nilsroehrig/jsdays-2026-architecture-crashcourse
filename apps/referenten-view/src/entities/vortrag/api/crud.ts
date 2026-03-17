import { Vortrag } from "../model/Vortrag";

export async function getVortragById(id: string): Promise<Vortrag> {
  return Promise.resolve({ id, referentId: "123" });
}

export async function createVortrag(
  data: CreateVortragRequest,
): Promise<Vortrag> {
  return Promise.resolve({ id: "123", referentId: "123", ...data });
}

export async function updateVortrag(
  data: UpdateVortragRequest,
): Promise<Vortrag> {
  return Promise.resolve({ referentId: "123", ...data });
}

type CreateVortragRequest = Omit<Vortrag, "id" | "referentId">;
type UpdateVortragRequest = Partial<Vortrag> & Pick<Vortrag, "id">;
