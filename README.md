# 🛒 E-Commerce Back-End — Node.js & TypeScript (POO)

API Back-End para um sistema de comércio eletrônico desenvolvida com **Node.js** e **TypeScript**, aplicando os pilares e boas práticas de **Programação Orientada a Objetos (POO)**, modelagem de domínios ricos, tratamento de erros, BDD e testes automatizados.

Projeto desenvolvido como atividade prática da disciplina de **Paradigma Orientado a Objetos** no curso de **Bacharelado em Sistemas de Informação** (Instituto Federal de Sergipe — Campus Lagarto), acompanhando a série *"Implementando Um Back-End para Comércio Eletrônico com Node.js® + TypeScript"* ministrada pelo Prof. Diego Armando (**Parte 10**) e implementando o caso de uso **Criar Endereço**.

> ✅ **Status do Projeto:** Concluído (Parte 10 + Entidade `Endereco` e 18 testes unitários passando).

---

## 🚀 Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)** — Ambiente de execução JavaScript no servidor
- **[TypeScript](https://www.typescriptlang.org/)** — Superset tipado para modelagem orientada a objetos e segurança de tipos
- **[Vitest](https://vitest.dev/)** — Framework para testes automatizados de unidade
- **Arquitetura Modular / POO** — Separação de responsabilidades entre entidades de domínio, tipos, exceções, mappers e especificações BDD (`.feature`)

---

## 🧠 Conceitos de POO Aplicados

- **Abstração e Encapsulamento:** Modelagem das entidades com atributos privados, getters públicos, setters com validação e construtor privado.
- **Herança e Polimorfismo:** Classes base compartilhadas (`Entity` e `DomainException`) para reutilização de identificador UUID e hierarquia de exceções.
- **Domínio Rico e Métodos Fábrica:** Criação e recuperação controladas via métodos estáticos `criar` e `recuperar`, garantindo invariantes em memória.
- **Mappers e Contratos:** Conversão entre domínio e DTO (`toDTO` / `toDomain`) com interfaces e utility types do TypeScript (`Omit`, `Required`).
- **BDD e Testes Automatizados:** Especificação de cenários em arquivos `.feature` e validação unitária com Vitest.

---

## 📌 Escopo e Progresso

- [x] **Projeto base até a Parte 10 (`catalogo`):**
  - [x] Configuração do ambiente Node.js com TypeScript (`tsconfig.json`) e Vitest
  - [x] Estrutura compartilhada (`Entity`, `DomainException`)
  - [x] Entidade `Categoria` (`tipo`, `exceções`, `entidade`, `mapper`)
  - [x] 07 testes unitários de criação e recuperação de `Categoria`
- [x] **Caso de uso Criar Endereço (`usuario`):**
  - [x] Especificação BDD (`criar-endereco-caso-uso.feature`)
  - [x] Tipos (`endereco.type.ts`), 10 exceções (`endereco.exception.ts`), entidade (`endereco.entity.ts`) e mapper (`endereco.map.ts`)
  - [x] Validações de CEP (`/^\d{5}-\d{3}$/`), rua (5–150), bairro (5–50), cidade e estado
  - [x] 11 testes unitários cobrindo criação válida e os 10 cenários de exceção

---

## 📂 Estrutura de Pastas

```text
src/
├── modules/
│   ├── catalogo/
│   │   ├── domain/          # Entidade, tipos, exceções e testes de Categoria
│   │   ├── mappers/         # Conversão Categoria <-> DTO
│   │   └── requirements/    # Arquivos .feature (BDD)
│   └── usuario/
│       ├── domain/          # Entidade, tipos, exceções e testes de Endereço
│       ├── mappers/         # Conversão Endereço <-> DTO
│       └── requirements/    # criar-endereco-caso-uso.feature
├── shared/                  # Classes base (Entity, DomainException)
└── index.ts                 # Ponto de entrada da aplicação
```

---

## ⚙️ Como Executar o Projeto

### Pré-requisitos
- Node.js instalado (versão 18 ou superior recomendada)
- Gerenciador de pacotes (`npm`)

### Passo a passo
1. Clone o repositório:
```bash
git clone [https://github.com/JGabriel1250/ecommerce-node-api.git](https://github.com/JGabriel1250/ecommerce-node-api.git)
```

2. Acesse a pasta do projeto:
```bash
cd ecommerce-node-api
```

3. Instale as dependências:
```bash
npm install
```

4. Execute os testes automatizados:
```bash
npm run test:run
```

---

## 👨‍💻 Autor

**José Gabriel S. de L. Nascimento**
- GitHub: [@JGabriel1250](https://github.com/JGabriel1250)
- Curso: Bacharelado em Sistemas de Informação — IFS (Campus Lagarto)