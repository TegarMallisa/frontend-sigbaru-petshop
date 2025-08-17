<!-- components/AddUser.vue -->
<template>
  <!-- Modal Overlay -->
  <div v-if="!showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
    <!-- Modal Container dengan max-height dan layout flex -->
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header - fixed at top -->
      <div class="px-6 pt-6 pb-4">
        <h3 class="text-lg text-[#000080] font-semibold">
          {{ isEditing ? 'Edit User' : 'Tambah User' }}
        </h3>
      </div>
      
      <!-- Scrollable content area dengan padding untuk scrollbar -->
      <div class="flex-grow overflow-y-auto px-6 scrollbar-container">
        <div class="space-y-4">
          <!-- ID User (non-editable) -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">ID User</label>
            <input
              v-model="form.user_id"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md bg-gray-100"
              disabled
            />
          </div>

          <!-- Nama -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Nama</label>
            <input
              v-model="form.nama"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.nama }"
              placeholder="Masukkan nama lengkap"
            />
            <p v-if="errors.nama" class="text-red-500 text-xs mt-1">{{ errors.nama }}</p>
          </div>

          <!-- Username -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Username</label>
            <input
              v-model="form.username"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.username }"
              placeholder="Masukkan username"
              @input="validateUsername"
            />
            <p v-if="errors.username" class="text-red-500 text-xs mt-1">{{ errors.username }}</p>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.email }"
              placeholder="Masukkan email"
              @input="validateEmail"
            />
            <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
          </div>

          <!-- No. Whatsapp -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">No. Whatsapp</label>
            <input
              v-model="form.no_whatsapp"
              type="text"
              class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.no_whatsapp }"
              placeholder="Masukkan nomor whatsapp"
              @input="validateWhatsapp"
            />
            <p v-if="errors.no_whatsapp" class="text-red-500 text-xs mt-1">{{ errors.no_whatsapp }}</p>
          </div>

          <!-- Password (Hanya tampil jika tidak mode edit) -->
          <div v-if="!isEditing" class="relative">
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Password</label>
            <div class="relative">
              <input
                :type="passwordFieldType"
                v-model="form.password"
                class="w-full p-2 border text-sm border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                :class="{ 'border-red-500': errors.password }"
                placeholder="Masukkan password"
                @input="validatePassword"
              />
              <button
                type="button"
                @click="togglePasswordVisibility"
                :aria-label="passwordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                class="absolute inset-y-0 right-0 flex items-center pr-3 focus:outline-none"
              >
                <Icon v-if="!passwordVisible" name="heroicons:eye" class="h-5 w-5 text-gray-600" />
                <Icon v-else name="heroicons:eye-slash" class="h-5 w-5 text-gray-600" />
              </button>
            </div>
            <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
          </div>

          <!-- Role Dropdown -->
          <div>
            <label class="block text-[13px] font-semibold text-gray-700 mb-1">Role</label>
            <div class="relative">
              <!-- Role Dropdown Header -->
              <div 
                class="flex items-center text-sm justify-between cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                :class="{ 
                  'ring-2 ring-blue-500 border-blue-500': isRoleOpen,
                  'border-red-500': errors.role 
                }"
                @click="toggleRoleDropdown"
              >
                <span class="truncate" :class="{ 'text-gray-400': !selectedRoleName }">
                  {{ selectedRoleName || 'Pilih Role' }}
                </span>
                <Icon 
                  name="heroicons:chevron-down-20-solid"
                  class="w-5 h-5 text-gray-400 transition-transform duration-200"
                  :class="{ 'transform rotate-180': isRoleOpen }"
                />
              </div>
              <p v-if="errors.role" class="text-red-500 text-xs mt-1">{{ errors.role }}</p>

              <!-- Role List Container -->
              <div
                v-show="isRoleOpen"
                class="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg"
              >
                <div
                  v-for="role in roleOptions"
                  :key="role.value"
                  class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-[13px]"
                  @mousedown="selectRole(role)"
                >
                  {{ role.label }}
                </div>
              </div>
            </div>
          </div>
          
          <!-- Spasi tambahan di bawah untuk memastikan konten terakhir bisa di-scroll dengan penuh -->
          <div class="h-4"></div>
        </div>
      </div>

      <!-- Action Buttons - fixed at bottom -->
      <div class="px-6 py-4 border-t border-gray-200">
        <div class="flex justify-end space-x-3">
          <button @click="handleCancel" class="px-4 py-1 bg-gray-500 h-9 text-white text-[14px] rounded-md hover:bg-gray-600">
            Batal
          </button>
          <button
            @click="handleSubmit"
            :disabled="isLoading"
            class="px-4 py-1 h-9 text-white text-[14px] rounded-md hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
            :class="isValid ? 'bg-blue-600' : 'bg-gray-400 cursor-not-allowed'"
          >
            <span v-if="!isLoading">{{ isEditing ? 'Perbarui' : 'Simpan' }}</span>
            <span v-else>Menyimpan...</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <SuccessModal 
    v-if="showSuccessModal" 
    :message="successMessage"
    @close="closeSuccessModal"
  />
