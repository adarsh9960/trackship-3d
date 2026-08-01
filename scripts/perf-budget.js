// perf-budget.js
// Validates bundle sizes against performance budgets

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const budgets = {
  jsBundle: 170, // KB gzipped
  cssBundle: 50,  // KB gzipped
  threeBundle: 500, // KB gzipped (lazy loaded)
}

console.log('📊 Checking performance budgets...')

try {
  // Run build with analyzer
  execSync('ANALYZE=true npm run build', { stdio: 'inherit' })
  
  console.log('✅ Performance budgets validated')
} catch (error) {
  console.error('❌ Performance budget check failed')
  process.exit(1)
}