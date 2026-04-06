#!/usr/bin/env node

/**
 * Smith PCF Component - Setup Script
 * 
 * This script helps set up the Smith component for development or deployment.
 * 
 * Usage:
 *   node setup.js <command>
 * 
 * Commands:
 *   install      Install dependencies
 *   build        Build for production
 *   dev          Start development mode
 *   clean        Clean build artifacts
 *   info         Show project information
 *   help         Show this help message
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectRoot = __dirname;
const packageJsonPath = path.join(projectRoot, 'package.json');
const distPath = path.join(projectRoot, 'dist');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  red: '\x1b[31m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function run(command, description) {
  log(`\n▶ ${description}...`, 'blue');
  try {
    execSync(command, { stdio: 'inherit', cwd: projectRoot });
    log(`✓ ${description}`, 'green');
    return true;
  } catch (error) {
    log(`✗ ${description} failed`, 'red');
    return false;
  }
}

function install() {
  log('\n=== Installing Dependencies ===', 'bright');
  const success = run('npm install', 'Installing npm packages');
  if (success) {
    log('\n✓ Installation complete!', 'green');
    log('Next steps:', 'blue');
    log('  1. Run: npm run build', 'reset');
    log('  2. See docs/README.md for next steps', 'reset');
  }
  return success;
}

function build() {
  log('\n=== Building Component ===', 'bright');
  
  if (!fs.existsSync(path.join(projectRoot, 'node_modules'))) {
    log('⚠ Dependencies not installed. Installing...', 'yellow');
    install();
  }
  
  const success = run('npm run build', 'Building with webpack');
  if (success) {
    const bundleSize = getFileSizeInKB(path.join(distPath, 'smith.bundle.js'));
    log(`\n✓ Build complete!`, 'green');
    log(`Bundle size: ${bundleSize} KB`, 'blue');
    log('Output: dist/smith.bundle.js', 'blue');
  }
  return success;
}

function dev() {
  log('\n=== Starting Development Mode ===', 'bright');
  
  if (!fs.existsSync(path.join(projectRoot, 'node_modules'))) {
    log('⚠ Dependencies not installed. Installing...', 'yellow');
    install();
  }
  
  log('Watching for changes...', 'yellow');
  log('Press Ctrl+C to stop', 'reset');
  
  try {
    execSync('npm run dev', { stdio: 'inherit', cwd: projectRoot });
  } catch (error) {
    // User interrupted
  }
}

function clean() {
  log('\n=== Cleaning Build Artifacts ===', 'bright');
  
  if (fs.existsSync(distPath)) {
    fs.rmSync(distPath, { recursive: true });
    log('✓ Cleaned dist/');
  }
  
  // Clean any cache files
  const paths = [
    '.webpack_cache',
    '.parcel_cache',
    '.cache'
  ];
  
  paths.forEach(p => {
    const fullPath = path.join(projectRoot, p);
    if (fs.existsSync(fullPath)) {
      fs.rmSync(fullPath, { recursive: true });
      log(`✓ Cleaned ${p}/`);
    }
  });
  
  log('\n✓ Cleanup complete!', 'green');
}

function info() {
  log('\n=== Project Information ===\n', 'bright');
  
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  
  log(`Name: ${packageJson.name}`, 'blue');
  log(`Version: ${packageJson.version}`, 'blue');
  log(`Description: ${packageJson.description}`, 'blue');
  
  log('\nDependencies:', 'bright');
  Object.keys(packageJson.dependencies).forEach(dep => {
    log(`  • ${dep} ${packageJson.dependencies[dep]}`, 'reset');
  });
  
  log('\nDev Dependencies:', 'bright');
  Object.keys(packageJson.devDependencies).forEach(dep => {
    const version = packageJson.devDependencies[dep];
    if (!dep.startsWith('@types/')) {
      log(`  • ${dep} ${version}`, 'reset');
    }
  });
  
  log('\nScripts:', 'bright');
  Object.keys(packageJson.scripts).forEach(script => {
    log(`  • ${script}: ${packageJson.scripts[script]}`, 'reset');
  });
  
  log('\nDirectory Structure:', 'bright');
  log('  • src/ - Source TypeScript/React code', 'reset');
  log('  • dist/ - Compiled bundle', 'reset');
  log('  • docs/ - Documentation', 'reset');
  
  if (fs.existsSync(distPath)) {
    const bundleSize = getFileSizeInKB(path.join(distPath, 'smith.bundle.js'));
    log('\nBuild Status:', 'bright');
    log(`  ✓ Bundle built (${bundleSize} KB)`, 'green');
  } else {
    log('\nBuild Status:', 'bright');
    log('  ✗ Bundle not built (run: npm run build)', 'yellow');
  }
  
  log('\nQuick Commands:', 'bright');
  log('  • Setup: node setup.js install', 'reset');
  log('  • Build: node setup.js build', 'reset');
  log('  • Dev: node setup.js dev', 'reset');
  log('  • Clean: node setup.js clean', 'reset');
  log('\n✓ For more info, see docs/README.md', 'green');
}

function getFileSizeInKB(filePath) {
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    return (stats.size / 1024).toFixed(2);
  }
  return 'unknown';
}

function showHelp() {
  log('\n=== Smith PCF Component - Setup Helper ===\n', 'bright');
  log('Usage: node setup.js <command>\n', 'reset');
  
  log('Commands:', 'bright');
  log('  install    Install project dependencies', 'reset');
  log('  build      Build component for production', 'reset');
  log('  dev        Start development mode (watch)', 'reset');
  log('  clean      Clean build artifacts', 'reset');
  log('  info       Show project information', 'reset');
  log('  help       Show this help message', 'reset');
  
  log('\nExamples:', 'bright');
  log('  node setup.js install', 'reset');
  log('  node setup.js build', 'reset');
  log('  node setup.js dev', 'reset');
  
  log('\nDocumentation:', 'bright');
  log('  • docs/README.md - Full documentation', 'reset');
  log('  • docs/DEPLOYMENT.md - Deployment guide', 'reset');
  log('  • docs/AZURE_OPENAI_SETUP.md - AI integration', 'reset');
}

// Main
const command = process.argv[2]?.toLowerCase() || 'help';

switch (command) {
  case 'install':
    install();
    break;
  case 'build':
    build();
    break;
  case 'dev':
    dev();
    break;
  case 'clean':
    clean();
    break;
  case 'info':
    info();
    break;
  case 'help':
  case '-h':
  case '--help':
    showHelp();
    break;
  default:
    log(`Unknown command: ${command}`, 'red');
    log('Use "node setup.js help" for available commands', 'yellow');
    process.exit(1);
}