</template>

<script setup>
import { reactive, ref, computed, watch, onMounted } from 'vue';
import { useUser } from '@/composables/useUser';
import SuccessModal from '@/components/SuccessModal.vue';

const { getNextUserId, createUser, updateUser } = useUser();

// Props untuk mode edit, jika ada data editData maka mode edit aktif
const props = defineProps({
  editData: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'saved']);

const isEditing = computed(() => props.editData !== null);
const isLoading = ref(false);
const showSuccessModal = ref(false);
const successMessage = ref('');

// Role dropdown
const isRoleOpen = ref(false);
const selectedRoleName = ref('');
const roleOptions = [
  { value: 'karyawan', label: 'Karyawan' },
  { value: 'owner', label: 'Owner' }
];

const form = reactive({
  user_id: '',
  nama: '',
  username: '',
  email: '',
  password: '',
  no_whatsapp: '',
  role: ''
});

const errors = reactive({
  nama: '',
  username: '',
  email: '',
  password: '',
  no_whatsapp: '',
  role: ''
});

const passwordVisible = ref(false);
const passwordFieldType = computed(() => (passwordVisible.value ? 'text' : 'password'));
const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value;
};

// Validation functions
const validateNama = () => {
  if (!form.nama) {
    errors.nama = 'Nama harus diisi';
    return false;
  }
  errors.nama = '';
  return true;
}

const validateUsername = () => {
  if (!form.username) {
    errors.username = 'Username harus diisi';
    return false;
  } else if (/\s/.test(form.username)) {
    errors.username = 'Username tidak boleh mengandung spasi';
    return false;
  }
  errors.username = '';
  return true;
};

const validateEmail = () => {
  if (!form.email) {
    errors.email = 'Email harus diisi';
    return false;
  } else if (!form.email.includes('@')) {
    errors.email = 'Email harus valid (mengandung @)';
    return false;
  }
  errors.email = '';
  return true;
};

const validatePassword = () => {
  if (!isEditing.value) {
    if (!form.password) {
      errors.password = 'Password harus diisi';
      return false;
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(form.password)) {
      errors.password = 'Password harus mengandung huruf dan angka';
      return false;
    }
    errors.password = '';
  }
  return true;
};

const validateWhatsapp = () => {
  if (form.no_whatsapp && !/^[0-9+]+$/.test(form.no_whatsapp)) {
    errors.no_whatsapp = 'Nomor WhatsApp hanya boleh berisi angka dan tanda +';
    return false;
  }
  errors.no_whatsapp = '';
  return true;
};

const validateRole = () => {
  if (!form.role) {
    errors.role = 'Role harus dipilih';
    return false;
  }
  errors.role = '';
  return true;
};

