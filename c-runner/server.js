const express = require("express");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.text({ type: "*/*" }));

app.post("/run-c", (req, res) => {
  const code = req.body;

  // Полные пути к файлам
  const filename = path.join(__dirname, "temp.c");
  const exe = path.join(__dirname, process.platform === "win32" ? "temp.exe" : "temp");

  // Сохраняем код в temp.c
  fs.writeFileSync(filename, code);

  // Команда компиляции с кавычками для путей
  const compileCmd = `gcc "${filename}" -o "${exe}"`;

  exec(compileCmd, { timeout: 5000 }, (compileErr, stdout, stderr) => {
    if (compileErr) {
      cleanup();
      return res.send(stderr || compileErr.message);
    }

    // Запуск exe-файла с таймаутом 2 секунды
    exec(`"${exe}"`, { timeout: 2000 }, (runErr, runStdout, runStderr) => {
      cleanup();
      if (runErr) return res.send(runStderr || runErr.message);
      res.send(runStdout);
    });
  });

  // Функция очистки временных файлов
  function cleanup() {
    try { if (fs.existsSync(filename)) fs.unlinkSync(filename); } catch {}
    try { if (fs.existsSync(exe)) fs.unlinkSync(exe); } catch {}
  }
});

// Отдаём статические файлы из public
app.use(express.static(path.join(__dirname, "public")));

const PORT = 3006;
app.listen(PORT, () => console.log(`✅ Сервер запущен: http://localhost:${PORT}`));
