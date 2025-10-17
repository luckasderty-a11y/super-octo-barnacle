const input = document.getElementById('tarefaInput');
const lista = document.getElementById('listaTarefas');
const botao = document.getElementById('adicionarBtn');

botao.addEventListener('click', adicionarTarefa);

function adicionarTarefa() {
  const texto = input.value.trim();
  if (texto === "") return;

  const li = document.createElement('li');
  li.textContent = texto;

  li.addEventListener('click', () => {
    li.classList.toggle('concluida');
  });

  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = '❌';
  btnExcluir.addEventListener('click', () => li.remove());

  li.appendChild(btnExcluir);
  lista.appendChild(li);

  input.value = "";
}
