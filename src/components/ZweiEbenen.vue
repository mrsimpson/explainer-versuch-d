<script setup lang="ts">
// Zwei Ebenen einer Äußerung: eigene Komponente dieses Explainers. Die Logik steht in ZweiEbenen.ts.
import { computed, ref, useId } from "vue";
import { generate, type Antwort, type Aufgabe } from "./ZweiEbenen.ts";

const props = defineProps<{ tasks: Aufgabe[]; seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();
const task = computed(() => generate(props.seed, props));
const sach = ref<number>();
const beziehung = ref<number>();
const id = useId();

function melde(): void {
  const fertig = sach.value !== undefined && beziehung.value !== undefined;
  emit("answer", fertig ? { sach: sach.value, beziehung: beziehung.value } : undefined);
}
function waehleSach(i: number): void {
  sach.value = i;
  melde();
}
function waehleBeziehung(i: number): void {
  beziehung.value = i;
  melde();
}
</script>

<template>
  <div class="ebenen">
    <p>{{ task.situation }}</p>
    <p class="ebenen-satz">„{{ task.aeusserung }}“</p>
    <div class="ebenen-felder">
      <fieldset>
        <legend>Sachebene: Worum geht es?</legend>
        <label v-for="i in task.sachOrdnung" :key="i">
          <input type="radio" :name="`${id}-s`" :checked="sach === i" @change="waehleSach(i)" />
          <span>{{ task.sach[i] }}</span>
        </label>
      </fieldset>
      <fieldset>
        <legend>Beziehungsebene: Wie stehen die beiden zueinander?</legend>
        <label v-for="i in task.beziehungOrdnung" :key="i">
          <input type="radio" :name="`${id}-b`" :checked="beziehung === i" @change="waehleBeziehung(i)" />
          <span>{{ task.beziehung[i] }}</span>
        </label>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.ebenen-satz {
  font-size: 1.15em;
  font-weight: 600;
}

.ebenen-felder {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
}

.ebenen fieldset {
  display: grid;
  gap: 0.5rem;
  align-content: start;
  min-width: 0;
  margin: 0;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}

.ebenen legend {
  font-weight: 700;
}

.ebenen label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
  cursor: pointer;
}

.ebenen label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}
</style>
