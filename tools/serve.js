/* 개발용 서버: node tools/serve.js */
const http=require('http'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u==='/'?'index.html':u);
 if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':({'.html':'text/html','.js':'text/javascript','.css':'text/css'}[path.extname(f)]||'text/plain')+';charset=utf-8','cache-control':'no-store'});r.end(fs.readFileSync(f))}).listen(8437,'127.0.0.1');
