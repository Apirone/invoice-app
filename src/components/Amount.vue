<template>
  <span v-if="amount">
    <span v-if="amountTrimmedAndSplitted.integer">{{ amountTrimmedAndSplitted.integer }}.</span>
    <span v-if="amountTrimmedAndSplitted.decimal" style="font-size: 14px;">{{ amountTrimmedAndSplitted.decimal }}</span>
    <span v-if="amountTrimmedAndSplitted.currency" style="margin-left: 6px;">{{ amountTrimmedAndSplitted.currency }}</span>
  </span>
</template>

<script setup>
import { computed } from "vue"

import splitNumberParts from "@/utils/splitNumberParts"
import trimDecimalZeros from "@/utils/trimDecimalZeros"

const props = defineProps({
  amount: {
    default: 0
  },
})

const amountTrimmedAndSplitted = computed(() =>
  splitNumberParts(trimDecimalZeros(props.amount))
)
</script>
