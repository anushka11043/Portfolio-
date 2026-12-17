// import {createServer} from 'node:http'
// import {DatabaseSync} from 'node:sqlite'
// import {readFile} from 'node:fs/promises'
// import {fileURLToPath} from 'node:url'

// const db = new DatabaseSync(fileURLToPath(new URL('inbox.db',import.meta.url)))
// db.exec('CREATE TABLE IF NOT EXISTS messages(name TEXT,email TEXT,message TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP)')
// if(process.argv.includes('--inbox')){
//   console.log(JSON.stringify(db.prepare('SELECT * FROM messages ORDER BY rowid DESC').all(),null,2))
//   process.exit()
// }
// const files = new Map([
//   ['/', ['../frontend/index.html','text/html']],
//   ['/style.css',['../frontend/style.css','text/css']],
//   ['/app.js',['../frontend/app.js','text/javascript']],
//   ['/api/projects',['projects.json','application/json']]
// ])
// const counts=new Map()
// setInterval(()=>counts.clear(),60000).unref()
// createServer(async(req,res)=>{
//   function reply(status,body,type='text/plain'){
//     res.writeHead(status,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff'})
//     res.end(body)
//   }
//   try{
//     const path=req.url.split('?')[0]
//     if(req.method==='GET' && files.has(path)){
//       const [file,type]=files.get(path)
//       return reply(200,await readFile(new URL(file,import.meta.url)),type)
//     }
//     if(req.method!=='POST'||path!=='/api/contact') return reply(404,'Not found')
//     if(req.headers['content-type']?.split(';')[0]!=='application/json') return reply(415,'JSON required')
//     const ip=req.socket.remoteAddress
//     counts.set(ip,(counts.get(ip)||0)+1)
//     if(counts.get(ip)>8) return reply(429,'Please try again in a minute.')
//     let raw=''
//     req.setEncoding('utf8')
//     for await(const chunk of req){
//       raw+=chunk
//       if(raw.length>16000) return reply(413,'Message too long.')
//     }
//     const data=JSON.parse(raw)
//     const [name,email,message]=['name','email','message'].map(k=>typeof data?.[k]==='string'?data[k].trim():'')
//     if(!name||name.length>80||!message||message.length>2000||email.length>254||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email))
//       return reply(400,'Check your name, email and message.')
//     db.prepare('INSERT INTO messages(name,email,message) VALUES(?,?,?)').run(name,email,message)
//     reply(201,'Thanks! Your message has been saved.')
//   }catch(err){
//     if(err instanceof SyntaxError) return reply(400,'Invalid JSON')
//     reply(500,'Please try again later.')
//   }
// }).listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+(process.env.PORT||3000)))

import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Database Connection

const db = new DatabaseSync(
  fileURLToPath(new URL("inbox.db", import.meta.url))
);

// Create Messages Table

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    name TEXT,
    email TEXT,
    message TEXT,
    created TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

// View Contact Messages

if (process.argv.includes("--inbox")) {
  const messages = db
    .prepare("SELECT * FROM messages ORDER BY rowid DESC")
    .all();

  console.log(JSON.stringify(messages, null, 2));

  process.exit();
}

// Frontend Files and API Routes

const files = new Map([
  ["/", ["../frontend/index.html", "text/html"]],

  ["/style.css", ["../frontend/style.css", "text/css"]],

  ["/app.js", ["../frontend/app.js", "text/javascript"]],

  ["/profile.png", ["../frontend/profile.png", "image/png"]],

  // ["/profile.png", ["../frontend/profile.png", "image/png"]],

  // ["/profile.png", ["../frontend/profile.png", "image/png"]],

  ["/resume.pdf", ["../frontend/resume.pdf", "application/pdf"]],

  ["/api/projects", ["projects.json", "application/json"]],
]);

// Rate Limiting

const counts = new Map();

setInterval(() => {
  counts.clear();
}, 60000).unref();

// Create Server

const server = createServer(async (req, res) => {
  // Response Function

  function reply(status, body, type = "text/plain") {
    const isText =
      type.startsWith("text/") || type === "application/json";

    res.writeHead(status, {
      "Content-Type": isText ? `${type}; charset=utf-8` : type,
      "X-Content-Type-Options": "nosniff",
    });

    res.end(body);
  }

  try {
    const path = req.url.split("?")[0];

    // Serve Frontend Files

    if (req.method === "GET" && files.has(path)) {
      const [file, type] = files.get(path);

      const content = await readFile(
        new URL(file, import.meta.url)
      );

      return reply(200, content, type);
    }

    // Contact Form Route

    if (req.method !== "POST" || path !== "/api/contact") {
      return reply(404, "Not found");
    }

    // Check Content Type

    if (
      req.headers["content-type"]?.split(";")[0] !==
      "application/json"
    ) {
      return reply(415, "JSON required");
    }

    // Rate Limiting

    const ip = req.socket.remoteAddress;

    counts.set(ip, (counts.get(ip) || 0) + 1);

    if (counts.get(ip) > 8) {
      return reply(429, "Please try again in a minute.");
    }

    // Read Request Body

    let raw = "";

    req.setEncoding("utf8");

    for await (const chunk of req) {
      raw += chunk;

      if (raw.length > 16000) {
        return reply(413, "Message too long.");
      }
    }

    // Parse JSON Data

    const data = JSON.parse(raw);

    const [name, email, message] = [
      "name",
      "email",
      "message",
    ].map((key) =>
      typeof data?.[key] === "string" ? data[key].trim() : ""
    );

    // Form Validation

    if (
      !name ||
      name.length > 80 ||
      !message ||
      message.length > 2000 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return reply(400, "Check your name, email and message.");
    }

    // Save Message in Database

    db.prepare(`
      INSERT INTO messages (name, email, message)
      VALUES (?, ?, ?)
    `).run(name, email, message);

    return reply(201, "Thanks! Your message has been saved.");
  } catch (error) {
    // Error Handling

    if (error instanceof SyntaxError) {
      return reply(400, "Invalid JSON");
    }

    if (error.code === "ENOENT") {
      return reply(404, "File not found");
    }

    console.error(error);

    return reply(500, "Please try again later.");
  }
});

// Start Server

const PORT = Number(process.env.PORT || 3000);

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
  console.log("SQLite Database Connected");
});