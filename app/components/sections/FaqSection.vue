<script setup lang="ts">
const { faqItems } = useHomeViewModel()
const { generalWhatsAppUrl } = useSiteViewModel()

const accordionUi = {
  root: 'space-y-3.5',
  item: 'rounded-2xl border border-secondary-100 bg-white px-5 shadow-xs transition-colors last:border-b data-[state=open]:border-primary-200 data-[state=open]:shadow-md data-[state=open]:shadow-secondary-900/5 sm:px-6',
  trigger: 'py-5 text-left text-[15px] leading-snug font-bold text-secondary-950 hover:text-primary-700 sm:text-base',
  content: 'pb-0',
  body: 'pb-5 pr-5 text-sm/7 text-neutral-600',
  trailingIcon: 'size-8 shrink-0 rounded-full bg-primary-50 p-2 text-primary-700'
}
</script>

<template>
  <section id="faq" class="scroll-mt-24 bg-linear-to-b from-white to-primary-50/70 py-16 sm:py-20 lg:py-24">
    <UContainer>
      <div class="grid items-start gap-10 lg:grid-cols-[0.8fr_1.35fr] lg:gap-14">
        <div class="lg:sticky lg:top-28">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            eyebrow-icon="i-lucide-circle-question-mark"
            title="Pertanyaan yang sering diajukan"
            description="Belum menemukan jawaban yang Anda cari? Silakan hubungi kami langsung, kami siap membantu."
          />

          <div class="relative mt-8 overflow-hidden rounded-3xl bg-secondary-950 p-6 text-white shadow-xl shadow-secondary-950/15 sm:p-7">
            <div class="pointer-events-none absolute -right-10 -bottom-12 size-40 rounded-full bg-primary-500/30 blur-2xl" aria-hidden="true" />

            <span class="relative grid size-12 place-items-center rounded-2xl bg-white/10 text-primary-200 ring-1 ring-white/15">
              <UIcon name="i-lucide-message-square-text" class="size-6" />
            </span>
            <h3 class="relative mt-5 text-lg font-bold">
              Masih ada pertanyaan?
            </h3>
            <p class="relative mt-2 text-sm/6.5 text-primary-100/75">
              Tanyakan stok, harga terbaru, atau kebutuhan borongan Anda langsung ke admin toko melalui WhatsApp.
            </p>
            <UButton
              color="success"
              icon="i-simple-icons-whatsapp"
              label="Tanya via WhatsApp"
              :to="generalWhatsAppUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="relative mt-5 rounded-xl font-bold"
            />
          </div>
        </div>

        <div>
          <UAccordion
            :items="faqItems"
            type="single"
            collapsible
            trailing-icon="i-lucide-chevron-down"
            :ui="accordionUi"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
