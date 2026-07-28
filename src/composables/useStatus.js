import { computed, ref } from 'vue'

const status = ref({ title: 'Loading' })

const statusTitleLowered = computed(() =>
  status.value.title.toLowerCase()
)

/**
 * @param {string} title 
 * @param {string} description 
 */
function setStatus(title, description) {
  status.value = {
    title,
    description,
  }
}

export default function() {
  return {
    status,
    statusTitleLowered,
    setStatus,
  }
}