// Watch effects for validation
watch(() => form.nama, () => { if (errors.nama) validateNama(); });
watch(() => form.username, () => { if (errors.username) validateUsername(); });
watch(() => form.email, () => { if (errors.email) validateEmail(); });
watch(() => form.password, () => { if (errors.password && !isEditing.value) validatePassword(); });
watch(() => form.no_whatsapp, () => { if (errors.no_whatsapp) validateWhatsapp(); });
watch(() => form.role, () => { if (errors.role) validateRole(); });

// Role selection functions
const toggleRoleDropdown = () => {
  isRoleOpen.value = !isRoleOpen.value;
};

const selectRole = (role) => {
  form.role = role.value;
  selectedRoleName.value = role.label;
  isRoleOpen.value = false;
  validateRole();
};

// Computed property to check if the form is valid
const isValid = computed(() => {
  if (isEditing.value) {
    return (
      form.nama &&
      form.username && 
      form.email && 
      form.role &&
      !errors.nama && 
      !errors.username && 
      !errors.email && 
      !errors.no_whatsapp && 
      !errors.role
    );
  } else {
    return (
      form.nama &&
      form.username && 
      form.email && 
      form.password && 
      form.role &&
      !errors.nama && 
      !errors.username && 
      !errors.email && 
      !errors.password && 
      !errors.no_whatsapp && 
      !errors.role
    );
  }
});

// Submit handler
const handleSubmit = async () => {
  // Validate all fields
  const isNamaValid = validateNama();
  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isWhatsappValid = validateWhatsapp();
  const isRoleValid = validateRole();
  
  if (!isValid.value) {
    return;
  }
  
  isLoading.value = true;
  
  try {
    if (isEditing.value) {
      // Update user
      await updateUser(form.user_id, {
        nama: form.nama,
        username: form.username,
        email: form.email,
        no_whatsapp: form.no_whatsapp,
        role: form.role
      });
      showSuccess('Data user berhasil diperbarui');
    } else {
      // Create user
      await createUser({
        user_id: form.user_id,
        nama: form.nama,
        username: form.username,
        email: form.email,
        password: form.password,
        no_whatsapp: form.no_whatsapp,
        role: form.role
      });
      showSuccess('Akun user berhasil dibuat');
    }
    
    // Emit saved event sebelum menampilkan modal success
    emit('saved');
    
  } catch (error) {
    console.error("Error saving user:", error);
    alert("Gagal menyimpan data user. Silakan coba lagi.");
    isLoading.value = false;
  }
};

// Success modal functions
const showSuccess = (message) => {
  successMessage.value = message;
  showSuccessModal.value = true;
};

const closeSuccessModal = () => {
  showSuccessModal.value = false;
  emit('close');
};

// Cancel handler
const handleCancel = () => {
  emit('close');
};

// Initialization
onMounted(async () => {
  if (isEditing.value) {
    // Populate form for editing
    form.user_id = props.editData.user_id;
    form.nama = props.editData.nama || '';
    form.username = props.editData.username;
    form.email = props.editData.email;
    form.no_whatsapp = props.editData.no_whatsapp || '';
    
    // Set role value and display name
    if (props.editData.ROLE) {
      form.role = props.editData.ROLE.toLowerCase();
      const roleOption = roleOptions.find(r => r.value === form.role);
      if (roleOption) {
        selectedRoleName.value = roleOption.label;
      }
    }
  } else {
    // Get next user ID for new user
    try {
      const data = await getNextUserId();
      form.user_id = data.next_user_id;
    } catch (error) {
      console.error("Error fetching next user ID:", error);
    }
  }
});
</script>

<style scoped>
/* Modal content scrollbar styling */
.scrollbar-container {
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 #f1f1f1;
}

.scrollbar-container::-webkit-scrollbar {
  width: 6px;
}

.scrollbar-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
  margin: 4px 0;
}

.scrollbar-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.scrollbar-container::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}
</style>