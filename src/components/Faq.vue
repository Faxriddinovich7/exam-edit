<template>
  <div class="max-w-3xl mx-auto p-6 space-y-4">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">FAQ</h1>

    <div
        v-for="(item, index) in faqs"
        :key="index"
        class="border border-gray-200 rounded-xl shadow-sm overflow-hidden"
    >
      <button
          @click="toggle(index)"
          class="w-full text-left px-6 py-4 bg-gray-50 hover:bg-gray-100 font-semibold text-lg text-gray-800"
      >
        {{ item.question }}
      </button>
      <transition name="slide-fade">
        <div
            v-if="openIndex === index"
            class="px-6 pb-4 pt-2 text-gray-600 bg-white"
        >
          {{ item.answer }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const faqs = [
  { question: "Savol 1: Bu sayt nima qiladi?", answer: "Bu sayt Vue.js router bilan ishlaydi." },
  { question: "Savol 2: Qanday texnologiyalar ishlatilgan?", answer: "Vue 3, Vue Router va Tailwind CSS ishlatilgan." },
  { question: "Savol 3: Qanday qilib ro‘yxatdan o‘taman?", answer: "Bosh sahifadagi ro‘yxatdan o‘tish tugmasini bosing." },
  { question: "Savol 4: Kontaktga qanday murojaat qilsam bo‘ladi?", answer: "Contact sahifasiga o‘ting va formani to‘ldiring." },
  { question: "Savol 5: Faq sahifasi qanday ishlaydi?", answer: "Savollarga bosganda pastidan javob chiqadi." },
  { question: "Savol 6: Bu loyiha nima uchun qilindi?", answer: "Vue.js o‘rganish uchun mock loyiha sifatida yaratildi." },
];

const openIndex = ref(null);

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? null : index;
};
</script>

