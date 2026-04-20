const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');

function validate() {
    console.log('🔍 Starting pre-deployment validation...');

    if (!fs.existsSync(indexFile)) {
        console.error('❌ Error: index.html not found!');
        process.exit(1);
    }

    const content = fs.readFileSync(indexFile, 'utf8');

    // 1. Check for basic HTML structure
    if (!content.includes('<!DOCTYPE html>') || !content.includes('<html') || !content.includes('</body>')) {
        console.error('❌ Error: index.html is missing basic HTML tags!');
        process.exit(1);
    }

    // 2. Check for balance (rough check for <div>)
    const openDivs = (content.match(/<div/g) || []).length;
    const closeDivs = (content.match(/<\/div>/g) || []).length;
    if (openDivs !== closeDivs) {
        console.warn(`⚠️ Warning: Potential mismatched <div> tags. Open: ${openDivs}, Close: ${closeDivs}`);
    }

    // 3. Check for obvious broken code artifacts (like conflict markers)
    if (content.includes('<<<<<<<') || content.includes('=======') || content.includes('>>>>>>>')) {
        console.error('❌ Error: Conflict markers found in index.html!');
        process.exit(1);
    }

    console.log('✅ Validation passed! Code is safe to commit/deploy.');
}

validate();
