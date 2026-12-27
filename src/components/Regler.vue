<script setup lang="ts">
// Regler zwischen zwei Polen (K-13), gebaut nach AUFTRAG.md, ohne Vorlage aus einer anderen App. Die Logik steht in
// Regler.ts. Er ist nur die Eingabe der Aufgabe: „Prüfen“ und die Rückmeldung zeichnet der Explainer.
import { computed, ref, useId } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate, type Antwort, type Aufgabe } from "./Regler.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  mitte?: string;
  tasks: Aufgabe[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();
const task = computed(() => generate(props.seed, props));
const stufe = ref<number>();
const merkmale = ref<number[]>([]);
const wahl = ref<number>();
const reihe = ref<number[]>([]);
const name = useId();

function einordnen(): void {
  const fertig = stufe.value !== undefined && merkmale.value.length > 0;
  emit("answer", fertig ? { stufe: stufe.value, merkmale: [...merkmale.value] } : undefined);
}
function waehleStufe(s: number): void {
  stufe.value = s;
  einordnen();
}
function kreuze(i: number): void {
  merkmale.value = merkmale.value.includes(i) ? merkmale.value.filter((x) => x !== i) : [...merkmale.value, i];
  einordnen();
}
function waehleFassung(i: number): void {
  wahl.value = i;
  emit("answer", { wahl: i });
}
function setze(i: number): void {
  reihe.value = reihe.value.includes(i) ? reihe.value.filter((x) => x !== i) : [...reihe.value, i];
  emit("answer", reihe.value.length === task.value.ordnung.length ? { reihe: [...reihe.value] } : undefined);
}
</script>

<template>
  <div class="regler">
    <p class="regler-aeusserung">
      <template v-if="modus === 'einordnen'">„{{ task.aeusserung }}“</template>
      <template v-else>{{ task.aeusserung }}</template>
    </p>

    <template v-if="modus === 'einordnen'">
      <ReglerLeiste :links="links" :rechts="rechts" :mitte="mitte ?? ''" :wert="stufe ?? 0" @waehlen="waehleStufe" />
      <fieldset class="regler-wahl">
        <legend>Woran erkennst du das? Kreuze alles an, was passt.</legend>
        <label v-for="i in task.ordnung" :key="i">
          <input type="checkbox" :checked="merkmale.includes(i)" @change="kreuze(i)" />
          <span>{{ task.merkmale?.[i]?.text }}</span>
        </label>
      </fieldset>
    </template>

    <fieldset v-else-if="modus === 'fassung'" class="regler-wahl">
      <legend>Welche Fassung liegt auf Stufe {{ task.ziel }}? (1 = {{ links }}, 5 = {{ rechts }})</legend>
      <label v-for="i in task.ordnung" :key="i">
        <input type="radio" :name="name" :checked="wahl === i" @change="waehleFassung(i)" />
        <span>„{{ task.fassungen?.[i]?.text }}“</span>
      </label>
    </fieldset>

    <fieldset v-else class="regler-wahl">
      <legend>
        Tippe die Fassungen der Reihe nach an: zuerst die bei „{{ links }}“, zuletzt die bei „{{ rechts }}“.
      </legend>
      <button v-for="i in task.ordnung" :key="i" type="button" :aria-pressed="reihe.includes(i)" @click="setze(i)">
        <span class="regler-platz">{{ reihe.includes(i) ? reihe.indexOf(i) + 1 : "–" }}</span>
        „{{ task.fassungen?.[i]?.text }}“
      </button>
    </fieldset>
  </div>
</template>

<style scoped>
.regler-aeusserung {
  font-size: 1.15em;
  font-weight: 600;
}

.regler-wahl {
  border: 0;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.regler-wahl legend {
  margin-bottom: 0.5rem;
}

.regler-wahl label,
.regler-wahl button {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.regler-wahl button[aria-pressed="true"],
.regler-wahl label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}

.regler-platz {
  min-width: 1.5rem;
  font-weight: 700;
}
</style>
