<script setup lang="ts">
// Die Leiste zwischen zwei Polen mit fünf Stufen (K-13): nur die Eingabe, ohne Prüfung. Jede Stufe ist ein
// Auswahlknopf; die gewählte trägt außer der Farbe einen Haken.
import { useId } from "vue";
import { stufenName } from "./ReglerLeiste.ts";

defineProps<{
  links: string;
  rechts: string;
  /** Was in der Mitte liegt, etwa „regionale Umgangssprache“. */
  mitte: string;
  wert: number;
}>();
const emit = defineEmits<{ waehlen: [number] }>();
const name = useId();
</script>

<template>
  <fieldset class="regler-leiste">
    <legend>Wo liegt die Äußerung auf dem Regler?</legend>
    <div class="regler-pole" aria-hidden="true">
      <span>← {{ links }}</span>
      <span class="regler-pol-rechts">{{ rechts }} →</span>
    </div>
    <div class="regler-stufen">
      <label v-for="stufe in 5" :key="stufe" :class="{ 'regler-gewaehlt': wert === stufe }">
        <input
          type="radio"
          :name="name"
          :value="stufe"
          :checked="wert === stufe"
          :aria-label="stufenName(stufe, links, rechts, mitte)"
          @change="emit('waehlen', stufe)"
        />
        <span aria-hidden="true">{{ wert === stufe ? `✓ ${stufe}` : stufe }}</span>
      </label>
    </div>
    <p class="regler-mitte">
      1 heißt {{ links }}, 5 heißt {{ rechts }}<template v-if="mitte">, 3 heißt {{ mitte }}</template
      >. Die anderen Zahlen liegen dazwischen.
    </p>
  </fieldset>
</template>

<style scoped>
.regler-leiste {
  border: 0;
  padding: 0;
  margin: 0 0 1rem;
}

.regler-pole {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-weight: 600;
}

.regler-pol-rechts {
  text-align: right;
}

.regler-stufen {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.25rem;
  margin-top: 0.25rem;
}

.regler-stufen label {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  border: 1px solid var(--page-border);
  border-bottom-width: 4px;
  border-radius: 0.25rem;
  background: var(--page-surface);
  color: var(--page-text);
  cursor: pointer;
}

.regler-stufen input {
  position: absolute;
  opacity: 0;
  inset: 0;
  margin: 0;
  cursor: pointer;
}

.regler-stufen label.regler-gewaehlt {
  border-color: var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-weight: 700;
}

.regler-stufen label:focus-within {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.regler-mitte {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
  font-size: 0.9em;
}
</style>
