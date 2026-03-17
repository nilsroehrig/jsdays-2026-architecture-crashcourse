import { describe, expect, it, vi } from "vitest";
import { Referent } from "./application/vortragsbereitstellung/entities/Referent.js";
import { PortForVortragSpeichern } from "./application/vortragsbereitstellung/ports/outgoing/PortForVortragSpeichern.js";
import { createVortragEintragenUseCase } from "./application/vortragsbereitstellung/use-cases/VortragEintragenUseCase.js";

describe("use cases", () => {
  it("should create a new vortrag", () => {
    const portForVortragSpeichern: PortForVortragSpeichern = {
      speichereVortrag: vi.fn(),
      speichereFolien: vi.fn(),
    };

    const vortragEintragen = createVortragEintragenUseCase(
      portForVortragSpeichern,
    );

    const referent: Referent = {
      id: "123",
    };

    vortragEintragen(referent, {});

    expect(portForVortragSpeichern.speichereVortrag).toHaveBeenCalledWith({
      id: "id",
      referent,
      ...{},
    });
  });
});
