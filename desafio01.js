// Super Classe
class Funcionario {
    constructor(nome, salarioBase){
        this.nome = nome;
        this._salarioBase = salarioBase;
    }

    calcularSalario() {
        throw Error('"calcularSalario()" deve ser implementado pela subclasse');
    }

    descrever() {
        return `Funcionário: ${this.nome}`;
    }
}

class FuncionarioCLT extends Funcionario {
    constructor(nome, salarioBase) {
        super(nome, salarioBase);
        this._valeRefeicao = 600;
    }

    calcularSalario() {
        const inss = this._salarioBase * 0.11; // INSS: 11%
        const irrf = this._salarioBase * 0.15; // IRRF: 15%
        return this._salarioBase - inss - irrf + this._valeRefeicao;
    }

    descrever() {
        const liquido = this.calcularSalario().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'});

        return `CLT       | ${this.nome}      | ${liquido}`;
    }
}

class PessoaJuridica extends Funcionario {
    constructor(nome, salarioBase) {
        super(nome, salarioBase);
    }

    calcularSalario() {
        const iss = this._salarioBase * 0.11; // ISS: 11%
        return this._salarioBase - iss;
    }

    descrever() {
        const liquido = this.calcularSalario().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'});

        return `PJ       | ${this.nome}    | ${liquido}`;
    }
}

class Estagiario extends Funcionario {
    constructor(nome, bolsaIntegral) {
        super(nome, 0);
        this._bolsaIntegral = bolsaIntegral;
        this._valeTransporte = 200;
    }

    calcularSalario() {
        return this._bolsaIntegral + this._valeTransporte;
    }

    descrever() {
        const liquido = this.calcularSalario().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'});

        return `Estagiário | ${this.nome}    | ${liquido}`;
    }
}

class Empresa {
    constructor(nome) {
        this.nome = nome;
        this.funcionarios = [];
    }

    adicionarFuncionario(funcionario) {
        this.funcionarios.push(funcionario);
    }

    removerFuncionario(nome) {
        this.funcionarios = this.funcionarios.filter(func => func.nome !== nome);
    }

    gerarFolhaPagamento() {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`FOLHA DE PAGAMENTO - ${this.nome}`);
        console.log(`Data: ${new Date().toLocaleDateString('pt-BR')}`);
        console.log(`${'='.repeat(60)}\n`);

        console.log(`Tipo       | Nome           | Salário Líquido`);
        console.log(`${'-'.repeat(60)}`);

        let totalFolha = 0;

        this.funcionarios.forEach(funcionario => {
            console.log(funcionario.descrever());
            totalFolha += funcionario.calcularSalario();
        });

        console.log(`${'-'.repeat(60)}`);
        const totalFormatado = totalFolha.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'});
        console.log(`TOTAL DA FOLHA: ${totalFormatado}`);
        console.log(`${'='.repeat(60)}\n`);
    }

    listarFuncionarios() {
        console.log(`\nFuncionários da ${this.nome}:`);
        this.funcionarios.forEach((func, index) => {
            console.log(`${index + 1}. ${func.descrever()}`);
        });
    }
}

// ========== TESTES ==========
const empresa = new Empresa("TechCorp");

empresa.adicionarFuncionario(new FuncionarioCLT("João Silva", 3000));
empresa.adicionarFuncionario(new FuncionarioCLT("Ana Costa", 4500));
empresa.adicionarFuncionario(new PessoaJuridica("Carlos Consultoria", 6000));
empresa.adicionarFuncionario(new Estagiario("Pedro Oliveira", 1500));

empresa.listarFuncionarios();
empresa.gerarFolhaPagamento();
