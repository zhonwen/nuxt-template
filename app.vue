

<template>
  <div>
    <NConfigProvider>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </NConfigProvider>
  </div>
</template>
<script setup>
import {
  NConfigProvider
} from "naive-ui"
</script>