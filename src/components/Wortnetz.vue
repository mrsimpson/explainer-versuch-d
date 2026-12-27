<script setup lang="ts">
// Wortnetz (K-14), gebaut nach AUFTRAG.md, ohne Vorlage aus einer anderen App. Kernwort in der Mitte, die Wörter
// darum. Die Logik steht in Wortnetz.ts.
import { computed, ref, useId } from "vue";
import { auswahl, generate, VERBINDUNGEN, type Antwort, type Aufgabe } from "./Wortnetz.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "verbinden" | "steckbrief";
  tasks: Aufgabe[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();
const task = computed(() => generate(props.seed, props));
const verbindungen = ref<string[]>([]);
const wahl = ref<string>();
const id = useId();
const oben = computed(() => task.value.ordnung.slice(0, Math.ceil(task.value.ordnung.length / 2)));
const unten = computed(() => task.value.ordnung.slice(oben.value.length));

function verbinde(i: number, wert: string): void {
  verbindungen.value[i] = wert;
  const fertig = task.value.netz.every((_, n) => verbindungen.value[n]);
  emit("answer", fertig ? { verbindungen: [...verbindungen.value] } : undefined);
}
function waehle(wert: string): void {
  wahl.value = wert;
  emit("answer", { wahl: wert });
}
const wert = (event: Event) => (event.target as HTMLSelectElement).value;
</script>

<template>
  <div class="wortnetz">
    <p v-if="modus === 'verbinden'">Benenne, wie jedes Wort mit dem Wort in der Mitte verbunden ist.</p>
    <p v-else>Lies den Steckbrief und beantworte die Frage darunter.</p>
    <div class="wortnetz-netz">
      <template v-for="(reihe, r) in [oben, unten]" :key="r">
        <ul class="wortnetz-reihe">
          <li v-for="i in reihe" :key="i">
            <strong>{{ task.netz[i]?.wort }}</strong>
            <template v-if="modus === 'verbinden'">
              <label :for="`${id}-${i}`" class="wortnetz-versteckt"
                >Verbindung von {{ task.netz[i]?.wort }} zu {{ task.kern }}</label
              >
              <select :id="`${id}-${i}`" :value="verbindungen[i] ?? ''" @change="verbinde(i, wert($event))">
                <option value="" disabled>Verbindung?</option>
                <option v-for="v in VERBINDUNGEN" :key="v" :value="v">{{ v }}</option>
              </select>
            </template>
            <span v-else class="wortnetz-art">{{ task.netz[i]?.verbindung[0] }}</span>
          </li>
        </ul>
        <p v-if="r === 0" class="wortnetz-kern">{{ task.kern }}</p>
      </template>
    </div>

    <template v-if="modus === 'steckbrief'">
      <ol v-if="task.zeit?.length" class="wortnetz-zeit" aria-label="Zeitleiste">
        <li v-for="station in task.zeit" :key="station.was">
          <span>{{ station.wann }}</span> {{ station.was }}
        </li>
      </ol>
      <fieldset class="wortnetz-wahl">
        <legend>
          {{ task.feld === "wertung" ? `Wie wertet „${task.kern}“?` : `Was ist die Ursache für „${task.kern}“?` }}
        </legend>
        <label v-for="w in auswahl(task.feld)" :key="w">
          <input type="radio" :name="id" :checked="wahl === w" @change="waehle(w)" />
          <span>{{ w }}</span>
        </label>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.wortnetz-netz {
  text-align: center;
}

.wortnetz-reihe {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wortnetz-reihe li {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1 1 10rem;
  max-width: 14rem;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  overflow-wrap: break-word;
  hyphens: auto;
}

.wortnetz-reihe select {
  min-height: 2.75rem;
  max-width: 100%;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
}

.wortnetz-art {
  color: var(--page-muted);
}

.wortnetz-kern {
  display: inline-block;
  margin: 1rem 0;
  padding: 0.5rem 1rem;
  border: 3px double var(--page-accent);
  border-radius: 2rem;
  font-weight: 700;
  font-size: 1.15em;
}

.wortnetz-zeit {
  margin: 1rem 0;
  padding: 0 0 0 1rem;
  border-left: 3px solid var(--page-accent);
  list-style: none;
}

.wortnetz-zeit span {
  font-weight: 600;
}

.wortnetz-wahl {
  border: 0;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.wortnetz-wahl label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  cursor: pointer;
}

.wortnetz-wahl label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}

.wortnetz-versteckt {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
