<template>
  <div class="flex h-screen relative">
    <!-- Overlay untuk mobile sidebar -->
    <div 
      v-if="isMobileMenuOpen" 
      class="fixed inset-0 bg-black bg-opacity-50 z-20"
      @click="toggleMobileMenu"
    ></div>
    
    <!-- Sidebar Component -->
    <div 
      :class="[
        'transition-all duration-300 z-30',
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
        'fixed md:relative md:translate-x-0'
      ]"
    >
      <Sidebar @close-mobile-menu="closeMobileMenu" :is-mobile="isMobile" :is-mobile-menu-open="isMobileMenuOpen" />
    </div>
    
    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col">
      <!-- Main Content with Header floating over it -->
      <div class="flex-1 overflow-auto bg-[#F7FAFC] relative">
        <!-- Header Component (absolute position) -->
        <div class="absolute top-0 left-0 right-0 z-10">
          <Header @toggle-mobile-menu="toggleMobileMenu" />
        </div>
        
        <NuxtPage />
      </div>
    </div>
    
    <!-- Portal untuk modal yang memerlukan z-index tinggi -->
    <Teleport to="body">
      <!-- Component ini akan di-render oleh Header ketika diperlukan -->
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isMobileMenuOpen = ref(false);
const isMobile = ref(false);

// Toggle mobile menu
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

// Close mobile menu
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

// Check if device is mobile
const checkIfMobile = () => {
  isMobile.value = window.innerWidth < 768;
  // Auto close sidebar on mobile when resizing to desktop
  if (!isMobile.value) {
    isMobileMenuOpen.value = false;
  }
};

// Set up event listeners on mount
onMounted(() => {
  checkIfMobile();
  window.addEventListener('resize', checkIfMobile);
});

// Clean up event listeners on unmount
onUnmounted(() => {
  window.removeEventListener('resize', checkIfMobile);
});
</script>

<style>
/* Ensure header and page panels blend well */
.page-header {
  padding-top: 60px; /* Matching header height */
}
</style>