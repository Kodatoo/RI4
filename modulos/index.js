
class Cliente {
  #cpf
  constructor(nome, cpf, endereco) {
    this.nome = nome
    this.#cpf = cpf
    this.endereco = endereco
    this.telefones = new Set()
  }
  get obterCpf() { return this.#cpf }

  get obterNomeMaiusculo() { return String(this.nome).toUpperCase() }
  get obterNomeMinusculo() { return String(this.nome).toLowerCase() }

  get obterEnderecoMaiusculo() { return this.endereco.obterEnderecoCompleto.toUpperCase() }
  get obterEnderecoMinusculo() { return this.endereco.obterEnderecoCompleto.toLowerCase() }

  get obterTelefonesMaiusculo() {
    return Array.from(this.telefones).map(t => t.obterTelefone.toUpperCase())
  }
  get obterTelefonesMinusculo() {
    return Array.from(this.telefones).map(t => t.obterTelefone.toLowerCase())
  }
}

class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd
    this.numero = numero
  }
  get obterDddMaiusculo() { return String(this.ddd).toUpperCase() }
  get obterDddMinusculo() { return String(this.ddd).toLowerCase() }
  get obterNumeroMaiusculo() { return String(this.numero).toUpperCase() }
  get obterNumeroMinusculo() { return String(this.numero).toLowerCase() }
  get obterTelefone() { return `(${this.ddd}) ${this.numero}` }
}

class Endereco {
  constructor(estado, cidade, rua, numero) {
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numero = numero
  }
  get obterEstadoMaiusculo() { return String(this.estado).toUpperCase() }
  get obterEstadoMinusculo() { return String(this.estado).toLowerCase() }
  get obterCidadeMaiusculo() { return String(this.cidade).toUpperCase() }
  get obterCidadeMinusculo() { return String(this.cidade).toLowerCase() }
  get obterRuaMaiusculo() { return String(this.rua).toUpperCase() }
  get obterRuaMinusculo() { return String(this.rua).toLowerCase() }
  get obterNumeroMaiusculo() { return String(this.numero).toUpperCase() }
  get obterNumeroMinusculo() { return String(this.numero).toLowerCase() }
  get obterEnderecoCompleto() {
    return `${this.rua}, ${this.numero} - ${this.cidade} / ${this.estado}`
  }
}

class Empresa {
  #cnpj
  constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
    this.razaoSocial = razaoSocial
    this.nomeFantasia = nomeFantasia
    this.#cnpj = cnpj
    this.endereco = endereco
    this.clientes = new Set()
    this.telefones = new Set()
  }

  get obterCnpj() { return this.#cnpj }
  get obterRazaoSocialMaiusculo() { return String(this.razaoSocial).toUpperCase() }
  get obterRazaoSocialMinusculo() { return String(this.razaoSocial).toLowerCase() }
  get obterNomeFantasiaMaiusculo() { return String(this.nomeFantasia).toUpperCase() }
  get obterNomeFantasiaMinusculo() { return String(this.nomeFantasia).toLowerCase() }
  get obterClientesMaiusculo() { return Array.from(this.clientes).map(c => String(c.nome).toUpperCase()) }
  get obterClientesMinusculo() { return Array.from(this.clientes).map(c => String(c.nome).toLowerCase()) }
  get obterTelefonesMaiusculo() { return Array.from(this.telefones).map(t => t.obterTelefone.toUpperCase()) }
  get obterTelefonesMinusculo() { return Array.from(this.telefones).map(t => t.obterTelefone.toLowerCase()) }

  descricao() {
    let textoClientes = ''
    for (const cliente of this.clientes) {
      const end = cliente.endereco
      const tels = Array.from(cliente.telefones)
        .map(t => `ddd: ${t.ddd} numero: ${t.numero}`).join('\n')
      textoClientes += `----------------- 
Nome: ${cliente.obterNomeMaiusculo} 
Estado: ${end.obterEstadoMaiusculo} cidade: ${end.obterCidadeMaiusculo} rua: ${end.obterRuaMaiusculo} numero: ${end.obterNumeroMaiusculo} 
${tels} 
`
    }
    return `Razão Social: ${this.razaoSocial} 
Nome fantasia: ${this.nomeFantasia} 
${textoClientes}`
  }
}

module.exports = { Cliente, Telefone, Endereco, Empresa }
