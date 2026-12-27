<script setup lang="ts">
// Der Regler „Verbalstil – Nominalstil“ für generierte Sätze (StilRegler.ts).
import { computed, ref } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate, MERKMALE, type Antwort } from "./StilRegler.ts";

const props = defineProps<{ seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();
const task = computed(() => generate(props.seed));
const stufe = ref<number>();
const merkmale = ref<number[]>([]);

function melde(): void {
  const fertig = stufe.value !== undefined && merkmale.value.length > 0;
  emit("answer", fertig ? { stufe: stufe.value, merkmale: [...merkmale.value] } : undefined);
}
function waehle(s: number): void {
  stufe.value = s;
  melde();
}
function kreuze(i: number): void {
  merkmale.value = merkmale.value.includes(i) ? merkmale.value.filter((x) => x !== i) : [...merkmale.value, i];
  melde();
}
</script>

<template>
  <div class="stil-regler">
    <p class="stil-regler-satz">„{{ task.satz }}“</p>
    <ReglerLeiste links="Verbalstil" rechts="Nominalstil" mitte="gemischt" :wert="stufe ?? 0" @waehlen="waehle" />
    <fieldset class="stil-regler-wahl">
      <legend>Woran erkennst du das? Kreuze alles an, was passt.</legend>
      <label v-for="(text, i) in MERKMALE" :key="text">
        <input type="checkbox" :checked="merkmale.includes(i)" @change="kreuze(i)" />
        <span>{{ text }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.stil-regler-satz {
  font-size: 1.1em;
  font-weight: 600;
}

.stil-regler-wahl {
  border: 0;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.stil-regler-wahl label {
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

.stil-regler-wahl label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}
</style>
