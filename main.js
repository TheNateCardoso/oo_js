// Classe base
function Ninja(nome, clan) {
    this.nome = nome;
    this.clan = clan;
    this.cumprimento = function() {
        console.log(this.nome + " diz 'Ohayo!'");
    }
}

// Subclasse Chunnin
function Chunnin(nome, clan, idade, vila, rank, salario) {
    this.idade = idade;
    this.vila = vila;
    this.rank = rank;

    // atributo encapsulado
    let _salario = salario;

    this.getSalario = function() {
        return _salario;
    }

    this.setSalario = function(valor) {
        if (typeof valor === 'number') {
            _salario = valor;
        }
    }

    this.aumento = function() {
        const novoSalario = _salario * 1.15;
        _salario = novoSalario;
    }

    this.orgulho = function() {
        console.log(this.nome + " diz que é da " + this.vila);
    }

    // herança de Ninja
    Ninja.call(this, nome, clan);
}

// Subclasse Jonin (herda de Chunnin, muda o rank e sobrescreve orgulho)
function Jonin(nome, clan, idade, vila, salario) {
    // herda tudo de Chunnin, mas fixa rank = "Jonin"
    Chunnin.call(this, nome, clan, idade, vila, "Jonin", 6000);

    this.aumento = function() {
        const novoSalario = this.getSalario() * 1.3;
        this.setSalario(novoSalario);
    }

    // polimorfismo: mesmo método "orgulho", comportamento diferente
    this.orgulho = function() {
        console.log(this.nome + " é um Jōnin da vila " + this.vila);
    }
}

function Genin(nome, clan, idade, vila, salario) {
    // herda tudo de Chunnin, mas fixa rank = "Genin"
    Chunnin.call(this, nome, clan, idade, vila, "Genin", 1500);

    this.aumento = function() {
        const novoSalario = this.getSalario() * 1.05;
        this.setSalario(novoSalario);
    }

    // polimorfismo: mesmo método "orgulho", comportamento diferente
    this.orgulho = function() {
        console.log(this.nome + " é um Genin da vila " + this.vila);
    }
}

// -----------------------------
// Instâncias
const Temari = new Jonin("Temari", null, 18, "Suna", 6000);
const Sakura = new Chunnin("Sakura", "Haruno", 16, "Konoha", "Chunnin", 3000);
const Naruto = new Genin("Naruto", "Uzumaki", 16, "Konoha", 1500)

// -----------------------------
// Testando
Sakura.cumprimento();               // Sakura diz 'Ohayo!'
Sakura.orgulho();                   // Sakura diz que é da Konoha
console.log(Sakura.getSalario());   // mostra salário inicial
Sakura.aumento();                   // aplica aumento
console.log(Sakura.getSalario());   // mostra salário após aumento

Temari.cumprimento();               // Temari diz 'Ohayo!'
Temari.orgulho();                   // Temari é um Jōnin da vila Suna (polimorfismo!)
console.log(Temari.getSalario());   // mostra salário da Temari

Naruto.cumprimento();               // Naruto diz 'Ohayo!'
Naruto.orgulho();                   // Naruto é um Jōnin da vila Suna (polimorfismo!)
console.log(Naruto.getSalario());   // mostra salário da Naruto