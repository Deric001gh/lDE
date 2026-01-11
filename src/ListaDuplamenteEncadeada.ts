class NoDuplo<T> {
  valor: T;
  proximo: NoDuplo<T> | null = null;
  anterior: NoDuplo<T> | null = null;

  constructor(valor: T) {
    this.valor = valor;
  }
}

class ListaDuplamenteEncadeada<T> {
  private inicio: NoDuplo<T> | null = null;
  private fim: NoDuplo<T> | null = null;
  private tamanho: number = 0;

  // Verifica se a lista está vazia
  estaVazia(): boolean {
    return this.tamanho === 0;
  }

  // Retorna a quantidade de elementos
  tamanhoLista(): number {
    return this.tamanho;
  }

  // Adiciona no início
  adicionarInicio(valor: T): void {
    const novo = new NoDuplo(valor);

    if (this.estaVazia()) {
      this.inicio = this.fim = novo;
    } else {
      novo.proximo = this.inicio;
      this.inicio!.anterior = novo;
      this.inicio = novo;
    }

    this.tamanho++;
  }

  // Adiciona no final
  adicionarFim(valor: T): void {
    const novo = new NoDuplo(valor);

    if (this.estaVazia()) {
      this.inicio = this.fim = novo;
    } else {
      novo.anterior = this.fim;
      this.fim!.proximo = novo;
      this.fim = novo;
    }

    this.tamanho++;
  }

  // Adiciona em uma posição específica
  adicionarPosicao(valor: T, posicao: number): boolean {
    if (posicao < 0 || posicao > this.tamanho) return false;

    if (posicao === 0) {
      this.adicionarInicio(valor);
      return true;
    }

    if (posicao === this.tamanho) {
      this.adicionarFim(valor);
      return true;
    }

    let atual = this.inicio;
    for (let i = 0; i < posicao; i++) {
      atual = atual!.proximo;
    }

    const novo = new NoDuplo(valor);
    novo.anterior = atual!.anterior;
    novo.proximo = atual;

    atual!.anterior!.proximo = novo;
    atual!.anterior = novo;

    this.tamanho++;
    return true;
  }

  // Remove e retorna o primeiro elemento
  removerInicio(): T | null {
    if (this.estaVazia()) return null;

    const valor = this.inicio!.valor;

    if (this.tamanho === 1) {
      this.inicio = this.fim = null;
    } else {
      this.inicio = this.inicio!.proximo;
      this.inicio!.anterior = null;
    }

    this.tamanho--;
    return valor;
  }

  // Remove e retorna o último elemento
  removerFim(): T | null {
    if (this.estaVazia()) return null;

    const valor = this.fim!.valor;

    if (this.tamanho === 1) {
      this.inicio = this.fim = null;
    } else {
      this.fim = this.fim!.anterior;
      this.fim!.proximo = null;
    }

    this.tamanho--;
    return valor;
  }

  // Remove e retorna um elemento por posição
  removerPosicao(posicao: number): T | null {
    if (this.estaVazia() || posicao < 0 || posicao >= this.tamanho) return null;

    if (posicao === 0) return this.removerInicio();
    if (posicao === this.tamanho - 1) return this.removerFim();

    let atual = this.inicio;
    for (let i = 0; i < posicao; i++) {
      atual = atual!.proximo;
    }

    const valor = atual!.valor;
    atual!.anterior!.proximo = atual!.proximo;
    atual!.proximo!.anterior = atual!.anterior;

    this.tamanho--;
    return valor;
  }

  // Busca um valor na lista
  buscar(valor: T): boolean {
    let atual = this.inicio;

    while (atual) {
      if (atual.valor === valor) return true;
      atual = atual.proximo;
    }

    return false;
  }

  // Exibe do início para o fim
  exibirInicioFim(): void {
    let atual = this.inicio;
    let resultado = "";

    while (atual) {
      resultado += atual.valor + " <-> ";
      atual = atual.proximo;
    }

    console.log(resultado + "null");
  }

  // Exibe do fim para o início
  exibirFimInicio(): void {
    let atual = this.fim;
    let resultado = "";

    while (atual) {
      resultado += atual.valor + " <-> ";
      atual = atual.anterior;
    }

    console.log(resultado + "null");
  }
}


//Testes


const lista = new ListaDuplamenteEncadeada<number>();

lista.adicionarInicio(10);
lista.adicionarFim(20);
lista.adicionarFim(30);
lista.adicionarPosicao(15, 1);

lista.exibirInicioFim(); // 10 <-> 15 <-> 20 <-> 30 <-> null
lista.exibirFimInicio(); // 30 <-> 20 <-> 15 <-> 10 <-> null

console.log(lista.buscar(20)); // true
console.log(lista.buscar(99)); // false

console.log(lista.removerInicio()); // 10
console.log(lista.removerFim()); // 30
console.log(lista.removerPosicao(1)); // 20

lista.exibirInicioFim(); // 15 <-> null
console.log(lista.tamanhoLista()); // 1
