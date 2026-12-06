import { test } from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
test('malformed request targets do not stop the server', async () => {
  const listener=net.createServer(); listener.listen(0,'127.0.0.1'); await once(listener,'listening');
  const port=listener.address().port; await new Promise(r=>listener.close(r));
  const child=spawn(process.execPath,['server.js'],{cwd:new URL('.',import.meta.url),env:{...process.env,PORT:String(port),HOST:'127.0.0.1'},stdio:['ignore','pipe','pipe']});
  try {
    await Promise.race([once(child.stdout,'data'),once(child,'exit').then(()=>{throw Error('server exited');})]);
    const raw=await new Promise((resolve,reject)=>{
      const socket=net.connect(port,'127.0.0.1'); let data='';
      socket.setTimeout(3000,()=>socket.destroy(Error('timeout')));
      socket.on('connect',()=>socket.write('GET http://[ HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n'));
      socket.on('data',b=>data+=b); socket.on('end',()=>resolve(data)); socket.on('error',reject);
    });
    assert.match(raw,/HTTP\/1.1 400/);
    assert.equal((await fetch(`http://127.0.0.1:${port}/`)).status,200);
    assert.equal((await fetch(`http://127.0.0.1:${port}/constructor`)).status,404);
    assert.equal(child.exitCode,null);
  } finally { child.kill('SIGTERM'); await once(child,'exit'); }
});
