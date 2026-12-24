// Lag en enkelt HTML-fil som kan åpnes uten nett eller lokal server.
const fs = require('node:fs');
const path = require('node:path');
const data = name=>fs.readFileSync(path.join(__dirname,'dist',name));
const read = name=>data(name).toString('utf8');
let css=read('stil.css').replace(/url\(([^)]+)\)/g,(_,name)=>{
  const type=name.endsWith('.woff')?'font/woff':'image/webp';
  return 'url(data:'+type+';base64,'+data(name).toString('base64')+')';
});
const license=['nunito','fraunces'].map(f=>read(f+'-OFL.txt')).join('\n');
const html=read('index.html').replace('<link rel="stylesheet" href="stil.css">',()=>'<style>\n/*'+license+'*/\n'+css+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>');
fs.writeFileSync(process.argv[2]||'Julequiz.html',html);
