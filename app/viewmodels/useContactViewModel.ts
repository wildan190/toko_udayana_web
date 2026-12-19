import { reactive } from 'vue'
import { buildContactMessage, buildWhatsAppUrl } from '#shared/utils/site'

interface ContactFormState {
  name: string
  phone: string
  message: string
}

interface ContactFormErrors {
  name: string
  phone: string
  message: string
}

/**
 * ViewModel formulir kontak cepat.
 * Data tidak dikirim ke server mana pun; pesan disusun lalu dibuka di WhatsApp.
 */
export function useContactViewModel() {
  const toast = useToast()

  const form = reactive<ContactFormState>({
    name: '',
    phone: '',
    message: ''
  })

  const errors = reactive<ContactFormErrors>({
    name: '',
    phone: '',
    message: ''
  })

  function clearErrors() {
    errors.name = ''
    errors.phone = ''
    errors.message = ''
  }

  function validate(): boolean {
    clearErrors()

    const name = form.name.trim()
    const phone = form.phone.trim()
    const message = form.message.trim()

    if (!name) {
      errors.name = 'Nama wajib diisi.'
    } else if (name.length > 60) {
      errors.name = 'Nama maksimal 60 karakter.'
    }

    if (phone && !/^[0-9+\-\s()]{8,20}$/.test(phone)) {
      errors.phone = 'Nomor WhatsApp tidak valid.'
    }

    if (!message) {
      errors.message = 'Pesan wajib diisi.'
    } else if (message.length < 5) {
      errors.message = 'Tuliskan kebutuhan Anda minimal 5 karakter.'
    } else if (message.length > 600) {
      errors.message = 'Pesan maksimal 600 karakter.'
    }

    return !errors.name && !errors.phone && !errors.message
  }

  function submit(): boolean {
    if (!validate()) {
      toast.add({
        title: 'Periksa kembali data Anda',
        description: 'Masih ada kolom yang perlu diperbaiki sebelum mengirim pesan.',
        color: 'error',
        icon: 'i-lucide-circle-alert'
      })
      return false
    }

    const url = buildWhatsAppUrl(buildContactMessage({
      name: form.name,
      phone: form.phone,
      message: form.message
    }))

    window.open(url, '_blank', 'noopener,noreferrer')

    toast.add({
      title: 'Membuka WhatsApp…',
      description: 'Lanjutkan chat untuk mengirim pesan Anda ke toko.',
      color: 'success',
      icon: 'i-simple-icons-whatsapp'
    })

    return true
  }

  function reset() {
    form.name = ''
    form.phone = ''
    form.message = ''
    clearErrors()
  }

  return {
    form,
    errors,
    submit,
    reset
  }
}
