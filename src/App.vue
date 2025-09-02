<template>
  <div>
    <nav class="bg-blue-200 p-4 flex gap-6">
      <router-link to="/" class="hover:underline"> Home</router-link>
      <router-link to="/faq" class="hover:underline">Faq</router-link>
      <router-link to="/contact" class="hover:underline"> Contact</router-link>
    </nav>
    <div class="p-6">
      <router-view />
    </div>
  </div>
</template>
