<div align="center">

<img src="assets/images/logo.png" alt="Pré-Natal PNZ" width="280">

### Guia de consulta rápida para o pré-natal de risco habitual na Atenção Primária à Saúde

[**prenatalpnz.com.br**](https://prenatalpnz.com.br)

[![Site](https://img.shields.io/badge/site-prenatalpnz.com.br-1D809F)](https://prenatalpnz.com.br)
[![Netlify Status](https://api.netlify.com/api/v1/badges/049fe5ba-fb15-4c7b-97ea-5ac01a3bd33d/deploy-status)](https://prenatalpnz.com.br)
[![Revisão clínica](https://img.shields.io/badge/revis%C3%A3o%20cl%C3%ADnica-dez%2F2026-2e7d32)](docs/revisao-clinica-2026-12.md)
[![Código: MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo: CC BY-NC 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC%204.0-lightgrey)](LICENSE-CONTENT.md)

<img src="docs/images/inicio.webp" alt="Página inicial do Pré-Natal PNZ" width="100%">

</div>

## Sobre

O **Pré-Natal PNZ** reúne, em um só lugar e por trimestre, o que fazer em cada consulta de pré-natal de risco habitual: exames, vacinas, condutas diante de resultados alterados e critérios de encaminhamento. Foi pensado para ser consultado durante o atendimento, no computador ou no celular, por médicos, enfermeiros e estudantes da APS.

Nasceu em 2023 como projeto de intervenção do rodízio de Medicina de Família e Comunidade do curso de Medicina da Universidade Federal do Vale do São Francisco (UNIVASF). Em 2026 passou por reformulação visual e por uma revisão clínica completa, conferida item a item nas publicações oficiais do Ministério da Saúde.

> [!IMPORTANT]
> Material de apoio para profissionais de saúde. Não substitui o julgamento clínico, os protocolos locais nem as publicações oficiais do Ministério da Saúde. O guia é de **risco habitual**: quando a conduta de alto risco é diferente, o site indica as duas.

## Funcionalidades

- **Calculadora de idade gestacional** pela DUM e pela USG, com data provável do parto, escolha automática da datação mais confiável e indicação do trimestre atual.
- **Checklists por trimestre** de consulta, exames e vacinas, com o **Modo Avançado**, que abre o detalhe clínico de cada item: valores de referência e conduta.
- **Calculadora de profilaxia de pré-eclâmpsia**: indica AAS e cálcio com 1 fator de risco alto ou 2 moderados.
- **Quando encaminhar**: o que fica na APS, o que pede apoio especializado e o que vai obrigatoriamente ao pré-natal de alto risco, com busca por fator de risco.
- **Medicamentos na gestação**, com busca por nome e classificação de risco.

## Capturas de tela

<table>
  <tr>
    <td width="70%"><img src="docs/images/calculadora-ig.webp" alt="Calculadora de idade gestacional pela DUM e pela USG"></td>
    <td rowspan="2" width="30%"><img src="docs/images/mobile-modo-avancado.webp" alt="Modo Avançado no celular, com o detalhe clínico aberto"></td>
  </tr>
  <tr>
    <td><img src="docs/images/profilaxia-pe.webp" alt="Calculadora de profilaxia de pré-eclâmpsia"></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/images/encaminhamento.webp" alt="Página Quando encaminhar?"></td>
  </tr>
</table>

## Base científica

As condutas seguem as publicações do Ministério da Saúde para o pré-natal de risco habitual. Em dezembro de 2026, todo o conteúdo clínico foi revisado e atualizado: cada conduta foi conferida na fonte original, e as divergências entre documentos de risco habitual e de alto risco foram resolvidas e justificadas. Decisões, páginas citadas e justificativas estão em [`docs/revisao-clinica-2026-12.md`](docs/revisao-clinica-2026-12.md).

**Principais fontes**

- **Ministério da Saúde:**
  - Caderneta da Gestante (2026)
  - Calendário Nacional de Vacinação da gestante (2026) e Nota Técnica nº 119/2025
  - Manual de Gestação de Alto Risco (2022)
  - PCDT de transmissão vertical de HIV, sífilis e hepatites virais (2022) e Nota Informativa nº 4/2021
  - Fluxograma de triagem da toxoplasmose (2022) e Protocolo de notificação da toxoplasmose gestacional e congênita (2018)
  - Diretrizes Nacionais de Assistência ao Parto Normal (2017)
  - Protocolos da Atenção Básica: Saúde das Mulheres (2016)
  - Cadernos de Atenção Básica nº 32: Atenção ao Pré-Natal de Baixo Risco (2012)
- **CONITEC:** Relatório de Recomendação nº 1.126 (2026), ácido acetilsalicílico na pré-eclâmpsia.
- **FEBRASGO:** Position Statement nº 1/2023, predição e prevenção da pré-eclâmpsia.
- **OPAS, MS, FEBRASGO e SBD:** Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017).
- **Fiocruz:** Estratificação de risco gestacional.
- **SES-RS:** Guia do pré-natal na atenção básica (2018).

## Executar localmente

O site é estático: não tem build, dependências nem backend.

```bash
git clone https://github.com/shovelcheco2/prenatal-pnz.git
cd prenatal-pnz
python3 -m http.server 8080
```

Depois é só abrir http://localhost:8080. A publicação é feita pelo Netlify a cada atualização da branch `main`.

<details>
<summary><b>Estrutura do projeto</b></summary>

```
.
├── index.html            Início e calculadora de idade gestacional
├── tri1.html             1º trimestre
├── tri2.html             2º trimestre
├── tri3.html             3º trimestre
├── encaminhar.html       Quando encaminhar
├── sobre.html            Equipe e links úteis
├── assets/
│   ├── css/              Estilos (tokens, desktop e mobile)
│   ├── js/               Calculadora, busca, Modo Avançado e menu
│   └── images/
└── docs/
    ├── revisao-clinica-2026-12.md
    └── images/           Capturas de tela deste README
```

</details>

## Equipe

| | Na época do projeto (2023) | Hoje | Contribuição |
|---|---|---|---|
| **Vinicius Pacheco** | Interno de Medicina, UNIVASF | Médico generalista | Concepção e desenvolvimento do site; revisão clínica e atualização do conteúdo (2026) |
| **Arsênio Neto** | Interno de Medicina, UNIVASF | Médico generalista | Concepção e pesquisa bibliográfica do conteúdo original |
| **Lucas Luna** | Residente de Medicina de Família e Comunidade | Médico de Família e Comunidade | Orientação |

A reformulação visual e a organização do repositório, em 2026, tiveram apoio de IA (Claude, da Anthropic).

## Como citar

> Pacheco V, Neto A. Pré-Natal PNZ: guia de consulta rápida para o pré-natal de risco habitual na Atenção Primária à Saúde [Internet]. UNIVASF; 2023 [revisão clínica em dez. 2026]. Disponível em: https://prenatalpnz.com.br

## Sugestões e correções

Encontrou uma conduta desatualizada ou um erro? Abra uma [issue](https://github.com/shovelcheco2/prenatal-pnz/issues) com a fonte oficial que embasa a correção, ou envie um pull request com a alteração proposta.

## Licença

- **Código** (HTML, CSS e JavaScript): [MIT](LICENSE).
- **Conteúdo** (textos clínicos, revisão e imagens): [CC BY-NC 4.0](LICENSE-CONTENT.md). Uso livre com citação dos autores, sem fins comerciais.
