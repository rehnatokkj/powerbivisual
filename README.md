# Seletor de Grupo para Power BI

Visual personalizado com dropdown de seleção única para filtrar o relatório por um dos nove grupos:

1. SOC Acessos detectados
2. SOC Nível de Autorização
3. Grupo de Usuários PROTHEUS
4. Usuários com Módulos PROTHEUS
5. Grupo de Usuários do AD/AAD - Fonte SSA Direitos
6. GASCv2 Grupos de Segurança
7. SDC Acessos detectados
8. Estágiarios
9. permissões Estágiarios

## Limitação importante da API e funcionamento

A API pública de Custom Visuals não oferece uma operação para acionar bookmarks existentes nem para definir a visibilidade de outros visuais. Este visual **não simula** essas capacidades.

Como alternativa suportada, o dropdown aplica um filtro `In` à coluna colocada no campo **Coluna de grupo**. O filtro é mesclado com os filtros atuais do relatório; limpar a seleção remove somente o filtro aplicado por este visual. Os outros visuais serão afetados conforme as relações do modelo e as interações de visuais configuradas no relatório.

Para usar:

1. Disponibilize no modelo uma coluna que contenha os rótulos dos nove grupos acima.
2. Garanta que essa coluna filtre os dados usados pelos visuais desejados (por exemplo, por meio de uma dimensão relacionada) e que as interações do relatório não estejam desativadas.
3. Importe este visual no relatório e arraste a coluna para **Coluna de grupo**.
4. Ajuste cores, fonte, borda, raio e altura na seção **Aparência** do painel de formatação.

Sem uma coluna de grupo comum e relações/interações adequadas, o dropdown não consegue ocultar os visuais individualmente. A integração com bookmarks não é possível por meio desta API.

## Gerar o `.pbiviz` usando somente GitHub Actions

Não é necessário instalar Node.js, npm, Power BI Visuals Tools ou dependências no computador local.

1. Crie um repositório no GitHub.
2. Na página do repositório, use **Add file → Upload files** para enviar os arquivos do projeto e faça commit na branch `main`. Inclua também `.github/workflows/build.yml`; se necessário, crie esse caminho pelo **Add file → Create new file** e cole o conteúdo do workflow.
3. O workflow **Build Power BI visual** executa automaticamente em cada `push` para `main`. Também é possível iniciá-lo manualmente em **Actions → Build Power BI visual → Run workflow**.
4. Abra a execução concluída na aba **Actions** e baixe o artifact **powerbi-group-filter**. Ele contém o arquivo `.pbiviz` criado em `dist/`.

## Importar no Power BI Desktop

1. No Power BI Desktop, abra o relatório e selecione **Inserir → Mais visuais → Importar um visual de um arquivo** (os nomes podem variar conforme a versão).
2. Selecione o `.pbiviz` baixado do artifact e confirme a importação.
3. Adicione o visual à página e configure o campo **Coluna de grupo**, como descrito acima.

O workflow instala as dependências no runner `ubuntu-latest` e executa `npx pbiviz package`; nenhuma compilação local é necessária.
