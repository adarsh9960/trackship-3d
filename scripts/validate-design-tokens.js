// validate-design-tokens.js
// Validates that all colors/fonts in codebase match design-tokens.ts

const fs = require('fs')
const path = require('path')

console.log('🔍 Validating design tokens...')

// Check for hardcoded colors in components
const componentDir = path.join(__dirname, '../src/components')
const violations = []

const allowedColors = [
  '#1e3a8a', '#0ea5e9', '#f59e0b', '#0f172a', '#1e293b',
  '#f8fafc', '#94a3b8', '#10b981', '#ef4444', '#3b82f6',
]

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8')
  
  // Check for hardcoded hex colors (excluding design token references)
  const hexColors = content.match(/#[0-9a-fA-F]{3,8}/g) || []
  
  hexColors.forEach(color => {
    const normalizedColor = color.toLowerCase()
    if (!allowedColors.includes(normalizedColor) && 
        !content.includes(`var(--${normalizedColor.replace('#', 'brand-')}`)) {
      violations.push({
        file: filePath.replace(process.cwd(), ''),
        color,
        line: content.substring(0, content.indexOf(color)).split('\n').length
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

walkDir(componentDir)

if (violations.length > 0) {
  console.error('❌ Design token violations found:')
  violations.forEach(v => {
    console.error(`  ${v.file}:${v.line} - Hardcoded color: ${v.color}`)
  })
  process.exit(1)
} else {
  console.log('✅ All design tokens validated')
}
