const assert = require("node:assert/strict");
const net = require("node:net");
const { spawn } = require("node:child_process");

// Isolated SMTP sink: loopback only; never forwards mail or stores request content.
async function makeSmtpSink() {
  const messages = [];
  const sockets = new Set();
  const server = net.createServer((socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => {});
    let pending = "", inData = false, attachment = false;
    socket.write("220 qa.local ESMTP\r\n");
    socket.on("data", (chunk) => {
      pending += chunk.toString("ascii");
      for (;;) {
        const lf = pending.indexOf("\r\n");
        if (lf < 0) break;
        const line = pending.slice(0, lf);
        pending = pending.slice(lf + 2);
        if (inData) {
          if (line === ".") {
            messages.push({ attachment });
            inData = false;
            socket.write("250 accepted by local QA sink\r\n");
          } else if (/^Content-Disposition:\s*attachment/i.test(line)) {
            attachment = true;
          }
          continue;
        }
        if (/^(EHLO|HELO) /i.test(line)) socket.write("250-qa.local\r\n250 AUTH PLAIN\r\n");
        else if (/^AUTH PLAIN /i.test(line)) socket.write("235 authenticated\r\n");
        else if (/^(MAIL FROM|RCPT TO):/i.test(line)) socket.write("250 OK\r\n");
        else if (line === "DATA") {
          attachment = false;
          inData = true;
          socket.write("354 End with <CRLF>.<CRLF>\r\n");
        } else if (line === "QUIT") socket.end("221 Bye\r\n");
        else socket.write("250 OK\r\n");
      }
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { messages, port: server.address().port, close() { for (const s of sockets) s.destroy(); server.close(); } };
}
async function unusedPort() {
  const s = net.createServer();
  await new Promise(resolve => s.listen(0, "127.0.0.1", resolve));
  const port = s.address().port;
  await new Promise(resolve => s.close(resolve));
  return port;
}
async function main() {
  const sink = await makeSmtpSink();
  const port = await unusedPort();
  // Override every delivery address and SMTP endpoint: no live customer mail.
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    env: { ...process.env, NODE_ENV: "production", SMTP_HOST: "127.0.0.1", SMTP_PORT: String(sink.port), SMTP_SECURE: "false",
      SMTP_USER: "qa", SMTP_PASS: "qa", SMTP_FROM: "qa@example.invalid", MAIL_FROM: "qa@example.invalid", MAIL_TO: "qa@example.invalid", CONTACT_TO: "qa@example.invalid",
      NEXT_PUBLIC_STRAPI_URL: "https://toptan3dcim.com/backend", STRAPI_API_TOKEN: "" },
    stdio: "ignore"
  });
  const origin = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; i < 40; i++) {
      try { if ((await fetch(origin + "/custom-products")).ok) break; } catch {}
      if (i === 39) throw new Error("Local Next server failed to start");
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    const formPage = await (await fetch(origin + "/custom-products")).text();
    assert.match(formPage, /En fazla <!-- -->4<!-- --> MB/);
    assert.match(formPage, /Dosya eklemeden de teklif isteyebilir/);
    const guide = await (await fetch(origin + "/rehber/oto-servis-galeri-anahtarlik")).text();
    assert.match(guide, /vektörel PDF/);
    const MAX = 4 * 1024 * 1024;
    async function send(size, type = "application/pdf", filename = "qa.pdf") {
      const form = new FormData();
      for (const [k,v] of Object.entries({name:"QA only", company:"QA sink", phone:"0000000", email:"qa@example.invalid", note:"Local mock test", selectedTypes:"Diğer / Özel ürün", accepted:"true"})) form.set(k,v);
      if (size !== null) form.set("logo", new File([Buffer.alloc(size, 65)], filename, {type}));
      const res = await fetch(origin + "/api/custom-products/quote", {method:"POST", body:form});
      return { status:res.status, ...(await res.json()) };
    }
    for (const size of [null, 1024, MAX]) {
      const response = await send(size);
      assert.equal(response.status, 200, JSON.stringify(response));
      assert.equal(response.ok, true);
    }
    assert.deepEqual(sink.messages.map(m => m.attachment), [false, true, true]);
    for (const size of [MAX + 1, 5 * 1024 * 1024]) {
      const result = await send(size);
      assert.equal(result.status, 413);
      assert.match(result.message, /4 MB.*dosyasız/);
    }
    const invalid = await send(100, "image/svg+xml", "qa.svg");
    assert.equal(invalid.status, 400);
    assert.match(invalid.message, /PNG, JPG veya PDF/);
    assert.equal(sink.messages.length, 3); // Rejects never submit mail.
    const xml = await (await fetch(origin + "/sitemap.xml")).text();
    const products = [...xml.matchAll(/<loc>https?:\/\/[^<]+\/urunler\/[^<]+<\/loc>/g)];
    assert.equal(products.length, 81, "Catalogue product count");
    console.log("PASS fileless, 1 KB and exact 4 MiB attachment accepted in loopback SMTP sink.");
    console.log("PASS 4 MiB+1 byte and 5 MiB request rejected; unsupported SVG rejected; no rejected mail.");
    console.log("PASS optional-file UI, 4 MB wording, automotive vector PDF guide and 81 product sitemap entries.");
  } finally {
    server.kill();
    sink.close();
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });

