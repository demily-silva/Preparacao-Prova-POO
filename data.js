export const modules = [
  {
    id: "intro",
    title: "Introducao a POO",
    shortTitle: "Introducao",
    source: "Class2.Introduction + livro cap. 0",
    minutes: 14,
    priority: "alta",
    accent: "#2f7d68",
    checklist: [
      "Explicar por que POO diminui a distancia entre problema real e codigo",
      "Diferenciar abstracao e encapsulamento",
      "Reconhecer quando uma entidade do problema pode virar objeto"
    ],
    summary: [
      "Programacao Orientada a Objetos organiza o sistema em entidades que juntam dados e comportamentos. A ideia central e representar melhor o problema real no codigo.",
      "O semantic gap e a diferenca entre o mundo real e o modelo criado no programa. Quanto menor essa diferenca, mais facil fica entender, alterar e testar o sistema.",
      "Abstracao e escolher o que importa para o problema. Encapsulamento e proteger detalhes internos, expondo apenas operacoes seguras para o restante do programa."
    ],
    concepts: [
      { term: "Objeto", detail: "Entidade com estado e comportamento. Exemplo: uma Conta com saldo e metodos depositar e sacar." },
      { term: "Classe", detail: "Molde que define os atributos e metodos dos objetos de um mesmo tipo." },
      { term: "Abstracao", detail: "Foco nos detalhes relevantes, ignorando o que nao ajuda a resolver o problema atual." },
      { term: "Encapsulamento", detail: "Controle de acesso ao estado interno do objeto, normalmente usando atributos privados e metodos publicos." }
    ],
    codeTitle: "Objeto como representacao do problema",
    code: `class Conta {
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
        }
    }

    public double getSaldo() {
        return saldo;
    }
}`,
    pitfalls: [
      "Confundir classe com objeto. Classe e o molde; objeto e a instancia criada a partir dele.",
      "Achar que abstracao significa esconder tudo. Ela significa escolher o recorte certo do problema.",
      "Deixar todos os atributos publicos quebra encapsulamento e facilita estados invalidos."
    ],
    quiz: [
      {
        question: "Qual alternativa descreve melhor um objeto em POO?",
        options: [
          "Uma entidade com estado e comportamento",
          "Um arquivo que sempre contem o metodo main",
          "Uma variavel que so guarda numeros",
          "Um comentario explicando uma regra"
        ],
        answer: 0,
        explanation: "Objeto combina estado, geralmente em atributos, com comportamento, geralmente em metodos."
      },
      {
        question: "O que o encapsulamento ajuda a evitar?",
        options: [
          "Acesso direto e descontrolado ao estado interno",
          "Criacao de metodos",
          "Uso de classes",
          "Declaracao de variaveis locais"
        ],
        answer: 0,
        explanation: "Encapsulamento protege os dados do objeto e permite validar mudancas por meio de metodos."
      }
    ],
    exercises: [
      {
        prompt: "Modele uma classe Aluno com nome, matricula e media. Quais atributos devem ser privados e quais metodos publicos fariam sentido?",
        answer: "Os atributos nome, matricula e media devem ser privados. Metodos publicos possiveis: getNome, getMatricula, getMedia, atualizarMedia e foiAprovado. A regra de aprovacao ficaria dentro de foiAprovado, evitando espalhar essa logica pelo sistema."
      }
    ]
  },
  {
    id: "objects",
    title: "Objetos, Classes e Metodos",
    shortTitle: "Classes",
    source: "Ch2 Objects + Ch3 Methods + Class6",
    minutes: 22,
    priority: "muito alta",
    accent: "#c75f3a",
    checklist: [
      "Criar objetos com new",
      "Identificar atributos, metodos e construtores",
      "Entender retorno, parametros e escopo",
      "Diferenciar metodo de instancia e metodo static"
    ],
    summary: [
      "Uma classe define quais dados um objeto possui e quais operacoes ele sabe realizar. Em Java, cada objeto criado com new tem seu proprio estado.",
      "Metodos recebem parametros, podem retornar valores e devem concentrar comportamentos relacionados ao objeto. Construtores inicializam o objeto em um estado valido.",
      "Atributos de instancia pertencem a cada objeto. Membros static pertencem a classe e devem ser usados com cuidado, pois nao representam o estado individual de um objeto."
    ],
    concepts: [
      { term: "Construtor", detail: "Metodo especial chamado quando o objeto e criado. Tem o mesmo nome da classe e nao possui tipo de retorno." },
      { term: "Parametro", detail: "Variavel declarada no metodo para receber informacao de quem chamou o metodo." },
      { term: "Retorno", detail: "Valor que o metodo devolve. Quando nao devolve nada, o tipo e void." },
      { term: "this", detail: "Referencia ao proprio objeto. E util para diferenciar atributo de parametro com mesmo nome." }
    ],
    codeTitle: "Classe com construtor e metodo",
    code: `class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    public void aplicarDesconto(double percentual) {
        if (percentual > 0 && percentual <= 100) {
            preco -= preco * percentual / 100;
        }
    }

    public double getPreco() {
        return preco;
    }
}`,
    pitfalls: [
      "Esquecer que o construtor nao tem tipo de retorno. Escrever void Produto cria um metodo comum, nao um construtor.",
      "Usar static para tudo. Em POO, o estado normal do objeto deve ficar em atributos de instancia.",
      "Confundir parametro com argumento. Parametro esta na declaracao; argumento e o valor passado na chamada."
    ],
    quiz: [
      {
        question: "Qual linha cria um objeto da classe Produto?",
        options: [
          "Produto p = new Produto(\"Livro\", 50.0);",
          "Produto p = Produto(\"Livro\", 50.0);",
          "new Produto p = \"Livro\";",
          "Produto.new(\"Livro\", 50.0);"
        ],
        answer: 0,
        explanation: "Em Java, new chama o construtor e devolve uma referencia para o objeto criado."
      },
      {
        question: "O que acontece quando dois objetos da mesma classe alteram um atributo de instancia?",
        options: [
          "Cada objeto altera seu proprio valor",
          "Todos os objetos recebem o mesmo valor",
          "O compilador impede a alteracao",
          "O atributo vira automaticamente static"
        ],
        answer: 0,
        explanation: "Atributos de instancia pertencem a cada objeto separadamente."
      },
      {
        question: "Qual palavra-chave referencia o proprio objeto dentro de um metodo?",
        options: ["this", "self", "object", "instance"],
        answer: 0,
        explanation: "Em Java, this representa a referencia ao objeto atual."
      }
    ],
    exercises: [
      {
        prompt: "Complete mentalmente: uma classe Retangulo tem largura e altura. Escreva o metodo area e diga se ele deve receber parametros.",
        answer: "Se largura e altura ja sao atributos do objeto, area nao precisa receber parametros. Exemplo: public double area() { return largura * altura; }. O metodo usa o estado do proprio objeto."
      },
      {
        prompt: "Explique o erro conceitual de deixar Conta.saldo como public.",
        answer: "Qualquer parte do programa poderia fazer conta.saldo = -999. O objeto perderia controle sobre suas regras. Com saldo private e metodos sacar/depositar, a classe valida as operacoes."
      }
    ]
  },
  {
    id: "java",
    title: "Java Essencial",
    shortTitle: "Java",
    source: "Class5.Java Programming + Class6",
    minutes: 18,
    priority: "alta",
    accent: "#5e6f9f",
    checklist: [
      "Ler a estrutura basica de um programa Java",
      "Reconhecer identificadores validos",
      "Usar if, while e for em trechos curtos",
      "Entender main, System.out e Scanner"
    ],
    summary: [
      "Java e uma linguagem fortemente tipada. Variaveis, parametros e retornos precisam ter tipos declarados.",
      "Um identificador valido nao pode comecar por digito e nao pode conter espacos ou ponto. Java diferencia letras maiusculas e minusculas.",
      "O metodo main e o ponto de entrada de muitos programas simples. Para entrada de dados, Scanner costuma aparecer em exercicios introdutorios."
    ],
    concepts: [
      { term: "Identificador", detail: "Nome de classe, variavel ou metodo. Pode conter letras, digitos, _ e $, mas nao pode comecar por digito." },
      { term: "Tipo primitivo", detail: "Tipos como int, double, boolean e char guardam valores simples." },
      { term: "Referencia", detail: "Variavel que aponta para um objeto, como String, Scanner ou uma classe criada por voce." },
      { term: "Controle de fluxo", detail: "Estruturas como if, while e for decidem a ordem de execucao." }
    ],
    codeTitle: "Programa curto com entrada e decisao",
    code: `import java.util.Scanner;

public class Media {
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        double nota = entrada.nextDouble();

        if (nota >= 6.0) {
            System.out.println("Aprovado");
        } else {
            System.out.println("Revisar conteudo");
        }
    }
}`,
    pitfalls: [
      "Escrever nomes com espaco, como first name. Isso nao e identificador valido.",
      "Trocar = por ==. Um atribui valor; o outro compara valores.",
      "Comparar String com == em vez de usar equals."
    ],
    quiz: [
      {
        question: "Qual identificador e invalido em Java?",
        options: ["2ndName", "userName", "_nota", "$cash"],
        answer: 0,
        explanation: "Identificadores nao podem comecar por digito."
      },
      {
        question: "Qual operador compara igualdade entre numeros primitivos?",
        options: ["==", "=", "equals", ":="],
        answer: 0,
        explanation: "Para tipos primitivos, == compara igualdade. = faz atribuicao."
      }
    ],
    exercises: [
      {
        prompt: "Qual e a saida se nota vale 5.5 no programa Media?",
        answer: "A condicao nota >= 6.0 e falsa, entao a saida sera Revisar conteudo."
      },
      {
        prompt: "Aponte dois identificadores invalidos: userName, first name, user.age, note2.",
        answer: "first name e invalido por ter espaco. user.age e invalido porque ponto nao faz parte de identificador comum; ele e operador de acesso."
      }
    ]
  },
  {
    id: "inheritance",
    title: "Heranca e Polimorfismo",
    shortTitle: "Heranca",
    source: "Class4.Polymorphism + Ch8",
    minutes: 26,
    priority: "muito alta",
    accent: "#80683f",
    checklist: [
      "Explicar heranca como reaproveitamento e especializacao",
      "Reconhecer sobrescrita de metodos",
      "Entender chamada polimorfica",
      "Diferenciar classe abstrata e interface"
    ],
    summary: [
      "Heranca permite que uma classe filha reaproveite e especialize caracteristicas de uma classe mae. Em Java, usa-se extends para herdar de uma classe.",
      "Polimorfismo permite tratar objetos diferentes por um tipo comum. Quem chama o metodo nao precisa conhecer a classe concreta do objeto.",
      "A ligacao dinamica faz Java escolher em tempo de execucao qual implementacao sobrescrita deve ser executada."
    ],
    concepts: [
      { term: "extends", detail: "Indica que uma classe herda de outra classe." },
      { term: "Sobrescrita", detail: "Uma subclasse fornece nova implementacao para um metodo herdado." },
      { term: "Classe abstrata", detail: "Classe que pode conter metodos abstratos e nao pode ser instanciada diretamente." },
      { term: "Interface", detail: "Contrato de metodos que uma classe promete implementar." }
    ],
    codeTitle: "Polimorfismo com sobrescrita",
    code: `abstract class Forma {
    public abstract double area();
}

class Quadrado extends Forma {
    private double lado;

    public Quadrado(double lado) {
        this.lado = lado;
    }

    public double area() {
        return lado * lado;
    }
}

class Circulo extends Forma {
    private double raio;

    public Circulo(double raio) {
        this.raio = raio;
    }

    public double area() {
        return Math.PI * raio * raio;
    }
}`,
    pitfalls: [
      "Achar que heranca e sempre a melhor solucao. Muitas vezes composicao deixa o projeto mais simples.",
      "Confundir sobrecarga com sobrescrita. Sobrecarga muda parametros; sobrescrita redefine metodo herdado.",
      "Tentar instanciar classe abstrata diretamente."
    ],
    quiz: [
      {
        question: "Qual frase resume melhor polimorfismo?",
        options: [
          "Chamar o mesmo metodo em objetos de classes diferentes, obtendo comportamentos especificos",
          "Criar varias variaveis com o mesmo nome",
          "Copiar codigo entre classes",
          "Usar apenas metodos static"
        ],
        answer: 0,
        explanation: "Polimorfismo permite usar um tipo comum e deixar cada classe responder do seu jeito."
      },
      {
        question: "Em Java, qual palavra indica heranca entre classes?",
        options: ["extends", "implements", "inherits", "superclass"],
        answer: 0,
        explanation: "extends e usado quando uma classe herda de outra."
      },
      {
        question: "Se Forma f = new Quadrado(3); e chamado f.area(), qual metodo executa?",
        options: [
          "O area de Quadrado",
          "O area abstrato de Forma",
          "Nenhum, pois a variavel e Forma",
          "O construtor de Forma"
        ],
        answer: 0,
        explanation: "A ligacao dinamica escolhe a implementacao concreta do objeto, que e Quadrado."
      }
    ],
    exercises: [
      {
        prompt: "Explique por que Animal a = new Cachorro(); a.emitirSom(); e polimorfismo.",
        answer: "A variavel tem tipo Animal, mas o objeto real e Cachorro. Se Cachorro sobrescreve emitirSom, a chamada executa o comportamento especifico de Cachorro."
      },
      {
        prompt: "Quando voce escolheria interface em vez de classe abstrata?",
        answer: "Quando quer definir um contrato de comportamento que classes diferentes podem cumprir, sem obrigar uma relacao forte de heranca de implementacao."
      }
    ]
  },
  {
    id: "exceptions",
    title: "Excecoes",
    shortTitle: "Excecoes",
    source: "Class13.Excecoes + Ch10",
    minutes: 24,
    priority: "muito alta",
    accent: "#a84855",
    checklist: [
      "Entender try, catch e finally",
      "Saber quando usar throw e throws",
      "Diferenciar erro esperado de falha de programacao",
      "Criar uma excecao propria simples"
    ],
    summary: [
      "Excecoes representam condicoes anormais durante a execucao. O objetivo e separar o fluxo principal do tratamento de erro.",
      "O bloco try contem o codigo que pode falhar. O catch trata uma excecao especifica. O finally, quando usado, executa ao final mesmo com erro.",
      "throw lanca uma excecao. throws declara que um metodo pode repassar uma excecao para quem chamou."
    ],
    concepts: [
      { term: "try", detail: "Delimita o trecho de codigo que pode gerar excecao." },
      { term: "catch", detail: "Captura e trata uma excecao de determinado tipo." },
      { term: "throw", detail: "Comando usado para lancar uma excecao." },
      { term: "throws", detail: "Declaracao no metodo indicando que ele pode propagar uma excecao." }
    ],
    codeTitle: "Validacao com excecao",
    code: `class Conta {
    private double saldo;

    public void sacar(double valor) {
        if (valor <= 0) {
            throw new IllegalArgumentException("Valor invalido");
        }
        if (valor > saldo) {
            throw new IllegalStateException("Saldo insuficiente");
        }
        saldo -= valor;
    }
}`,
    pitfalls: [
      "Usar catch vazio. Isso esconde o problema e dificulta a correcao.",
      "Capturar Exception antes de excecoes mais especificas.",
      "Usar excecao para controlar fluxo normal que poderia ser resolvido com if simples."
    ],
    quiz: [
      {
        question: "Qual palavra-chave lanca uma excecao em Java?",
        options: ["throw", "throws", "catch", "finally"],
        answer: 0,
        explanation: "throw cria e lanca uma excecao em um ponto especifico do codigo."
      },
      {
        question: "Qual e a funcao do catch?",
        options: [
          "Tratar uma excecao capturada",
          "Criar um novo objeto obrigatoriamente",
          "Finalizar sempre o programa",
          "Declarar uma interface"
        ],
        answer: 0,
        explanation: "catch recebe o controle quando uma excecao compativel e lancada no try."
      },
      {
        question: "O que e ruim em um catch vazio?",
        options: [
          "O erro desaparece sem tratamento real",
          "O codigo fica mais rapido",
          "O compilador apaga a classe",
          "O metodo vira abstrato"
        ],
        answer: 0,
        explanation: "Ignorar excecoes dificulta encontrar falhas e pode deixar o programa em estado inconsistente."
      }
    ],
    exercises: [
      {
        prompt: "Quando sacar(-10) e chamado no exemplo, o que acontece?",
        answer: "O primeiro if e verdadeiro, entao o metodo lanca IllegalArgumentException com a mensagem Valor invalido."
      },
      {
        prompt: "Escreva a ideia de uma excecao propria para idade invalida.",
        answer: "Criar uma classe IdadeInvalidaException extends Exception ou RuntimeException. Ela pode receber uma mensagem no construtor e ser lancada quando idade < 0 ou idade muito fora da regra."
      }
    ]
  },
  {
    id: "ui",
    title: "Interface e GUI",
    shortTitle: "GUI",
    source: "Ch4 User Interface + Ch13 GUI",
    minutes: 20,
    priority: "media",
    accent: "#40798c",
    checklist: [
      "Diferenciar interface textual e grafica",
      "Entender evento e listener",
      "Reconhecer componentes Swing",
      "Saber o papel de containers e layout managers"
    ],
    summary: [
      "Interface com o usuario e a parte do programa responsavel pela interacao. Ela pode ser textual, grafica ou baseada em eventos.",
      "Em GUI, o programa reage a eventos, como clique em botao, selecao de menu ou digitacao.",
      "Swing fornece componentes como JFrame, JButton, JLabel, JTextField, JCheckBox e JRadioButton. Layout managers organizam os componentes na tela."
    ],
    concepts: [
      { term: "Evento", detail: "Acontecimento gerado por uma acao do usuario ou do sistema." },
      { term: "Listener", detail: "Objeto/metodo que responde a um evento." },
      { term: "Container", detail: "Componente que guarda outros componentes, como JFrame ou JPanel." },
      { term: "Layout manager", detail: "Objeto que decide como os componentes ficam posicionados." }
    ],
    codeTitle: "Ideia de botao com evento",
    code: `JButton botao = new JButton("OK");

botao.addActionListener(evento -> {
    System.out.println("Botao clicado");
});`,
    pitfalls: [
      "Misturar toda a regra de negocio dentro da tela. Melhor separar logica e interface.",
      "Achar que GUI executa em ordem linear como programa de terminal. Ela e orientada a eventos.",
      "Criar componentes sem adiciona-los a um container visivel."
    ],
    quiz: [
      {
        question: "Em uma GUI, o que normalmente dispara uma acao?",
        options: ["Um evento", "Um comentario", "Um pacote", "Um import static"],
        answer: 0,
        explanation: "Interfaces graficas sao orientadas a eventos, como cliques e digitacao."
      },
      {
        question: "Qual componente Swing representa uma janela?",
        options: ["JFrame", "String", "Scanner", "Math"],
        answer: 0,
        explanation: "JFrame e uma janela de aplicacao em Swing."
      }
    ],
    exercises: [
      {
        prompt: "Explique a relacao entre botao, evento e listener.",
        answer: "O botao e o componente visual. Ao clicar, ele gera um evento. O listener e o codigo registrado para responder a esse evento."
      }
    ]
  }
];

export const flashcards = [
  { id: "f1", moduleId: "intro", front: "Classe e objeto sao a mesma coisa?", back: "Nao. Classe e o molde; objeto e uma instancia criada a partir desse molde." },
  { id: "f2", moduleId: "intro", front: "O que e semantic gap?", back: "E a distancia entre o problema real e o modelo criado no programa." },
  { id: "f3", moduleId: "objects", front: "Construtor tem tipo de retorno?", back: "Nao. Se voce escreve void NomeDaClasse, criou um metodo comum, nao um construtor." },
  { id: "f4", moduleId: "objects", front: "Para que serve this?", back: "Para referenciar o proprio objeto atual, muito usado quando parametro e atributo tem o mesmo nome." },
  { id: "f5", moduleId: "java", front: "2ndName e identificador valido?", back: "Nao. Identificador em Java nao pode comecar por digito." },
  { id: "f6", moduleId: "java", front: "Qual diferenca entre = e ==?", back: "= atribui valor. == compara igualdade entre valores primitivos ou referencias." },
  { id: "f7", moduleId: "inheritance", front: "Qual palavra cria heranca entre classes em Java?", back: "extends." },
  { id: "f8", moduleId: "inheritance", front: "O que e sobrescrita?", back: "Quando uma subclasse redefine um metodo herdado mantendo assinatura compativel." },
  { id: "f9", moduleId: "inheritance", front: "O que e ligacao dinamica?", back: "E a escolha em tempo de execucao da implementacao real do metodo sobrescrito." },
  { id: "f10", moduleId: "exceptions", front: "throw e throws sao iguais?", back: "Nao. throw lanca uma excecao; throws declara que o metodo pode propaga-la." },
  { id: "f11", moduleId: "exceptions", front: "Por que catch vazio e ruim?", back: "Porque esconde a falha e impede tratamento real do erro." },
  { id: "f12", moduleId: "ui", front: "O que e listener?", back: "E o codigo registrado para responder a um evento, como clique em botao." }
];

