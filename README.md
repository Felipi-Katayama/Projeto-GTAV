<div align="center">
  <h1>🎮 Landing Page — Grand Theft Auto V</h1>
  <p>
    Interface responsiva inspirada na página oficial da Rockstar Games para o GTA V e GTA Online, focada em semântica HTML, layout moderno com CSS Flexbox e interatividade nativa.
  </p>

  <p>
    <a href="https://felipi-katayama.github.io/Projeto-GTAV/" target="_blank">
      <img src="https://shields.io🔗_Acessar_Deploy-Live_Demo-2ea44f?style=for-the-badge" alt="Live Demo" />
    </a>
    <img src="https://shields.io" alt="HTML5" />
    <img src="https://shields.io" alt="CSS3" />
    <img src="https://shields.io" alt="JavaScript" />
    <img src="https://shields.io" alt="MIT License" />
  </p>
</div>

---

## 📸 Preview


![Preview do Projeto](./src/img/preview.png)

---

## ✨ Funcionalidades e Destaques Técnicos

- **Navegação Fluida:** Rolagem suave (`scroll-behavior: smooth`) entre as seções de apresentação e compra.
- **Composição Visual em Camadas:** Uso de pseudo-elementos (`::after`) com `linear-gradient` sobre a imagem hero para garantir contraste e legibilidade da tipografia.
- **Seletor Interativo de Plataformas:** Menu expansível controlado via manipulação de classes no DOM (`classList.toggle`) e transições suaves de altura/opacidade em CSS (`max-height` + `opacity`), evitando saltos bruscos de layout.
- **Identidade Tipográfica Customizada:** Carregamento de fontes locais (`Chalet` e `ChaletComprime`) via `@font-face` para fidelidade visual à marca.
- **Arquitetura Modular de Estilos:** Separação clara entre `reset.css`, `fontes.css`, `estilos.css` e `responsivo.css`.

---

## 🗂️ Estrutura de Diretórios

```text
Projeto-GTAV/
├── index.html              # Estrutura semântica da landing page
├── LICENSE                 # Licença MIT
├── README.md               # Documentação do projeto
└── src/
    ├── css/
    │   ├── reset.css       # Padronização de estilos entre navegadores
    │   ├── fontes.css      # Declaração de tipografias customizadas
    │   ├── estilos.css     # Estilização principal e componentes
    │   └── responsivo.css  # Media queries para dispositivos móveis e tablet
    fonts/
    ├── fontes/             # Arquivos de fontes (.otf / .ttf)
    img/
    ├──imagens/            # Assets visuais, logos, capas e ícones de 
    ├── plataformas
    └── js/
        └── index.js        # Controle de estado do botão de seleção de plataformas
```

---

## 🚀 Como Executar Localmente

Nenhuma dependência externa ou *bundler* é necessária.

1. **Clone o repositório:**
   ```bash
   git clone https://github.com
   ```
2. **Acesse a pasta do projeto:**
   ```bash
   cd Projeto-GTAV
   ```
3. **Execute no navegador:**
   Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.

---

## 📈 Roadmap de Melhorias

- [ ] Adicionar modal interativo com trailer oficial do jogo.
- [ ] Implementar suporte a múltiplos idiomas (PT-BR / EN-US).
- [ ] Otimizar imagens para formato `.webp` visando melhor pontuação no Lighthouse.

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

<div align="center">
  Desenvolvido por <a href="https://github.com">Felipi Katayama</a> durante a formação <strong>Dev em Dobro</strong>.
</div>
