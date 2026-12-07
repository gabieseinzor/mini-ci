<template>
  <main>
    <h1>Calculateur de prix</h1>
    <label>
      Prix HT (€)
      <input v-model.number="ht" type="number" min="0" />
    </label>
    <label>
      Remise (%)
      <input v-model.number="remise" type="number" min="0" max="100" />
    </label>
    <p>Prix TTC : <strong>{{ ttc }} €</strong></p>
    <p>Après remise : <strong>{{ final }} €</strong></p>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { prixTTC, appliquerRemise } from './utils/prix.js'

const ht = ref(100)
const remise = ref(0)

const ttc = computed(() => prixTTC(ht.value))
const final = computed(() => appliquerRemise(ttc.value, remise.value))
</script>
