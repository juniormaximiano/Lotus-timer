# Lotus-Timer 🪷

<p align="center">
  <img alt="Status do Projeto" src="https://img.shields.io/badge/status-conclu%C3%ADdo-brightgreen?style=for-the-badge">
  <img alt="Autor" src="https://img.shields.io/badge/autor-Junior Maximiano-blue?style=for-the-badge">
</p>

<p align="center">
 <a href="#sobre-o-projeto">Sobre</a> •
 <a href="#funcionalidades">Funcionalidades</a> • 
 <a href="#tecnologias-utilizadas">Tecnologias</a> • 
  <a href="#autor">Autor</a>
 <a href="#como-executar-o-projeto">Como executar</a> • 
</p>

<p align="center">
  <img src="src/assets/lotusDemonstration.png" alt="Demonstração do Lotus-Timer">
</p>


## Sobre o projeto

O **Lotus-Timer** é uma aplicação web focada na aplicação do **método Pomodoro**, uma técnica de gerenciamento de tempo que divide o trabalho em intervalos focados (geralmente 25 minutos) seguidos por curtos períodos de descanso.

🔗 [Acesse o projeto aqui](https://lotus-timer.vercel.app/)

---

## Funcionalidades

* **Timer de Foco:** Iniciar um novo ciclo de foco com tempo e tarefa definidos.
* **Interrupção de Ciclo:** Pausar ou interromper um ciclo em andamento.
* **Histórico de Ciclos:** Visualizar uma tabela com todos os ciclos passados (concluídos, interrompidos e em andamento).
* **Responsividade:** Interface adaptada para uso em dispositivos móveis.
* *(Opcional: Adicione o "PWA - Progressive Web App" se você tiver configurado isso)*

---

## Tecnologias Utilizadas

O projeto foi construído utilizando a seguinte stack:

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Styled--Components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" alt="Styled Components">
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router">
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint">
</p>

**Conceitos-chave aplicados:**
* `useState`, `useEffect`, `useContext` e `useReducer`
* `React Hook Form` para gerenciamento de formulários
* `Zod` para validação de esquemas (schemas)
* `Immer` para facilitar a manipulação de estado imutável
* `LocalStorage` para persistência de dados (histórico)

---
## Autor

Desenvolvido por **Junior Maximiano**

<p align="center">
  <a href="https://github.com/juniormaximiano">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/adeilson-maximiano-junior/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>

## Como executar o projeto

Para rodar a aplicação localmente, siga os passos abaixo:

```bash
# 1. Clone este repositório
$ git clone https://github.com/juniormaximiano/lotus-timer.git
# 2. Acesse a pasta do projeto
$ cd lotus-timer

# 3. Instale as dependências
$ npm install
# ou
$ yarn install

# 4. Inicie a aplicação
$ npm run dev
# ou
$ yarn dev


