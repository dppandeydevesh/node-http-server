const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 3000;
const LOG_FILE = path.join(__dirname, "visitors.log");
const BACKUP_FILE = path.join(__dirname, "backup.log");

function sendJSON(res, statusCode, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain",
    "Content-Length": Buffer.byteLength(teconst http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 3000;
const LOG_FILE = path.join(__dirname, "visitors.log");
const BACKUP_FILE = path.join(__dirname, "backup.log");


function sendJSON(res, statusCode, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain",
    "Content-Length": Buffer.byteLength(text),
  });
  res.end(text);
}


function handleUpdateUser(req, res) {
  const entry = `[${new Date().toISOString()}] Visitor from ${
    req.socket.remoteAddress ?? "unknown"
  } | User-Agent: ${req.headers["user-agent"] ?? "unknown"}\n`;

  fs.appendFile(LOG_FILE, entry, (err) => {
    if (err) {
      return sendJSON(res, 500, { error: "Failed to write to visitors.log", details: err.message });
    }
    sendJSON(res, 200, { message: "Visitor entry appended.", entry: entry.trim() });
  });
}

function handleSaveLog(req, res) {
  fs.readFile(LOG_FILE, "utf8", (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        return sendText(res, 200, "(visitors.log is empty or does not exist yet)");
      }
      return sendJSON(res, 500, { error: "Failed to read visitors.log", details: err.message });
    }
    sendText(res, 200, data || "(visitors.log is empty)");
  });
}

function handleBackup(req, res) {
  fs.copyFile(LOG_FILE, BACKUP_FILE, (err) => {
    if (err) {
      if (err.code === "ENOENT") {
        return sendJSON(res, 404, { error: "visitors.log not found. Nothing to back up." });
      }
      return sendJSON(res, 500, { error: "Backup failed.", details: err.message });
    }
    sendJSON(res, 200, { message: "backup.log created successfully from visitors.log." });
  });
}

function handleClearLog(req, res) {
  fs.writeFile(LOG_FILE, "", (err) => {
    if (err) {
      return sendJSON(res, 500, { error: "Failed to clear visitors.log", details: err.message });
    }
    sendJSON(res, 200, { message: "visitors.log has been cleared." });
  });
}

function handleServerInfo(req, res) {
  const info = {
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    os_type: os.type(),
    os_release: os.release(),
    uptime_seconds: os.uptime(),
    cpu_model: os.cpus()[0]?.model ?? "N/A",
    cpu_cores: os.cpus().length,
    total_memory_mb: (os.totalmem() / 1024 / 1024).toFixed(2),
    free_memory_mb: (os.freemem() / 1024 / 1024).toFixed(2),
    load_avg: os.loadavg(),
    node_version: process.version,
    pid: process.pid,
    server_port: PORT,
    timestamp: new Date().toISOString(),
  };
  sendJSON(res, 200, info);
}


const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0].replace(/\/+$/, "") || "/";
  const method = req.method.toUpperCase();

  console.log(`[${new Date().toISOString()}] ${method} ${url}`);

  if (method === "GET" && url === "/updateUser") return handleUpdateUser(req, res);
  if (method === "GET" && url === "/saveLog")    return handleSaveLog(req, res);
  if (method === "POST" && url === "/backup")    return handleBackup(req, res);
  if (method === "GET" && url === "/clearLog")   return handleClearLog(req, res);
  if (method === "GET" && url === "/serverInfo") return handleServerInfo(req, res);

  sendJSON(res, 404, {
    error: "Route not found",
    available_routes: [
      "GET  /updateUser  – append visitor entry to visitors.log",
      "GET  /saveLog     – read visitors.log",
      "POST /backup      – copy visitors.log to backup.log",
      "GET  /clearLog    – clear visitors.log",
      "GET  /serverInfo  – system information",
    ],
  });
});


server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Available routes:");
  console.log("  GET  /updateUser");
  console.log("  GET  /saveLog");
  console.log("  POST /backup");
  console.log("  GET  /clearLog");
  console.log("  GET  /serverInfo");
});xt),
  });
  res.end(text);
}

function handleUpdateUser(req, res) {
  const entry = `[${new Date().toISOString()}] Visitor from ${
    req.socket.remoteAddress ?? "unknown"
  } | User-Agent: ${req.headers["user-agent"] ?? "unknown"}\n`;

  fs.appendFile(LOG_FILE, entry, (err) => {
    if (err) {
      return sendJSON(res, 500, { error: "Failed to write to visitors.log", details: err.message });
    }
    sendJSON(res, 200, { message: "Visitor entry appended.", entry: entry.trim() });
  });
}

function handleSaveLog(req, res) {
  fs.readFile(LOG_FILE, "utf8", (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        return sendText(res, 200, "(visitors.log is empty or does not exist yet)");
      }
      return sendJSON(res, 500, { error: "Failed to read visitors.log", details: err.message });
    }
    sendText(res, 200, data || "(visitors.log is empty)");
  });
}
