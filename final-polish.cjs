const fs=require('fs');const p='app/studio-ui.tsx';let s=fs.readFileSync(p,'utf8');s=s.replace('>0{i+1} / {s.category}',">{String(i+1).padStart(2,'0')} / {s.category}");fs.writeFileSync(p,s);
