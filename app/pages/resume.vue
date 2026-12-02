<script setup lang="ts">
import ResumeEducationToolkit from '~/components/resume/ResumeEducationToolkit.vue'
import ResumeExperience from '~/components/resume/ResumeExperience.vue'
import ResumeIntro from '~/components/resume/ResumeIntro.vue'
import ResumePrint from '~/components/resume/ResumePrint.vue'
import ResumeSkills from '~/components/resume/ResumeSkills.vue'
import SiteContactFooter from '~/components/site/SiteContactFooter/SiteContactFooter.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { education, experience, profile, skillGroups, toolkit } from '~/content/site'

const capabilities = ['Vue.js', 'Nuxt', 'TypeScript', 'Accessibility', 'Design systems']

usePageSeo('resume')
</script>

<template>
  <div class="resume-page">
    <div class="resume-web">
      <main id="resume-content" tabindex="-1">
        <ResumeIntro :profile="profile" :capabilities="capabilities" />
        <ResumeSkills :groups="skillGroups" :profile="profile" />
        <ResumeExperience :roles="experience" />
        <ResumeEducationToolkit :education="education" :toolkit="toolkit" />
      </main>
      <SiteContactFooter :profile="profile" section-number="07" />
    </div>
    <ResumePrint
      :education="education"
      :profile="profile"
      :roles="experience"
      :skill-groups="skillGroups"
      :toolkit="toolkit"
    />
  </div>
</template>

<style scoped>
.resume-page {
  margin-inline: auto;
  max-width: var(--content-max);
  min-height: 100svh;
}

@media print {
  .resume-page { max-width: none; }
  .resume-web { display: none !important; }
}
</style>