export const mockExam = [
  {
    moduleId: "objects",
    type: "conceito",
    question: "Qual opcao respeita melhor o encapsulamento?",
    options: [
      "private double saldo; public void depositar(double valor)",
      "public double saldo;",
      "double saldo sem metodos",
      "static double saldo para todas as contas"
    ],
    answer: 0,
    explanation: "O atributo privado protege o estado, e o metodo publico permite validar a operacao."
  },
  {
    moduleId: "objects",
    type: "codigo",
    question: "Qual e o problema de declarar public void Produto(String nome) em uma classe Produto?",
    options: [
      "Nao e construtor, pois tem void",
      "Nao pode receber String",
      "Construtor precisa ser private",
      "O nome deveria ser produto com letra minuscula"
    ],
    answer: 0,
    explanation: "Construtor nao possui tipo de retorno."
  },
  {
    moduleId: "java",
    type: "codigo",
    question: "Se int x = 3; x = x + 2; System.out.println(x); qual a saida?",
    options: ["5", "3", "x + 2", "Erro por usar int"],
    answer: 0,
    explanation: "x recebe o valor antigo, 3, somado com 2."
  },
  {
    moduleId: "inheritance",
    type: "conceito",
    question: "Uma variavel Animal aponta para um objeto Cachorro. Se chamar emitirSom, Java escolhe:",
    options: [
      "O metodo do objeto real, se ele sobrescreveu",
      "Sempre o metodo de Animal",
      "Sempre o metodo static",
      "Nenhum metodo"
    ],
    answer: 0,
    explanation: "Com polimorfismo, a implementacao e escolhida conforme o objeto real em tempo de execucao."
  },
  {
    moduleId: "inheritance",
    type: "conceito",
    question: "Qual alternativa define uma interface de forma adequada?",
    options: [
      "Um contrato de comportamentos que classes podem implementar",
      "Uma classe que sempre tem todos os atributos publicos",
      "Um objeto criado com new Interface()",
      "Um pacote obrigatorio de Java"
    ],
    answer: 0,
    explanation: "Interface define um contrato. Classes concretas implementam esse contrato."
  },
  {
    moduleId: "exceptions",
    type: "codigo",
    question: "Qual bloco trata uma ArithmeticException lancada dentro de try?",
    options: [
      "catch (ArithmeticException e)",
      "throw ArithmeticException",
      "finally ArithmeticException",
      "throws new ArithmeticException"
    ],
    answer: 0,
    explanation: "catch captura excecoes compativeis lancadas dentro do try."
  },
  {
    moduleId: "exceptions",
    type: "conceito",
    question: "Qual pratica e mais adequada em tratamento de excecoes?",
    options: [
      "Tratar a excecao de forma especifica ou propagar com sentido",
      "Capturar Exception e ignorar",
      "Apagar todos os throws",
      "Substituir todos os if por excecoes"
    ],
    answer: 0,
    explanation: "Tratamento robusto deixa claro o que falhou e como o programa deve reagir."
  },
  {
    moduleId: "ui",
    type: "conceito",
    question: "Em programacao orientada a eventos, o fluxo principal depende principalmente de:",
    options: [
      "Eventos gerados pelo usuario ou sistema",
      "goto",
      "Somente comandos print",
      "Construtores abstratos"
    ],
    answer: 0,
    explanation: "A GUI reage a acontecimentos como clique, digitacao e selecao."
  },
  {
    moduleId: "intro",
    type: "conceito",
    question: "Abstracao significa:",
    options: [
      "Focar nos detalhes relevantes do problema",
      "Eliminar todos os atributos",
      "Usar apenas classes abstratas",
      "Escrever codigo sem comentarios"
    ],
    answer: 0,
    explanation: "Abstracao e escolher uma visao adequada do problema, mantendo o que importa."
  },
  {
    moduleId: "java",
    type: "codigo",
    question: "Qual comparacao e mais adequada para String s = \"ok\"?",
    options: [
      "s.equals(\"ok\")",
      "s == \"ok\" em todos os casos",
      "s = \"ok\"",
      "equals(s, \"ok\")"
    ],
    answer: 0,
    explanation: "equals compara o conteudo da String. == compara referencias."
  }
];

export const sprintPlan = [
  { moduleId: "objects", label: "Comece por classes, objetos, construtores e metodos.", minutes: 25 },
  { moduleId: "inheritance", label: "Depois revise heranca, sobrescrita, interface e polimorfismo.", minutes: 30 },
  { moduleId: "exceptions", label: "Feche a parte forte com excecoes e leitura de codigo.", minutes: 25 },
  { moduleId: "java", label: "Passe pelos detalhes de Java que costumam virar pegadinha.", minutes: 15 },
  { moduleId: "intro", label: "Revise os conceitos teoricos de POO em modo flashcard.", minutes: 10 },
  { moduleId: "ui", label: "Se sobrar tempo, olhe GUI e eventos para garantir os pontos faceis.", minutes: 15 }
];
