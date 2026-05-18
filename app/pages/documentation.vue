<template>
  <div class="max-w-4xl mx-auto py-12 px-6">
    <div class="mb-12">
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent mb-4">
        Lead Automation Workflow Documentation
      </h1>
      <p class="text-slate-400 text-lg">
        Documentation for the Lead Scraper and CRM Automation (Lite Version) workflow.
      </p>
    </div>

    <div class="space-y-12 text-slate-300">
      <!-- 1. n8n Workflow Architecture -->
      <section class="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
        <h2 class="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
          <span class="bg-indigo-500/20 text-indigo-400 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
          n8n Workflow Architecture
        </h2>
        <p class="mb-6 text-slate-400">The application relies on an n8n workflow to process lead data and map it into the CRM system. The workflow executes in the following sequence:</p>
        
        <div class="font-mono text-sm text-slate-300 bg-slate-950/80 p-6 rounded-xl border border-slate-800 overflow-x-auto custom-scrollbar">
          <div class="flex items-center gap-4 w-max">
            <!-- Capture Lead Data -->
            <div class="px-4 py-2 bg-pink-500/10 border border-pink-500/20 text-pink-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Capture Lead Data</span>
              <span class="text-[10px] text-pink-500/70">Webhook POST</span>
            </div>
            <div class="text-slate-600">→</div>
            
            <!-- Validate & Clean Lead Data -->
            <div class="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Validate & Clean Lead Data</span>
              <span class="text-[10px] text-indigo-500/70">POST to OpenRouter AI</span>
            </div>
            <div class="text-slate-600">→</div>
            
            <!-- Categorize Lead -->
            <div class="px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Categorize Lead</span>
              <span class="text-[10px] text-amber-500/70">Code Execution</span>
            </div>
            <div class="text-slate-600">→</div>
            
            <!-- Map to CRM Schema -->
            <div class="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Map to CRM Schema</span>
              <span class="text-[10px] text-purple-500/70">Manual Mapping</span>
            </div>
            <div class="text-slate-600">→</div>
            
            <!-- Create New Lead Row -->
            <div class="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Create New Lead Row</span>
              <span class="text-[10px] text-emerald-500/70">Create Row in DB</span>
            </div>
            <div class="text-slate-600">→</div>
            
            <!-- Check Priority Level -->
            <div class="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg shrink-0 flex flex-col items-center gap-1">
              <span>Check Priority Level</span>
              <span class="text-[10px] text-cyan-500/70">If / Switch Logic</span>
            </div>
            <div class="text-slate-600 flex flex-col items-center gap-4 px-2">
              <div class="flex items-center gap-2 text-emerald-500 text-xs"><span>true</span> →</div>
              <div class="flex items-center gap-2 text-rose-500 text-xs"><span>false</span> →</div>
            </div>
            
            <!-- Send Lead Confirmation -->
            <div class="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg shrink-0 flex flex-col items-center gap-1 self-start">
              <span>Send Lead Confirmation</span>
              <span class="text-[10px] text-red-500/70">Gmail - Send Message</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Workflow Breakdown -->
      <section class="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
        <h2 class="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
          <span class="bg-indigo-500/20 text-indigo-400 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
          Workflow Breakdown
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 class="text-lg font-bold text-slate-200 mb-4 border-b border-slate-800 pb-2">Data Ingestion</h3>
            <ul class="space-y-4 text-sm text-slate-400">
              <li class="flex gap-3">
                <div class="mt-0.5 text-indigo-400">•</div>
                <div>
                  <strong class="text-slate-300 block mb-1">Webhook Capture</strong>
                  The system listens for incoming POST requests from the front-end form, collecting raw name, email, and message data.
                </div>
              </li>
              <li class="flex gap-3">
                <div class="mt-0.5 text-indigo-400">•</div>
                <div>
                  <strong class="text-slate-300 block mb-1">OpenRouter Validation</strong>
                  An HTTP request is sent to an LLM via OpenRouter to clean up formatting, fix typos, and structure the raw message content for CRM compatibility.
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-lg font-bold text-slate-200 mb-4 border-b border-slate-800 pb-2">CRM Mapping & Automation</h3>
            <ul class="space-y-4 text-sm text-slate-400">
              <li class="flex gap-3">
                <div class="mt-0.5 text-indigo-400">•</div>
                <div>
                  <strong class="text-slate-300 block mb-1">Categorization & Mapping</strong>
                  Custom code categorizes the lead based on intent, followed by mapping the structured data manually to match the exact CRM schema.
                </div>
              </li>
              <li class="flex gap-3">
                <div class="mt-0.5 text-indigo-400">•</div>
                <div>
                  <strong class="text-slate-300 block mb-1">Database Insertion</strong>
                  A new row is automatically created in the CRM database with the polished lead data.
                </div>
              </li>
              <li class="flex gap-3">
                <div class="mt-0.5 text-indigo-400">•</div>
                <div>
                  <strong class="text-slate-300 block mb-1">Conditional Emailing</strong>
                  The priority level of the lead is evaluated. If it passes priority checks, an automated confirmation email is dispatched via Gmail.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  requiresAuth: false,
  layout: 'guest'
})
</script>

<style scoped>
/* Webkit (Chrome, Safari, Edge) */
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
  background-color: transparent;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background-color: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 9999px;
}

.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background-color: rgba(99, 102, 241, 0.3);
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(99, 102, 241, 0.6);
}

/* Firefox */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  transition: scrollbar-color 0.3s ease;
}

.custom-scrollbar:hover {
  scrollbar-color: rgba(99, 102, 241, 0.3) transparent;
}
</style>
