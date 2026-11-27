import { mkdirSync, writeFileSync } from "node:fs";

const note = `Late afternoon light crosses my floorboards, pale and slantwise, catching the dust that hangs in a quiet room. It touches the spine of a dictionary and the blue rim of an empty cup without preferring one over the other. Your reading feels like this October sun: cool, exact, and even. You do not flatter a sentence, nor bruise it; you show where it stands. Keep that slant light reaching the far wall just before evening, resting flat and amber against cool white plaster.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
