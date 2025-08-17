<!-- Component Breadcrumb -->
<template>
  <div class="overflow-x-auto whitespace-nowrap scrollbar-hidden">
    <div class="flex items-center space-x-1 sm:space-x-2 text-[11px] sm:text-[13px] text-white">
      <router-link to="/" class="flex items-center flex-shrink-0">
        <Icon name="famicons:home" class="h-3 w-3 sm:h-4 sm:w-4" />
      </router-link>

      <span class="flex-shrink-0 flex items-center pt-[2px]">&gt;</span>
      
      <!-- Menu: Tampilkan router-link jika pathMenu ada, jika tidak tampilkan span -->
      <router-link 
        v-if="pathMenu" 
        :to="pathMenu" 
        class="flex-shrink-0 flex items-center pt-[2px]"
      >
        <span>{{ menu }}</span>
      </router-link>
      
      <span 
        v-else 
        class="flex-shrink-0 flex items-center pt-[2px]"
      >
        {{ menu }}
      </span>

      <span v-if="subMenu" class="flex-shrink-0 flex items-center pt-[2px]">&gt;</span>
      <router-link v-if="subMenu" :to="pathSubMenu" class="flex-shrink-0 flex items-center pt-[2px]">
        <span>{{ subMenu }}</span>
      </router-link>

      <span v-if="subSubMenu" class="flex-shrink-0 flex items-center pt-[2px]">&gt;</span>
      <span v-if="subSubMenu" class="flex-shrink-0 flex items-center pt-[2px]">{{ subSubMenu }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  menu: String,
  pathMenu: {
    type: String,
    default: null
  },
  pathSubMenu: String,
  subMenu: String,
  pathSubSubMenu: String,
  subSubMenu: String
});
</script>

<style scoped>
/* Hide scrollbar but keep scroll functionality */
.scrollbar-thin {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;     /* Firefox */
}

.scrollbar-thin::-webkit-scrollbar {
  display: none;
}
</style>