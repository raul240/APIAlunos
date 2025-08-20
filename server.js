// importando express
const express = require("express");
// cria aplicação
const app = express();
app.use(express.json());
const porta = 3000;

const alunos = [
    {
        id: 1,
        nome: "Maria Silva",
        cpf: "12345678901",
        cep: "01234567",
        uf: "SP",
        rua: "Av. Central",
        numero: 123,
        complemento: "Apto 12"
    },

]

app.get("/alunos", (req, res) => {
     res.json(alunos)
})
app.get("/alunos/:id", (req, res) => {
    const { id } = req.params;
    const aluno = alunos.find(aluno => aluno.id == id);
    if (!aluno) {
        return res.status(404).json({ error: "Aluno não encontrado" });
    }
    res.json(aluno);
})
function validar_cpf(cpf) {
    return alunos.some(aluno => aluno.cpf === cpf);
}
app.post('/alunos', (req, res) => {
    const { nome, cpf, uf, rua, numero, complemento } = req.body;
     if (validar_cpf(cpf)) {
         return res.status(409).json({ error: "CPF já cadastrado" });
     }

    const id = alunos.length> 0 ? alunos[alunos.length - 1].id + 1 : 1;
    const novoAluno = { id, nome, cpf, uf, rua, numero, complemento };
    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
})
app.put("/alunos/:id", (req,res) => {
    const {id} = req.params;
    const { nome, cpf, uf, rua, numero, complemento  } = req.body;
    const index = alunos.findIndex(aluno => aluno.id == id);
    if (index === -1) {
        return res.status(404).json({ error: "Aluno não encontrado" });
    }
    alunos[index]= {
        id: alunos [index].id,
        nome,
        cpf,
        uf,
        rua,
        numero,
        complemento
    };
    res.json(alunos[index]);
})
app.delete("/alunos/:id", (req, res) => {
    const { id } = req.params;
    const index = alunos.findIndex(aluno => aluno.id == id);
    if (index === -1) {
        return res.status(404).json({ error: "Aluno não encontrado" });
    }
    alunos.splice(index, 1);
    res.status(204).send();
})





app.listen(porta, () => console.log(`Servidor rodando http://localhost:${porta}/`));