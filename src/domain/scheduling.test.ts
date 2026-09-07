import { describe, expect, it } from "vitest";

import {
  type ScheduledSlot,
  countOverlapping,
  findAvailableSlots,
  findConflicts,
  formatDuration,
  formatTime,
  getAverageServiceMinutes,
  getOccupancyRate,
  getRoomsInUse,
  parseTime,
  rangesOverlap,
  validateBooking
} from "./scheduling";

function slot(overrides: Partial<ScheduledSlot> & Pick<ScheduledSlot, "id" | "time" | "endTime">): ScheduledSlot {
  return {
    barber: "Rafael Costa",
    room: "Cadeira 01",
    ...overrides
  };
}

describe("parseTime / formatTime", () => {
  it("converte HH:MM em minutos e volta", () => {
    expect(parseTime("00:00")).toBe(0);
    expect(parseTime("09:30")).toBe(570);
    expect(parseTime("23:59")).toBe(1439);
    expect(formatTime(570)).toBe("09:30");
    expect(formatTime(1439)).toBe("23:59");
  });

  it("rejeita horários fora do formato", () => {
    expect(() => parseTime("9:30")).toThrow(RangeError);
    expect(() => parseTime("24:00")).toThrow(RangeError);
    expect(() => parseTime("10:60")).toThrow(RangeError);
    expect(() => parseTime("")).toThrow(RangeError);
  });
});

describe("formatDuration", () => {
  it("formata minutos para leitura", () => {
    expect(formatDuration(25)).toBe("25 min");
    expect(formatDuration(60)).toBe("1h");
    expect(formatDuration(90)).toBe("1h30");
    expect(formatDuration(305)).toBe("5h05");
  });
});

describe("rangesOverlap", () => {
  it("trata o intervalo como semiaberto", () => {
    const a = { start: 540, end: 600 };

    expect(rangesOverlap(a, { start: 600, end: 640 })).toBe(false);
    expect(rangesOverlap(a, { start: 599, end: 640 })).toBe(true);
    expect(rangesOverlap(a, { start: 500, end: 540 })).toBe(false);
    expect(rangesOverlap(a, { start: 550, end: 560 })).toBe(true);
  });
});

describe("findConflicts", () => {
  const base = [
    slot({ id: "apt-1", time: "09:00", endTime: "09:50" }),
    slot({ id: "apt-2", time: "10:00", endTime: "10:40", barber: "Mateus Lima", room: "Cadeira 02" })
  ];

  it("não acusa conflito em agenda saudável", () => {
    expect(findConflicts(base)).toEqual([]);
  });

  it("acusa o mesmo barbeiro em dois lugares", () => {
    const conflicts = findConflicts([
      ...base,
      slot({ id: "apt-3", time: "09:30", endTime: "10:10", room: "Cadeira 03" })
    ]);

    expect(conflicts).toEqual([
      { resource: "barber", value: "Rafael Costa", appointments: ["apt-1", "apt-3"] }
    ]);
  });

  it("acusa cadeira dupla mesmo com barbeiros diferentes", () => {
    const conflicts = findConflicts([
      ...base,
      slot({ id: "apt-3", time: "10:20", endTime: "11:00", barber: "Caio Teixeira", room: "Cadeira 02" })
    ]);

    expect(conflicts).toEqual([
      { resource: "room", value: "Cadeira 02", appointments: ["apt-2", "apt-3"] }
    ]);
  });

  it("reporta os dois recursos quando barbeiro e cadeira colidem", () => {
    const conflicts = findConflicts([
      slot({ id: "apt-1", time: "09:00", endTime: "09:50" }),
      slot({ id: "apt-2", time: "09:40", endTime: "10:20" })
    ]);

    expect(conflicts.map((conflict) => conflict.resource)).toEqual(["barber", "room"]);
  });

  it("encosta sem sobrepor não é conflito", () => {
    const conflicts = findConflicts([
      slot({ id: "apt-1", time: "09:00", endTime: "09:50" }),
      slot({ id: "apt-2", time: "09:50", endTime: "10:30" })
    ]);

    expect(conflicts).toEqual([]);
  });
});

describe("countOverlapping", () => {
  it("conta quantos atendimentos ocupam a janela", () => {
    const ranges = [
      { start: 540, end: 600 },
      { start: 560, end: 620 },
      { start: 700, end: 740 }
    ];

    expect(countOverlapping(ranges, { start: 570, end: 590 })).toBe(2);
    expect(countOverlapping(ranges, { start: 620, end: 700 })).toBe(0);
  });
});

