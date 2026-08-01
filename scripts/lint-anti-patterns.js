// lint-anti-patterns.js
// Checks for ui-ux-pro-max anti-patterns

const fs = require('fs')
const path = require('path')

const antiPatterns = [
  { pattern: /#000|#000000|#fff|#ffffff/, message: 'Pure black/white backgrounds forbidden', severity: 'critical' },
  { pattern: /font-family:\s*['"]?(Arial|Helvetica|Times|Georgia)['"]?/i, message: 'Default browser fonts forbidden', severity: 'high' },
  { pattern: /animation:[^;]*(?!prefers-reduced-motion)/, message: 'Animation without reduced-motion check', severity: 'high' },
  { pattern: /@keyframes[^{]*\{[^}]*transform:\s*translate/i, message: 'Transform animations need reduced-motion fallback', severity: 'medium' },
  { pattern: /three\.js|THREE\./i, message: 'Direct THREE.js usage - use React Three Fiber instead', severity: 'medium' },
  { pattern: /scroll-behavior:\s*smooth(?!.*prefers-reduced-motion)/i, message: 'Smooth scroll without reduced-motion', severity: 'medium' },
]

console.log('🔍 Linting anti-patterns...')

let violations = 0

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n')
  
  lines.forEach((line, index) => {
    antiPatterns.forEach(ap => {
      if (ap.pattern.test(line)) {
        console.warn(`⚠️  ${filePath}:${index + 1} [${ap.severity.toUpperCase()}] ${ap.message}`)
        console.warn(`     ${line.trim()}`)
        violations++
      })
    })
  })
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file)
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath)
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
      checkFile(fullPath)
    }
  })
}

walkDir(path.join(__dirname, '../src'))

if (violations > 0) {
  console.error(`\n❌ Found ${violations} anti-pattern violations`)
  process.exit(1)
} else {
  console.log('✅ No anti-patterns detected')
}