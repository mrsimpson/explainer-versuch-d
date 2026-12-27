<script setup lang="ts">
// Umformen zwischen Verbal- und Nominalstil. Die Sätze baut Stil.ts, die Logik steht in StilUmformen.ts.
import { computed, ref, useId } from "vue";
import { generate, type Antwort } from "./StilUmformen.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "wahl" | "karten";
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Antwort | undefined]; reset: [] }>();
const task = computed(() => generate(props.seed, props));
const wahl = ref<number>();
const gelegt = ref<number[]>([]);
const name = useId();
const ziel = computed(() => (task.value.richtung === "nominal" ? "Nominalstil" : "Verbalstil"));

function waehle(i: number): void {
  wahl.value = i;
  emit("answer", { wahl: i });
}
function melde(): void {
  const fertig = gelegt.value.length === task.value.karten.length;
  emit("answer", fertig ? { karten: gelegt.value.map((i) => task.value.karten[i]!) } : undefined);
}
function lege(i: number): void {
  gelegt.value = [...gelegt.value, i];
  melde();
}
function nimm(i: number): void {
  gelegt.value = gelegt.value.filter((x) => x !== i);
  melde();
}
function leeren(): void {
  gelegt.value = [];
  emit("answer", undefined);
  emit("reset");
}
</script>

<template>
  <div class="stil">
    <p class="stil-satz">„{{ task.gegeben }}“</p>
    <fieldset v-if="modus === 'wahl'" class="stil-wahl">
      <legend>Welcher Satz sagt dasselbe im {{ ziel }}?</legend>
      <label v-for="(option, i) in task.optionen" :key="option">
        <input type="radio" :name="name" :checked="wahl === i" @change="waehle(i)" />
        <span>{{ option }}</span>
      </label>
    </fieldset>
    <template v-else>
      <p>
        Baue den Satz im <strong>{{ ziel }}</strong
        >. Tippe die Karten der Reihe nach an.
      </p>
      <ul class="stil-reihe" aria-label="Dein Satz" aria-live="polite">
        <li v-for="i in gelegt" :key="i">
          <button type="button" :aria-label="`${task.karten[i]} zurücklegen`" @click="nimm(i)">
            {{ task.karten[i] }}
          </button>
        </li>
      </ul>
      <ul class="stil-karten" aria-label="Wortkarten">
        <template v-for="(karte, i) in task.karten" :key="i">
          <li v-if="!gelegt.includes(i)">
            <button type="button" @click="lege(i)">{{ karte }}</button>
          </li>
        </template>
      </ul>
      <button type="button" class="stil-leeren" @click="leeren">Zurücksetzen</button>
    </template>
  </div>
</template>

<style scoped>
.stil-satz {
  font-size: 1.1em;
  font-weight: 600;
}

.stil-wahl {
  border: 0;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.stil-wahl label {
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

.stil-wahl label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}

.stil-reihe,
.stil-karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 0.75rem;
  padding: 0.5rem;
  list-style: none;
}

.stil-reihe {
  min-height: 3.75rem;
  border: 2px dashed var(--page-border);
  border-radius: 0.25rem;
}

.stil button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
</style>
