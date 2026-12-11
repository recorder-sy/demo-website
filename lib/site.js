export const WORK = [
  {
    id: "cedar-house",
    title: "Cedar House",
    category: "Interiors",
    place: "Hudson Valley",
    year: "2025",
    summary: "A weekend house organized around one long table and a wall of north light.",
  },
  {
    id: "harbor-market",
    title: "Harbor Market",
    category: "Identity",
    place: "Portland",
    year: "2024",
    summary: "Signage, packaging, and a market stall system for a waterfront grocer.",
  },
  {
    id: "salt-garden",
    title: "Salt Garden",
    category: "Landscape",
    place: "Point Reyes",
    year: "2024",
    summary: "A coastal garden of grasses, stone paths, and rooms that change with the tide.",
  },
  {
    id: "line-press",
    title: "Line Press",
    category: "Identity",
    place: "Chicago",
    year: "2023",
    summary: "A quiet identity for an independent printer: paper, ink, and a single rule.",
  },
  {
    id: "atelier-nine",
    title: "Atelier Nine",
    category: "Interiors",
    place: "Brooklyn",
    year: "2023",
    summary: "A ceramics studio with kiln rooms, a shop window, and a shared courtyard.",
  },
  {
    id: "ridge-trail",
    title: "Ridge Trail",
    category: "Landscape",
    place: "Asheville",
    year: "2022",
    summary: "Wayfinding and rest stops along a public trail above the city.",
  },
];

export function filterWork(category) {
  if (!category) return WORK;
  const wanted = category.toLowerCase();
  return WORK.filter((item) => item.category.toLowerCase() === wanted);
}

export function validateContact(payload) {
  const name = String(payload?.name || "").trim();
  const email = String(payload?.email || "").trim();
  const message = String(payload?.message || "").trim();
  const errors = {};

  if (name.length < 2) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Use a real email address.";
  if (message.length < 12) errors.message = "Tell us a little more — at least a sentence.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    reply: `Thanks, ${name.split(" ")[0]}. We read every note and will write back to ${email}.`,
  };
}

export function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 16_384) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Send a JSON body."), { status: 400 }));
      }
    });

    req.on("error", reject);
  });
}
