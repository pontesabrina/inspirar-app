document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form"); // pega o primeiro form da página

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // pega o valor do campo de emoção (texto)
      const emocao = document.getElementById("emocao").value.trim();
      // pega o valor do campo de pensamento (textarea)
      const comentario = document.getElementById("pensamento").value.trim();

      if (!emocao) {
        alert("Por favor, escreva sua emoção.");
        return;
      }

      const dados = {
        emocao: emocao,
        comentario: comentario,
        data: new Date().toISOString()
      };

      // Se o Firebase estiver configurado
      if (window.firebasePush) {
        window.firebasePush(window.firebaseRef(window.firebaseDatabase, "respostas"), dados)
          .then(() => {
            alert("Obrigado por compartilhar! Sua resposta foi registrada.");
            form.reset();
          })
          .catch((error) => {
            console.error("Erro ao salvar:", error);
            alert("Ocorreu um erro ao salvar. Tente novamente.");
          });
      } else {
        // Caso Firebase não esteja configurado, apenas simula
        console.log("Firebase não configurado. Dados:", dados);
        alert("Simulação: resposta registrada!");
        form.reset();
      }
    });
  }
});