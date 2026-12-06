import assert from "node:assert/strict";
import { CommandController } from "../assets/js/command-controller.js";

const sentCalls = [];
const mockSend = async (vehicleId, cmdId, origen) => {
  sentCalls.push({ vehicleId, cmdId, origen });
  return { ok: true, status: 201, data: { codigo: cmdId }, latencyMs: 42 };
};

async function runTests() {
  // 1. Arranca desarmado (Modo Local) y la propuesta NO ejecuta sola
  const ctrl = new CommandController({ sendMovementFn: mockSend });
  ctrl.setVehicle(1, [
    { id_comando: 101, codigo: 1, activo: true },
    { id_comando: 113, codigo: 13, activo: true },
  ]);
  assert.equal(ctrl.realMode, false);

  const r1 = ctrl.receiveProposal({ valido: true, codigo: 1, duracion_ms: 1500, transcripcion: "Dora avanza" }, 1000);
  assert.equal(r1.accepted, true);
  assert.equal(sentCalls.length, 0, "La propuesta no debe ejecutar sin confirmación.");

  // 2. Confirmación en Modo Local simula sin llamar a la API
  const c1 = await ctrl.confirmProposal(2000);
  assert.equal(c1.ok, true);
  assert.equal(c1.simulated, true);
  assert.equal(sentCalls.length, 0);
  ctrl._clearActiveTimer();

  // 3. Rechaza propuesta fuera de catálogo
  const rBad = ctrl.receiveProposal({ valido: true, codigo: 99, duracion_ms: 1000 }, 1000);
  assert.equal(rBad.accepted, false);

  // 4. Rechaza propuesta expirada (>30 s)
  ctrl.receiveProposal({ valido: true, codigo: 1, duracion_ms: 1500 }, 1000);
  const cExp = await ctrl.confirmProposal(35000);
  assert.equal(cExp.ok, false);

  // 5. En Modo Real envía id_comando mapeado con origen Voz_IA tras confirmar
  ctrl.setRealMode(true);
  ctrl.receiveProposal({ valido: true, codigo: 1, duracion_ms: 1500 }, 1000);
  const cReal = await ctrl.confirmProposal(2000);
  assert.equal(cReal.ok, true);
  assert.equal(cReal.simulated, false);
  assert.equal(sentCalls.length, 1);
  assert.deepEqual(sentCalls[0], { vehicleId: 1, cmdId: 101, origen: "Voz_IA" });
  ctrl._clearActiveTimer();

  // 6. STOP directo envía 13 sin requerir propuesta IA
  await ctrl.stopDirect("Prueba STOP");
  assert.equal(sentCalls.length, 2);
  assert.deepEqual(sentCalls[1], { vehicleId: 1, cmdId: 113, origen: "Voz_IA" });

  // 7. Disarm regresa a Modo Local y limpia propuesta pendiente
  ctrl.receiveProposal({ valido: true, codigo: 1, duracion_ms: 1500 }, 1000);
  ctrl.disarm("Desconexión simulada");
  assert.equal(ctrl.realMode, false);
  assert.equal(ctrl.pendingProposal, null);

  console.log("✅ Todas las pruebas unitarias de Práctica 5.3 (JS) pasaron correctamente.");
}

runTests().catch((err) => {
  console.error("❌ Falló una prueba:", err);
  process.exit(1);
});