import Alpine from 'alpinejs'

import { initWorker, validateData } from './worker-api.js'
import { parseFile } from './file-parser.js'
import { matchColumns } from './column-matcher.js'
import { loadSchema } from './schema-loader.js'
import fileUpload from './components/file-upload.js'
import partnerSelector from './components/partner-selector.js'
import columnMapper from './components/column-mapper.js'
import resultsDisplay from './components/results-display.js'
import schemaDiff from './components/schema-diff.js'

Alpine.store('app', {
  // Validation engine state (Pyodide loads in background)
  engineReady: false,
  engineStatus: 'Downloading validation engine…',
  engineError: null,

  // Workflow state
  currentStep: 1,
  fileData: null,
  parsedData: null,
  selectedPartner: null,
  columnMapping: null,
  confirmedMapping: null,
  results: null,
  viewMode: 'sku',
  validationError: null,

  // The readiness page opens on a worked sample (see runSample below)
  isSample: false,
  sampleLoading: false,

  setStep(n) {
    this.currentStep = n
  },

  reset() {
    this.currentStep = 1
    this.fileData = null
    this.parsedData = null
    this.selectedPartner = null
    this.columnMapping = null
    this.confirmedMapping = null
    this.results = null
    this.viewMode = 'sku'
    this.validationError = null
    this.isSample = false
    this.sampleLoading = false
  },
})

Alpine.data('fileUpload', fileUpload)
Alpine.data('partnerSelector', partnerSelector)
Alpine.data('columnMapper', columnMapper)
Alpine.data('resultsDisplay', resultsDisplay)
Alpine.data('schemaDiff', schemaDiff)

window.Alpine = Alpine

// Start Pyodide worker in background — UI is usable immediately
initWorker()

// Register service worker for asset caching
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {})
}

Alpine.start()

/**
 * Run the sample product list against one partner and show the report.
 *
 * Called once on arrival (the page opens on a worked sample) and again when a
 * visitor picks another partner from the sample report. The upload screen stays
 * usable while this loads: if the visitor starts their own file first, the
 * sample stands down. If anything fails, the page stays on the upload screen.
 */
async function runSample(partnerId) {
  const store = Alpine.store('app')
  const visitorStarted = () => !store.isSample && (store.currentStep !== 1 || store.fileData)
  if (visitorStarted()) return
  store.sampleLoading = true
  try {
    const response = await fetch('/sample/product_master.csv')
    if (!response.ok) throw new Error('sample not available')
    const buffer = await response.arrayBuffer()
    const parsed = parseFile(buffer, 'product_master.csv')
    const matched = matchColumns(parsed.headers, loadSchema(partnerId), partnerId, parsed.rows)
    const confirmed = {}
    for (const entry of matched.mapping) {
      if (entry.uploadedHeader) confirmed[entry.schemaField] = entry.uploadedHeader
    }

    // The engine downloads in the background; wait for it, or give up quietly.
    while (!store.engineReady && !store.engineError) {
      await new Promise((resolve) => setTimeout(resolve, 200))
    }
    if (store.engineError) throw new Error(store.engineError)

    const results = await validateData(parsed.rows, confirmed, partnerId)
    if (visitorStarted()) return

    store.fileData = { name: 'product_master.csv', size: buffer.byteLength, type: 'text/csv', buffer }
    store.parsedData = parsed
    store.selectedPartner = partnerId
    store.columnMapping = { ...matched, rowCount: parsed.rowCount, headers: parsed.headers }
    store.confirmedMapping = confirmed
    store.results = results
    store.viewMode = 'sku'
    store.isSample = true
    store.setStep(5)
  } catch {
    // Leave the visitor on the upload screen: the sample is a courtesy, not a gate.
  } finally {
    store.sampleLoading = false
  }
}

window.runSample = runSample

// Only the readiness page opens on the sample.
if (document.getElementById('readiness-page')) {
  runSample('walmart')
}
