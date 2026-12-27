<script setup lang="ts">
// Der Regler „informieren – beeinflussen“ für generierte Äußerungen (Beeinflussung.ts).
import { computed, ref } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate, MITTEL, type Antwort } from "./Beeinflussung.ts";

const props = defineProps<{ seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [Antwort | undefined] }>();
const task = computed(() => generate(props.seed));
const stufe = ref<number>();
const mittel = ref<string[]>([]);
const felder = [...MITTEL.map((m) => ({ id: m.id as string, name: m.name })), { id: "keines", name: "keines davon" }];

function melde(): void {
  const fertig = stufe.value !== undefined && mittel.value.length > 0;
  emit("answer", fertig ? { stufe: stufe.value, mittel: [...mittel.value] } : undefined);
}
function waehle(s: number): void {
  stufe.value = s;
  melde();
}
function kreuze(id: string): void {
  if (mittel.value.includes(id)) mittel.value = mittel.value.filter((x) => x !== id);
  else mittel.value = id === "keines" ? [id] : [...mittel.value.filter((x) => x !== "keines"), id];
  melde();
}
</script>

<template>
  <div class="einfluss">
    <p class="einfluss-satz">„{{ task.satz }}“</p>
    <ReglerLeiste links="informieren" rechts="beeinflussen" :wert="stufe ?? 0" mitte="" @waehlen="waehle" />
    <fieldset class="einfluss-wahl">
      <legend>Welche Mittel stecken darin?</legend>
      <label v-for="feld in felder" :key="feld.id">
        <input type="checkbox" :checked="mittel.includes(feld.id)" @change="kreuze(feld.id)" />
        <span>{{ feld.name }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.einfluss-satz {
  font-size: 1.1em;
  font-weight: 600;
}

.einfluss-wahl {
  border: 0;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.einfluss-wahl label {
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

.einfluss-wahl label:has(input:checked) {
  border-color: var(--page-accent);
  border-width: 2px;
}
</style>
