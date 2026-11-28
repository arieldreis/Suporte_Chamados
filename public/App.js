const form = document.querySelector('#formulario');
const titulo = document.querySelector('#titulo');
const setor = document.querySelector('#setor');
const prioridade = document.querySelector('#prioridade');
const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');
const salvar = document.querySelector('#salvar');
const cancelar = document.querySelector('#cancelar');
let idEmEdicao = null;

async function requisitar(caminho, opcoes) {
    const resposta = await fetch(caminho, opcoes);
    const dados = await resposta.json();
    if (!resposta.ok) throw new Error(dados.erro || 'A requisição falhou.'); return dados;
}

function criarBotao(rotulo, classe, acao) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = rotulo;
    botao.className = classe;
    botao.addEventListener('click', acao); return botao;
}

async function listar() {
    const chamados = await requisitar('/api/chamados');
    lista.replaceChildren();
    for (const chamado of chamados) {
        const linha = lista.insertRow();
        const nivel = { baixa: 'Baixa', media: 'Média', alta: 'Alta' };
        for (const valor of [chamado.titulo, chamado.setor, nivel[chamado.prioridade]]) {
            linha.insertCell().textContent = valor;
        }

        linha.insertCell()
            .append(criarBotao('Editar', 'btn btn-sm btn-outline-primary me-2',
                () => iniciarEdicao(chamado)),
                criarBotao('Excluir', 'btn btn-sm btn-outline-danger', () => excluir(chamado.id)));
    }
}

function limparFormulario() {
    form.reset();
    idEmEdicao = null;
    salvar.textContent = 'Cadastrar';
    cancelar.hidden = true;
}

function iniciarEdicao(chamado) {
    idEmEdicao = chamado.id;
    titulo.value = chamado.titulo;
    setor.value = chamado.setor;
    prioridade.value = chamado.prioridade;
    salvar.textContent = 'Salvar alterações';
    cancelar.hidden = false;
    titulo.focus();
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    mensagem.textContent = '';
    
    const editando = idEmEdicao !== null;
    const caminho = editando ? '/api/chamados/' + idEmEdicao : '/api/chamados';
    
    salvar.disabled = true;
    
    try {
        await requisitar(caminho, {
            method: editando ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                titulo: titulo.value,
                setor: setor.value,
                prioridade: prioridade.value
            })
        });
        
        limparFormulario();
        mensagem.textContent = 'Chamado salvo.';
        await listar();
        
    } catch (erro) {
        mensagem.textContent += ' ' + erro.message;
    } finally {
        salvar.disabled = false;
    }
});

async function excluir(id) {
    if (!window.confirm('Excluir este chamado?')) return;
    
    mensagem.textContent = '';
    
    try {
        await requisitar('/api/chamados/' + id, { method: 'DELETE' });
        
        if (idEmEdicao === id) {
            limparFormulario();
        }
        
        mensagem.textContent = 'Chamado excluído.';
        await listar();
        
    } catch (erro) {
        mensagem.textContent += ' ' + erro.message;
    }
}

cancelar.addEventListener('click', limparFormulario);

listar().catch(erro => {
    mensagem.textContent = erro.message;
});