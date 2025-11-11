let tccModule;

  fetch('tcc.wasm')
    .then(response => response.arrayBuffer())
    .then(bytes => WebAssembly.instantiate(bytes))
    .then(results => {
      tccModule = results.instance.exports;
    });

  const editor = CodeMirror.fromTextArea(document.getElementById("code"), {
    lineNumbers: true,
    mode: "text/x-csrc"
  });

  document.getElementById("run").onclick = () => {
    const code = editor.getValue();
  }