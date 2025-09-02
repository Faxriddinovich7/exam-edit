<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <h1 class="text-2xl font-bold mb-4"> Home Page</h1>
    <img @click="homeBar" class="w-[40px] h-[40px] cursor-pointer " src="../assets/img/homeBar.png" alt="Home">
    <nav class="flex gap-4">
      <RouterLink to="/document" class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow">
        Document
      </RouterLink>
      <RouterLink to="/other" class="px-4 py-2 bg-green-600 text-white rounded-lg shadow">
        Other
      </RouterLink>
    </nav>
    <div class="mt-6">
      <router-view />
    </div>
  </div>
  <div v-if="hidden" class="w-[500px]bg-white h-[740px] mt-[-70px] absolute z-10">
    <div class="m-8">
      <div class="flex items-center gap-20">
        <p class="text-[35px] font-[700] mb-6">Sahand Ghavidel</p>
        <button @click="exitFuchtion" class="text-[25px] font-[700] text-red-500 mt-[-25px] cursor-pointer">x</button>
      </div>
      <div class="flex grid grid-cols-1 gap-4">
        <router-link to="./" class="font-[500] text-[28px] mt-6 cursor-pointer">Home</router-link>
        <router-link to="./faq" class="font-[500] text-[28px] mt-6 mb-6 cursor-pointer">Faq</router-link>
        <router-link to="./contact" class="font-[500] text-[28px] cursor-pointer">Contact</router-link>
      </div>
    </div>
  </div>
</template>
<script setup>
import {ref} from "vue";

let hidden = ref(false);
function homeBar () {
  hidden.value = true;
}
function exitFuchtion () {
  hidden.value = false;
}
</script>