describe("findAvailableSlots", () => {
  const slots = [
    slot({ id: "apt-1", time: "09:00", endTime: "09:50" }),
    slot({ id: "apt-2", time: "11:00", endTime: "11:40" })
  ];

  it("respeita a agenda do barbeiro", () => {
    const available = findAvailableSlots({
      slots,
      barber: "Rafael Costa",
      durationMinutes: 30,
      businessHours: { opensAt: "09:00", closesAt: "12:00" },
      stepMinutes: 10
    });

    expect(available).toEqual(["09:50", "10:00", "10:10", "10:20", "10:30"]);
  });

  it("não sugere janela que estoura o fechamento", () => {
    const available = findAvailableSlots({
      slots: [],
      barber: "Rafael Costa",
      durationMinutes: 60,
      businessHours: { opensAt: "09:00", closesAt: "10:30" },
      stepMinutes: 15
    });

    expect(available).toEqual(["09:00", "09:15", "09:30"]);
  });

  it("aplica intervalo de limpeza entre atendimentos", () => {
    const available = findAvailableSlots({
      slots: [slot({ id: "apt-1", time: "10:00", endTime: "10:30" })],
      barber: "Rafael Costa",
      durationMinutes: 30,
      bufferMinutes: 10,
      businessHours: { opensAt: "09:30", closesAt: "11:30" },
      stepMinutes: 10
    });

    expect(available).toEqual(["10:40", "10:50", "11:00"]);
  });

  it("usa a capacidade de cadeiras quando não há filtro de recurso", () => {
    const paralelos = [
      slot({ id: "apt-1", time: "09:00", endTime: "10:00", room: "Cadeira 01" }),
      slot({ id: "apt-2", time: "09:00", endTime: "10:00", barber: "Mateus Lima", room: "Cadeira 02" })
    ];

    const comDuasCadeiras = findAvailableSlots({
      slots: paralelos,
      durationMinutes: 30,
      capacity: 2,
      businessHours: { opensAt: "09:00", closesAt: "10:30" },
      stepMinutes: 30
    });

    const comTresCadeiras = findAvailableSlots({
      slots: paralelos,
      durationMinutes: 30,
      capacity: 3,
      businessHours: { opensAt: "09:00", closesAt: "10:30" },
      stepMinutes: 30
    });

    expect(comDuasCadeiras).toEqual(["10:00"]);
    expect(comTresCadeiras).toEqual(["09:00", "09:30", "10:00"]);
  });

  it("descarta janelas anteriores ao horário informado", () => {
    const available = findAvailableSlots({
      slots: [],
      barber: "Rafael Costa",
      durationMinutes: 30,
      businessHours: { opensAt: "09:00", closesAt: "11:00" },
      stepMinutes: 30,
      after: "10:00"
    });

    expect(available).toEqual(["10:00", "10:30"]);
  });

  it("limita a quantidade de sugestões", () => {
    const available = findAvailableSlots({
      slots: [],
      barber: "Rafael Costa",
      durationMinutes: 30,
      businessHours: { opensAt: "09:00", closesAt: "20:00" },
      limit: 3
    });

    expect(available).toHaveLength(3);
  });

  it("rejeita duração inválida", () => {
    expect(() => findAvailableSlots({ slots: [], durationMinutes: 0 })).toThrow(RangeError);
    expect(() => findAvailableSlots({ slots: [], durationMinutes: 12.5 })).toThrow(RangeError);
  });
});

describe("validateBooking", () => {
  const slots = [
    slot({ id: "apt-1", time: "09:00", endTime: "09:50" }),
    slot({ id: "apt-2", time: "10:00", endTime: "10:40", barber: "Mateus Lima", room: "Cadeira 02" })
  ];

  it("aprova encaixe livre e devolve o fim calculado", () => {
    const result = validateBooking(
      { time: "10:00", durationMinutes: 40, barber: "Rafael Costa", room: "Cadeira 01" },
      slots
    );

    expect(result).toEqual({ ok: true, range: { start: 600, end: 640 }, endTime: "10:40" });
  });

  it("bloqueia barbeiro ocupado", () => {
    const result = validateBooking(
      { time: "09:30", durationMinutes: 30, barber: "Rafael Costa", room: "Cadeira 04" },
      slots
    );

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.issues[0]).toMatchObject({
      code: "barber-busy",
      conflictsWith: "apt-1"
    });
  });

  it("bloqueia cadeira ocupada mesmo com outro barbeiro", () => {
    const result = validateBooking(
      { time: "10:20", durationMinutes: 30, barber: "Caio Teixeira", room: "Cadeira 02" },
      slots
    );

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.issues.map((issue) => issue.code)).toEqual(["room-busy"]);
  });

  it("bloqueia encaixe fora do expediente", () => {
    const result = validateBooking(
      { time: "19:40", durationMinutes: 40, barber: "Caio Teixeira", room: "Cadeira 04" },
      slots,
      { opensAt: "09:00", closesAt: "20:00" }
    );

    expect(result.ok === false && result.issues[0].code).toBe("outside-business-hours");
  });

  it("aceita encaixe colado no fim de outro atendimento", () => {
    const result = validateBooking(
      { time: "09:50", durationMinutes: 10, barber: "Rafael Costa", room: "Cadeira 01" },
      slots
    );

    expect(result.ok).toBe(true);
  });

  it("reporta entrada inválida sem quebrar", () => {
    const result = validateBooking(
      { time: "25:00", durationMinutes: -10, barber: "Rafael Costa", room: "Cadeira 01" },
      slots
    );

    expect(result.ok === false && result.issues.map((issue) => issue.code)).toEqual([
      "invalid-time",
      "invalid-duration"
    ]);
  });
});

describe("métricas derivadas", () => {
  const slots = [
    slot({ id: "apt-1", time: "09:00", endTime: "10:00" }),
    slot({ id: "apt-2", time: "10:00", endTime: "10:30", barber: "Mateus Lima", room: "Cadeira 02" })
  ];

  it("calcula ocupação sobre a capacidade real", () => {
    const rate = getOccupancyRate(slots, {
      businessHours: { opensAt: "09:00", closesAt: "11:00" },
      capacity: 2
    });

    expect(rate).toBeCloseTo(90 / 240);
  });

  it("devolve zero sem atendimentos", () => {
    expect(getOccupancyRate([])).toBe(0);
    expect(getAverageServiceMinutes([])).toBe(0);
    expect(getRoomsInUse([])).toBe(0);
  });

  it("calcula duração média e cadeiras em uso", () => {
    expect(getAverageServiceMinutes(slots)).toBe(45);
    expect(getRoomsInUse(slots)).toBe(2);
  });
});
