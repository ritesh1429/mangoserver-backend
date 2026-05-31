#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const dIndex = args.indexOf('-d');

let prompt = "";
let outDir = "mangoserver-app"; // Default folder

if (dIndex !== -1) {
    prompt = args.slice(0, dIndex).join(" ");
    if (args[dIndex + 1]) {
        outDir = args[dIndex + 1];
    }
} else {
    prompt = args.join(" ");
}

prompt = prompt.replace(/^["']|["']$/g, '');

if (!prompt.trim()) {
    console.error("❌ Error: Please provide a prompt.");
    console.log("Example: mangoserver \"create a to-do list app\" -d my-todo");
    process.exit(1);
}

// 👇 AAPKA NAYA MANGO VERCEL URL
const API_URL = "https://mangoserver-backend.vercel.app/api";
async function generateCode() {
    console.log("🥭 Contacting MangoServer...");
    console.log(`📡 Prompt: "${prompt}"\n`);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Server Error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        
        if (!data.files || !Array.isArray(data.files)) {
            throw new Error("Invalid response format from server.");
        }

        console.log(`✅ Code received! Creating project in folder: "${outDir}"...\n`);

        fs.mkdirSync(outDir, { recursive: true });

        data.files.forEach(fileObj => {
            const fullPath = path.join(outDir, fileObj.filename);
            const dirName = path.dirname(fullPath);
            
            fs.mkdirSync(dirName, { recursive: true });
            fs.writeFileSync(fullPath, fileObj.code);
            console.log(`   📄 Created: ${fileObj.filename}`);
        });

        console.log(`\n🎉 Project "${outDir}" Ready!`);

    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
    }
}

generateCode();