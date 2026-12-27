/* 단일 파일로 합치기: node tools/build.js */
const fs=require('fs'),p=require('path').resolve(__dirname,'..')+'/',rd=f=>fs.readFileSync(p+f,'utf8');
let h=rd('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+rd('style.css')+'</style>').replace(/<script src="(.+?)"><\/script>/g,(_,f)=>'<script>\n'+rd(f)+'</script>');
fs.writeFileSync(p+'남들만큼.html',h);console.log('남들만큼.html',Math.round(h.length/1024)+'KB');
