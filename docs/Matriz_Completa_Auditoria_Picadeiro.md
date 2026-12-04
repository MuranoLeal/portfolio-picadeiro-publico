Python

```

import zipfile, os, pandas as pd

# Find the zip file in current directory or /mnt/data
for root, dirs, files in os.walk('.'):
    for f in files:
        if 'Pacote' in f or f.endswith('.zip'):
            print(os.path.join(root, f))


```

Saída de código

```

./Pacote_Auditoria_Leve.zip


```

Python

```

import zipfile, pandas as pd

with zipfile.ZipFile('./Pacote_Auditoria_Leve.zip', 'r') as z:
    z.extractall('./extracted')

print("=== 02_estado_git_G.txt ===")
with open('./extracted/02_estado_git_G.txt', 'r', encoding='utf-8-sig') as f:
    print(f.read())

print("=== 01_inventario_sem_nodemodules.csv ===")
with open('./extracted/01_inventario_sem_nodemodules.csv', 'r', encoding='utf-8-sig') as f:
    print(f.read())

print("=== 03_integridade_duplicatas_G.csv ===")
with open('./extracted/03_integridade_duplicatas_G.csv', 'r', encoding='utf-8-sig') as f:
    print(f.read())

df04 = pd.read_csv('./extracted/04_comparacao_G_vs_Revisao.csv', encoding='utf-8-sig')
print("=== 04_comparacao_G_vs_Revisao.csv SUMMARY ===")
print("Total rows:", len(df04))
print(df04['Status'].value_counts(dropna=False))
print("\nFirst 40 rows of df04:")
print(df04.head(40).to_string())


```

Saída de código

```

=== 02_estado_git_G.txt ===
ALERTA CRITICO: Diretorio .git NAO encontrado na raiz de [DRIVE_ORIGEM]/picadeiro-fundacao

=== 01_inventario_sem_nodemodules.csv ===
"CaminhoRelativo","Tipo","Extensao","TamanhoBytes","UltimaEscrita","Oculto","SHA256"
"config","Diretorio","","0","2026-12-03 11:01:58","False",""
"data","Diretorio","","0","2026-12-03 11:01:58","False",""
"docs","Diretorio","","0","2026-12-03 11:01:58","False",""
"public","Diretorio","","0","2026-12-03 11:01:58","False",""
"scripts","Diretorio","","0","2026-12-03 11:01:58","False",""
"server","Diretorio","","0","2026-12-03 11:01:59","False",""
"test","Diretorio","","0","2026-12-03 11:01:59","False",""
"views","Diretorio","","0","2026-12-03 11:01:59","False",""
".env.example","Arquivo",".example","270","2026-12-02 01:27:28","False","EEC07614BC199C31EC447404FB6C01C28BFFF76CA9D68D906F49168FB0B57C43"
".gitignore","Arquivo",".gitignore","61","2026-12-01 08:19:32","False","7CC68C9435CD0DE06D83246406A2EBF8C40D9561529B83D73907001C033D1B48"
"package-lock.json","Arquivo",".json","32187","2026-12-01 08:19:37","False","D25F82FC346F3C2A004257F4F1426A9D5FF2F1B2F458FBB02C065DEEFF256CEF"
"package.json","Arquivo",".json","582","2026-12-01 08:19:40","False","F7DFB96C2A48C8B8CA12A7C7768062D3FACFA5CC3370E744051B3145EF26B861"
"README.md","Arquivo",".md","150","2026-12-01 08:20:22","False","098C4B79D72840CA3AA06A09F5B91B4519A68696A6D3A964A0D9F737368D0C3A"
"config\site.config.json","Arquivo",".json","264","2026-12-01 08:19:32","False","8269D66810AD86CD844650384F2EF638F22141E45FCB6C381D68C583F6C80F8B"
"data\.gitkeep","Arquivo",".gitkeep","0","2026-12-01 08:20:22","False","E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855"
"docs\FUNDACAO-ETAPA-1.md","Arquivo",".md","1029","2026-12-01 08:20:22","False","D5DB5D2BB2B382A31E3F452DD9DE1AEDFFB38E2A02E9520A398816DD17482270"
"public\css","Diretorio","","0","2026-12-03 11:01:58","False",""
"public\css\base.css","Arquivo",".css","364","2026-12-01 08:19:32","False","1E17517A44EB797E21A36DB1ECB14B83B95E8AB3C008D83F57009767B3E1A086"
"scripts\criar-admin.js","Arquivo",".js","1377","2026-12-01 08:19:32","False","217B39B23C63E9E507C55232AE85081C20C36715DF55985B8F953E3B75B15AA2"
"server\db","Diretorio","","0","2026-12-03 11:01:59","False",""
"server\app.js","Arquivo",".js","1565","2026-12-01 08:19:32","False","91AEDD4CEB6A3479F8DC2C3FD1D7AB09BC8264521CBAED7231A07C8C084A7A72"
"server\config.js","Arquivo",".js","2082","2026-12-02 01:26:34","False","98BB68B0B6BE2D499EFF0DFD8EF7519ABD5301BD615E0AE06EEA7CB0ED45395F"
"server\index.js","Arquivo",".js","497","2026-12-02 01:26:45","False","E81E6DFF8711C083EBE21F7EB439EE5F58EA010173C292A85932C570F3888784"
"server\db\admin.js","Arquivo",".js","1420","2026-12-01 08:19:32","False","654F73ECBA7273A3738EE7CFDAEA70FA4B6B73D1C015CE790F91501D55246769"
"server\db\index.js","Arquivo",".js","1677","2026-12-01 08:19:32","False","EB9E82E124D73514538C24D0722BE957DA13BEEC6DD17434FD3B6A2502BE172E"
"test\fundacao.test.js","Arquivo",".js","2616","2026-12-01 08:19:32","False","81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D"
"views\erro.ejs","Arquivo",".ejs","354","2026-12-01 08:19:32","False","4F3BF9D18418701934C3B3F1E63D45ABB9851136917172CD18F7FBB3F4AB6742"
"views\home.ejs","Arquivo",".ejs","607","2026-12-01 08:19:32","False","E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567"

=== 03_integridade_duplicatas_G.csv ===
"TipoOcorrencia","NomeArquivo","CaminhoRelativo","SHA256","TamanhoBytes","UltimaEscrita"
"Mesmo_Nome_Conteudo_Diferente","index.js","server\index.js","E81E6DFF8711C083EBE21F7EB439EE5F58EA010173C292A85932C570F3888784","497","2026-12-02 01:26:45"
"Mesmo_Nome_Conteudo_Diferente","index.js","server\db\index.js","EB9E82E124D73514538C24D0722BE957DA13BEEC6DD17434FD3B6A2502BE172E","1677","2026-12-01 08:19:32"

=== 04_comparacao_G_vs_Revisao.csv SUMMARY ===
Total rows: 859
Status
Ausente_em_G_Presente_em_Revisao    841
Exclusivo_em_G                       16
Divergente_G_vs_Revisao               2
Name: count, dtype: int64

First 40 rows of df04:
                                                                CaminhoRelativo                            Status                                                            Hash_G                                                      Hash_Revisao
0                                                                views\erro.ejs                    Exclusivo_em_G  4F3BF9D18418701934C3B3F1E63D45ABB9851136917172CD18F7FBB3F4AB6742                                                               NaN
1                                                             package-lock.json                    Exclusivo_em_G  D25F82FC346F3C2A004257F4F1426A9D5FF2F1B2F458FBB02C065DEEFF256CEF                                                               NaN
2                                                         test\fundacao.test.js                    Exclusivo_em_G  81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D                                                               NaN
3                                                            server\db\index.js                    Exclusivo_em_G  EB9E82E124D73514538C24D0722BE957DA13BEEC6DD17434FD3B6A2502BE172E                                                               NaN
4                                                                  package.json                    Exclusivo_em_G  F7DFB96C2A48C8B8CA12A7C7768062D3FACFA5CC3370E744051B3145EF26B861                                                               NaN
5                                                           public\css\base.css                    Exclusivo_em_G  1E17517A44EB797E21A36DB1ECB14B83B95E8AB3C008D83F57009767B3E1A086                                                               NaN
6                                                               server\index.js                    Exclusivo_em_G  E81E6DFF8711C083EBE21F7EB439EE5F58EA010173C292A85932C570F3888784                                                               NaN
7                                                       config\site.config.json                    Exclusivo_em_G  8269D66810AD86CD844650384F2EF638F22141E45FCB6C381D68C583F6C80F8B                                                               NaN
8                                                                  .env.example                    Exclusivo_em_G  EEC07614BC199C31EC447404FB6C01C28BFFF76CA9D68D906F49168FB0B57C43                                                               NaN
9                                                                 data\.gitkeep                    Exclusivo_em_G  E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855                                                               NaN
10                                                                   .gitignore           Divergente_G_vs_Revisao  7CC68C9435CD0DE06D83246406A2EBF8C40D9561529B83D73907001C033D1B48  FBFA58B3D83E1ECCEC58340362B7D3E49208E88FC19F8B9733EA60D35612D907
11                                                                server\app.js                    Exclusivo_em_G  91AEDD4CEB6A3479F8DC2C3FD1D7AB09BC8264521CBAED7231A07C8C084A7A72                                                               NaN
12                                                       scripts\criar-admin.js                    Exclusivo_em_G  217B39B23C63E9E507C55232AE85081C20C36715DF55985B8F953E3B75B15AA2                                                               NaN
13                                                           server\db\admin.js                    Exclusivo_em_G  654F73ECBA7273A3738EE7CFDAEA70FA4B6B73D1C015CE790F91501D55246769                                                               NaN
14                                                             server\config.js                    Exclusivo_em_G  98BB68B0B6BE2D499EFF0DFD8EF7519ABD5301BD615E0AE06EEA7CB0ED45395F                                                               NaN
15                                                                    README.md           Divergente_G_vs_Revisao  098C4B79D72840CA3AA06A09F5B91B4519A68696A6D3A964A0D9F737368D0C3A  6CD6293EC19BE3775C9C71EE44EEBFE73091FF1FF3ADBB438C8CAADD8C417847
16                                                               views\home.ejs                    Exclusivo_em_G  E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567                                                               NaN
17                                                     docs\FUNDACAO-ETAPA-1.md                    Exclusivo_em_G  D5DB5D2BB2B382A31E3F452DD9DE1AEDFFB38E2A02E9520A398816DD17482270                                                               NaN
18             picadeiro-fundacao\node_modules\better-sqlite3\lib\darwin-x64.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  2D7671F3E5D0F19E78EB88D6CD2547EC7554ACD3844942FA5A8FFF61FD8F9C93
19                      picadeiro-fundacao\node_modules\node-addon-api\index.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  AFBFA96B5C40C643828F212610129D2911095EFF1E86E63CCFE81658D6FE61D9
20                          picadeiro-fundacao\node_modules\has-symbols\LICENSE  Ausente_em_G_Presente_em_Revisao                                                               NaN  206C1ADCF206DC0031B11232F5B054EC5F1662407AB1CA415247921CAB2068AB
21                          picadeiro-fundacao\node_modules\bcryptjs\index.d.ts  Ausente_em_G_Presente_em_Revisao                                                               NaN  B887A4575DB46263F82D7BDE681BDC14526E4A2618A1172FEF4206C467752D8F
22                                         picadeiro-fundacao\data\picadeiro.db  Ausente_em_G_Presente_em_Revisao                                                               NaN  D99B08EF57568A4E7D09B93F3B69F059A27F56A388870AF0638E984BF481F9CD
23                        picadeiro-fundacao\node_modules\finalhandler\index.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  33FA315D18529F1269034AF21470CA384B4278330AFF6F6F64EA06DBCBAF3E15
24                         picadeiro-fundacao\node_modules\is-promise\index.mjs  Ausente_em_G_Presente_em_Revisao                                                               NaN  EB14F1576B0DA79DE5D41EB9142662E6C18F9C1D17F077816BBCDECD4D7D9906
25                                     picadeiro-fundacao\test\fundacao.test.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D
26              picadeiro-fundacao\node_modules\busboy\.github\workflows\ci.yml  Ausente_em_G_Presente_em_Revisao                                                               NaN  5C9C3871CBDED8303801B572EC8C873E61C4286E15470D57B758522A2A6083F0
27                                           picadeiro-fundacao\docs\ETAPA-3.md  Ausente_em_G_Presente_em_Revisao                                                               NaN  C87EA05E72D64B48A944263C852B3FEEF4D3A8E2ED18B5E191DCEDA4E9B22FD7
28  picadeiro-fundacao\node_modules\math-intrinsics\constants\maxArrayLength.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  0F267BD9824EBE59456BD6BC6BA41A541DDF0A92C6B3D18201DAEFD0CC40613E
29                     picadeiro-fundacao\node_modules\streamsearch\lib\sbmh.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  B12DA7985E18A80EB7467696FA496A9F38A3BE4DE0EABBDAEEBBCA57D48D698D
30   picadeiro-fundacao\node_modules\better-sqlite3\prebuilds\darwin-arm64.node  Ausente_em_G_Presente_em_Revisao                                                               NaN  C45FD39D66A36BB4683A78EC6395429AF0C4F0EBBBEEA64FFC36C3A2380A3E03
31                               picadeiro-fundacao\node_modules\fresh\index.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  7D1A55392C8DCDFFC22CD06B549B28CBD102A1761CFA6190EB81E37BAEF3D25A
32                      picadeiro-fundacao\node_modules\finalhandler\HISTORY.md  Ausente_em_G_Presente_em_Revisao                                                               NaN  B507C0DC37B8075F28A9DFC94C5A132054203A29137ECB6D3C289ED7C8FB06CD
33            picadeiro-fundacao\node_modules\iconv-lite\encodings\dbcs-data.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  17F52A22ED26A2FE1CFAB8164AD07152D60E6E38087E492E85EE4AEC249F1F2C
34                     picadeiro-fundacao\node_modules\gopd\.github\FUNDING.yml  Ausente_em_G_Presente_em_Revisao                                                               NaN  14A29231A020201285CEC832F4D4C90B7296BC45F9117E3F2A28C5E51A430CAE
35                        picadeiro-fundacao\node_modules\has-symbols\README.md  Ausente_em_G_Presente_em_Revisao                                                               NaN  A062B27EE12E84E310041D05D10D69AC2D7076CBA1FC698BAE8A4E40A15897EC
36                           picadeiro-fundacao\node_modules\debug\src\index.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  AA127FF1752B7D9C7415C5C7BB6994D9AA722B81BCBCAB4BD48316B013D23BF3
37              picadeiro-fundacao\node_modules\es-define-property\package.json  Ausente_em_G_Presente_em_Revisao                                                               NaN  3A2CB30DAE30A96705DCD9AA2D5FB190CF8200F27BADCCFA5A81A4374E5708B4
38            picadeiro-fundacao\node_modules\get-intrinsic\.github\FUNDING.yml  Ausente_em_G_Presente_em_Revisao                                                               NaN  24CAFAE83831C946115236F57F58E0D4797A3E7F6BCC8AD87B88A69D15A520C6
39                     picadeiro-fundacao\node_modules\math-intrinsics\round.js  Ausente_em_G_Presente_em_Revisao                                                               NaN  1D4794C5869D554732CDC82208F954DF348E4035F3CBD09AB758C553A207DC1E


```

Python

```

import pandas as pd

df01 = pd.read_csv('./extracted/01_inventario_sem_nodemodules.csv', encoding='utf-8-sig')
df04 = pd.read_csv('./extracted/04_comparacao_G_vs_Revisao.csv', encoding='utf-8-sig')

print("=== DF01 (G: without node_modules/.git) ===")
print(f"Total entries in df01: {len(df01)}")
print("Directories:", len(df01[df01['Tipo'] == 'Diretorio']))
print("Files:", len(df01[df01['Tipo'] == 'Arquivo']))
print("Total bytes in df01 files:", df01[df01['Tipo'] == 'Arquivo']['TamanhoBytes'].sum())

# Filter df04 to exclude picadeiro-fundacao\node_modules
rev_only = df04[df04['Status'] != 'Exclusivo_em_G'].copy()
rev_no_nm = rev_only[~rev_only['CaminhoRelativo'].str.contains(r'node_modules\\', regex=True, na=False)]
print(f"\n=== Revisao files excluding node_modules ({len(rev_no_nm)} files) ===")
for idx, row in rev_no_nm.sort_values('CaminhoRelativo').iterrows():
    print(f"{row['Status']:34s} | {row['CaminhoRelativo']:65s} | G:{str(row['Hash_G'])[:12]:12s} | Rev:{str(row['Hash_Revisao'])[:12]:12s}")


```

Saída de código

```

=== DF01 (G: without node_modules/.git) ===
Total entries in df01: 28
Directories: 10
Files: 18
Total bytes in df01 files: 47102

=== Revisao files excluding node_modules (77 files) ===
Divergente_G_vs_Revisao            | .gitignore                                                        | G:7CC68C9435CD | Rev:FBFA58B3D83E
Divergente_G_vs_Revisao            | README.md                                                         | G:098C4B79D728 | Rev:6CD6293EC19B
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\.gitignore                     | G:nan          | Rev:7E8D792C3581
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\server\config.js               | G:nan          | Rev:8DB747AE4B0E
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\server\routes\admin.js         | G:nan          | Rev:88D4796A7D59
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\test\configuracoes.test.js     | G:nan          | Rev:6AC292043474
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\views\admin\painel.ejs         | G:nan          | Rev:905A6AEBE531
Ausente_em_G_Presente_em_Revisao   | docs\BRIEFING-PRODUTO.md                                          | G:nan          | Rev:E35E81F18809
Ausente_em_G_Presente_em_Revisao   | docs\DECISOES-E-RESTRICOES.md                                     | G:nan          | Rev:DF9E1E8B90F6
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao-para-claude-20261202.zip                       | G:nan          | Rev:5B33A436CE5D
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao.zip                                            | G:nan          | Rev:540F585A6041
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\.env                                           | G:nan          | Rev:8AEE5E55147A
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\.env.example                                   | G:nan          | Rev:98EBF0E81493
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\.gitignore                                     | G:nan          | Rev:7E8D792C3581
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\.npmrc                                         | G:nan          | Rev:D3F1CE6DD232
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\README.md                                      | G:nan          | Rev:2B5383C79462
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\backup-home-20261202-085631\app.js             | G:nan          | Rev:3035C3C982DE
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\backup-home-20261202-085631\home.ejs           | G:nan          | Rev:E93079A9E629
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\config\admin.integrations.json                 | G:nan          | Rev:1C01A3EB7926
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\config\env.exemplo                             | G:nan          | Rev:F9F527F85ADB
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\config\site.config.json                        | G:nan          | Rev:7362785E8409
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\config\site.config.json.bak                    | G:nan          | Rev:0D505C1483A2
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\data\.gitkeep                                  | G:nan          | Rev:E3B0C44298FC
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\data\picadeiro.db                              | G:nan          | Rev:D99B08EF5756
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\data\uploads\6e6fb122-8f5d-4071-9412-8f323aa9822d.jpg | G:nan          | Rev:5F0FE9F54FFB
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\ETAPA-2.md                                | G:nan          | Rev:54BC9735665F
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\ETAPA-3.md                                | G:nan          | Rev:C87EA05E72D6
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\FUNDACAO-ETAPA-1.md                       | G:nan          | Rev:D423E3BDCF4D
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\desktop-com-cases.png | G:nan          | Rev:4EC9F37950BA
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\desktop-escuro.png | G:nan          | Rev:390122FD2098
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\desktop-vazio.png | G:nan          | Rev:BAE7EA681550
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\mobile-com-cases.png | G:nan          | Rev:728C5CF2C074
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\mobile-escuro.png | G:nan          | Rev:563797807E07
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\docs\referencias-visuais\claude\mobile-vazio.png | G:nan          | Rev:DA15A517D3BE
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\package-lock.json                              | G:nan          | Rev:96B3227F2281
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\package.json                                   | G:nan          | Rev:909A2FE8D029
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\public\css\admin.css                           | G:nan          | Rev:78A211D38B67
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\public\css\base.css                            | G:nan          | Rev:16329E4BA7E0
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\public\css\home.css                            | G:nan          | Rev:2977D454A8D1
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\public\js\admin-gallery.js                     | G:nan          | Rev:31D6A09414F1
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\public\js\home.js                              | G:nan          | Rev:B1BB347EC612
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\scripts\criar-admin.js                         | G:nan          | Rev:217B39B23C63
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\scripts\criar-env.js                           | G:nan          | Rev:741918DCB5B1
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\app.js                                  | G:nan          | Rev:ECB6225220F8
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\config.js                               | G:nan          | Rev:3D6FF8DA8F16
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\db\admin.js                             | G:nan          | Rev:654F73ECBA72
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\db\cases.js                             | G:nan          | Rev:C08E6474A226
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\db\index.js                             | G:nan          | Rev:16256292D3E4
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\db\midia.js                             | G:nan          | Rev:BE394D2CAC3D
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\index.js                                | G:nan          | Rev:65016F86D375
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\midia\arquivos.js                       | G:nan          | Rev:8D10148A6359
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\midia\upload.js                         | G:nan          | Rev:01C57A187657
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\routes\admin.js                         | G:nan          | Rev:22CA9D324F9C
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\security\ratelimit.js                   | G:nan          | Rev:01BEBA04E7E4
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\security\sessions.js                    | G:nan          | Rev:D5CE9A9AFA90
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\server\site.js                                 | G:nan          | Rev:41D4DAF32851
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\configuracoes.test.js                     | G:nan          | Rev:13C6296B0B50
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\etapa2.test.js                            | G:nan          | Rev:E6D6F06DC863
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\fundacao.test.js                          | G:nan          | Rev:81367DAD1DF2
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\home-integracao.test.js                   | G:nan          | Rev:8423844496D2
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\midia.test.js                             | G:nan          | Rev:1719AB1F2BFC
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\site.js                                   | G:nan          | Rev:75CE8B6F8E37
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\site.test.js                              | G:nan          | Rev:4D4EC6B97AD8
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\upload-route.test.js                      | G:nan          | Rev:44E0F66E4822
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\test\upload.test.js                            | G:nan          | Rev:A28AF381DB59
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\_fim.ejs                           | G:nan          | Rev:C29B8B0DA0EA
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\_topo.ejs                          | G:nan          | Rev:FE5632F3AA85
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\configuracoes.ejs                  | G:nan          | Rev:DFC293D09F9C
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\excluir.ejs                        | G:nan          | Rev:DACE691724FA
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\form.ejs                           | G:nan          | Rev:CF895B762B99
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\lista.ejs                          | G:nan          | Rev:63D7B7C40C72
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\login.ejs                          | G:nan          | Rev:3060006D2BF2
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\admin\painel.ejs                         | G:nan          | Rev:DE0636EB3222
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\erro.ejs                                 | G:nan          | Rev:4F3BF9D18418
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\home.ejs                                 | G:nan          | Rev:CB2396EB1D6D
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao\views\publico\case.ejs                         | G:nan          | Rev:231DA5800189
Ausente_em_G_Presente_em_Revisao   | t `n=== RESUMO DAS ALTERACOES ===                               | G:nan          | Rev:CA4AB198426C


```

Python

```

import pandas as pd

df01 = pd.read_csv('./extracted/01_inventario_sem_nodemodules.csv', encoding='utf-8-sig')
df04 = pd.read_csv('./extracted/04_comparacao_G_vs_Revisao.csv', encoding='utf-8-sig')

g_files = df01[df01['Tipo'] == 'Arquivo'].set_index('CaminhoRelativo')

rev_pf = df04[df04['CaminhoRelativo'].str.startswith('picadeiro-fundacao\\', na=False)].copy()
rev_pf['SubPath'] = rev_pf['CaminhoRelativo'].str.replace(r'^picadeiro-fundacao\\', '', regex=True)

print("=== COMPARING [DRIVE_ORIGEM]/picadeiro-fundacao (18 files) vs Revisao\\picadeiro-fundacao (excluding node_modules) ===")
for g_path, g_row in g_files.iterrows():
    match = rev_pf[rev_pf['SubPath'] == g_path]
    g_hash = g_row['SHA256']
    g_date = g_row['UltimaEscrita']
    g_size = g_row['TamanhoBytes']
    if len(match) > 0:
        r_hash = match.iloc[0]['Hash_Revisao']
        same = (g_hash == r_hash)
        status_str = "IDENTICO (SHA256 IGUAL)" if same else "DIFERENTE (SHA256 DISTINTO)"
        print(f"{g_path:30s} | {status_str:28s} | G_date: {g_date} | G_size: {g_size:6d} | G:{g_hash[:10]} vs Rev_pf:{r_hash[:10]}")
    else:
        print(f"{g_path:30s} | NAO EXISTE EM Rev\\pf       | G_date: {g_date} | G_size: {g_size:6d} | G:{g_hash[:10]}")

print("\n=== FILES IN Revisao ROOT (outside picadeiro-fundacao\\) ===")
rev_root = df04[~df04['CaminhoRelativo'].str.startswith('picadeiro-fundacao\\', na=False) & (df04['Status'] != 'Exclusivo_em_G')]
for idx, r in rev_root.iterrows():
    print(f"{r['Status']:34s} | {r['CaminhoRelativo']:60s} | Rev:{str(r['Hash_Revisao'])[:12]}")

print("\n=== COUNT OF node_modules IN Revisao\\picadeiro-fundacao ===")
nm_count = df04['CaminhoRelativo'].str.startswith('picadeiro-fundacao\\node_modules\\', na=False).sum()
print("node_modules files in Revisao\\picadeiro-fundacao:", nm_count)


```

Saída de código

```

=== COMPARING [DRIVE_ORIGEM]/picadeiro-fundacao (18 files) vs Revisao\picadeiro-fundacao (excluding node_modules) ===
.env.example                   | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-02 01:27:28 | G_size:    270 | G:EEC07614BC vs Rev_pf:98EBF0E814
.gitignore                     | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:     61 | G:7CC68C9435 vs Rev_pf:7E8D792C35
package-lock.json              | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:37 | G_size:  32187 | G:D25F82FC34 vs Rev_pf:96B3227F22
package.json                   | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:40 | G_size:    582 | G:F7DFB96C2A vs Rev_pf:909A2FE8D0
README.md                      | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:20:22 | G_size:    150 | G:098C4B79D7 vs Rev_pf:2B5383C794
config\site.config.json        | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:    264 | G:8269D66810 vs Rev_pf:7362785E84
data\.gitkeep                  | IDENTICO (SHA256 IGUAL)      | G_date: 2026-12-01 08:20:22 | G_size:      0 | G:E3B0C44298 vs Rev_pf:E3B0C44298
docs\FUNDACAO-ETAPA-1.md       | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:20:22 | G_size:   1029 | G:D5DB5D2BB2 vs Rev_pf:D423E3BDCF
public\css\base.css            | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:    364 | G:1E17517A44 vs Rev_pf:16329E4BA7
scripts\criar-admin.js         | IDENTICO (SHA256 IGUAL)      | G_date: 2026-12-01 08:19:32 | G_size:   1377 | G:217B39B23C vs Rev_pf:217B39B23C
server\app.js                  | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:   1565 | G:91AEDD4CEB vs Rev_pf:ECB6225220
server\config.js               | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-02 01:26:34 | G_size:   2082 | G:98BB68B0B6 vs Rev_pf:3D6FF8DA8F
server\index.js                | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-02 01:26:45 | G_size:    497 | G:E81E6DFF87 vs Rev_pf:65016F86D3
server\db\admin.js             | IDENTICO (SHA256 IGUAL)      | G_date: 2026-12-01 08:19:32 | G_size:   1420 | G:654F73ECBA vs Rev_pf:654F73ECBA
server\db\index.js             | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:   1677 | G:EB9E82E124 vs Rev_pf:16256292D3
test\fundacao.test.js          | IDENTICO (SHA256 IGUAL)      | G_date: 2026-12-01 08:19:32 | G_size:   2616 | G:81367DAD1D vs Rev_pf:81367DAD1D
views\erro.ejs                 | IDENTICO (SHA256 IGUAL)      | G_date: 2026-12-01 08:19:32 | G_size:    354 | G:4F3BF9D184 vs Rev_pf:4F3BF9D184
views\home.ejs                 | DIFERENTE (SHA256 DISTINTO)  | G_date: 2026-12-01 08:19:32 | G_size:    607 | G:E93079A9E6 vs Rev_pf:CB2396EB1D

=== FILES IN Revisao ROOT (outside picadeiro-fundacao\) ===
Divergente_G_vs_Revisao            | .gitignore                                                   | Rev:FBFA58B3D83E
Divergente_G_vs_Revisao            | README.md                                                    | Rev:6CD6293EC19B
Ausente_em_G_Presente_em_Revisao   | docs\BRIEFING-PRODUTO.md                                     | Rev:E35E81F18809
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\views\admin\painel.ejs    | Rev:905A6AEBE531
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\server\routes\admin.js    | Rev:88D4796A7D59
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao-para-claude-20261202.zip                  | Rev:5B33A436CE5D
Ausente_em_G_Presente_em_Revisao   | picadeiro-fundacao.zip                                       | Rev:540F585A6041
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\test\configuracoes.test.js | Rev:6AC292043474
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\.gitignore                | Rev:7E8D792C3581
Ausente_em_G_Presente_em_Revisao   | t `n=== RESUMO DAS ALTERACOES ===                          | Rev:CA4AB198426C
Ausente_em_G_Presente_em_Revisao   | docs\DECISOES-E-RESTRICOES.md                                | Rev:DF9E1E8B90F6
Ausente_em_G_Presente_em_Revisao   | backup-integracoes-20261202-101839\server\config.js          | Rev:8DB747AE4B0E

=== COUNT OF node_modules IN Revisao\picadeiro-fundacao ===
node_modules files in Revisao\picadeiro-fundacao: 766


```

Python

```

import pandas as pd

df01 = pd.read_csv('./extracted/01_inventario_sem_nodemodules.csv', encoding='utf-8-sig')
df04 = pd.read_csv('./extracted/04_comparacao_G_vs_Revisao.csv', encoding='utf-8-sig')

# Collect all hashes across G and Revisao (excluding node_modules)
all_records = []
for _, r in df01[df01['Tipo'] == 'Arquivo'].iterrows():
    all_records.append(('G:', r['CaminhoRelativo'], r['SHA256']))

for _, r in df04[df04['Status'] != 'Exclusivo_em_G'].iterrows():
    if 'node_modules\\' not in str(r['CaminhoRelativo']):
        all_records.append(('Revisao', r['CaminhoRelativo'], r['Hash_Revisao']))

hdf = pd.DataFrame(all_records, columns=['Fonte', 'Caminho', 'SHA256'])
print("=== EXACT HASH MATCHES ACROSS G: AND REVISAO ===")
for h, grp in hdf.groupby('SHA256'):
    if len(grp) > 1:
        print(f"\nSHA256: {h}")
        for _, row in grp.iterrows():
            print(f"  [{row['Fonte']:7s}] {row['Caminho']}")


```

Saída de código

```

=== EXACT HASH MATCHES ACROSS G: AND REVISAO ===

SHA256: 217B39B23C63E9E507C55232AE85081C20C36715DF55985B8F953E3B75B15AA2
  [G:     ] scripts\criar-admin.js
  [Revisao] picadeiro-fundacao\scripts\criar-admin.js

SHA256: 4F3BF9D18418701934C3B3F1E63D45ABB9851136917172CD18F7FBB3F4AB6742
  [G:     ] views\erro.ejs
  [Revisao] picadeiro-fundacao\views\erro.ejs

SHA256: 654F73ECBA7273A3738EE7CFDAEA70FA4B6B73D1C015CE790F91501D55246769
  [G:     ] server\db\admin.js
  [Revisao] picadeiro-fundacao\server\db\admin.js

SHA256: 7E8D792C3581843305B2E2E82369BC0BC767CAC95BB9B14D28A4A5BC45A62CE7
  [Revisao] backup-integracoes-20261202-101839\.gitignore
  [Revisao] picadeiro-fundacao\.gitignore

SHA256: 81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D
  [G:     ] test\fundacao.test.js
  [Revisao] picadeiro-fundacao\test\fundacao.test.js

SHA256: E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855
  [G:     ] data\.gitkeep
  [Revisao] picadeiro-fundacao\data\.gitkeep

SHA256: E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567
  [G:     ] views\home.ejs
  [Revisao] picadeiro-fundacao\backup-home-20261202-085631\home.ejs


```

Python

```

import pandas as pd

df01 = pd.read_csv('./extracted/01_inventario_sem_nodemodules.csv', encoding='utf-8-sig')
df04 = pd.read_csv('./extracted/04_comparacao_G_vs_Revisao.csv', encoding='utf-8-sig')

# Build unified classification table for all 95 project files (excluding node_modules)
rows = []

# 1. All 18 files in G:
for _, r in df01[df01['Tipo'] == 'Arquivo'].iterrows():
    path = r['CaminhoRelativo']
    sha = r['SHA256']
    size = r['TamanhoBytes']
    dt = r['UltimaEscrita']

    # Check relationship with Revisao\picadeiro-fundacao
    rev_sub = df04[df04['CaminhoRelativo'] == f"picadeiro-fundacao\\{path}"]
    if len(rev_sub) > 0:
        r_sha = rev_sub.iloc[0]['Hash_Revisao']
        rel = "Identico em Revisao\\picadeiro-fundacao" if r_sha == sha else f"Divergente de Revisao\\picadeiro-fundacao ({r_sha[:12]})"
    else:
        rel = "Exclusivo em G:"

    cat = "1. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3)"
    if path == "config\\site.config.json":
        cat = "3. Avaliar antes de publicar (Comparar Etapa 1 vs Etapa 3)"
    rows.append({
        "Origem": "[DRIVE_ORIGEM]/.../picadeiro-fundacao",
        "CaminhoRelativo": path,
        "TamanhoBytes": size,
        "UltimaEscrita_G": dt,
        "SHA256": sha,
        "Relacao_Entre_Copias": rel,
        "Categoria_Publicacao": cat
    })

# 2. All 77 non-node_modules files in Revisao
rev_no_nm = df04[(df04['Status'] != 'Exclusivo_em_G') & (~df04['CaminhoRelativo'].str.contains(r'node_modules\\', regex=True, na=False))].copy()

for _, r in rev_no_nm.iterrows():
    cpath = r['CaminhoRelativo']
    r_sha = r['Hash_Revisao']

    # Determine category
    if cpath.endswith('.env') or 'admin.integrations.json' in cpath:
        cat = "2. MANTER EXCLUSIVAMENTE LOCAL (Credenciais / APIs Privadas)"
    elif 'picadeiro.db' in cpath or 'uploads\\' in cpath or cpath.endswith('.bak') or 'site.config.json' in cpath:
        cat = "3. Preservar localmente e avaliar/sanitizar antes de publicar"
    elif 'backup-' in cpath or cpath.endswith('.zip') or 'RESUMO DAS ALTERACOES' in cpath:
        cat = "4. Material historico / Snapshot / Artefato (Decidir estrutura)"
    else:
        cat = "1. Publicar no GitHub (Apos reconciliacao G: vs Revisao)"

    # Check relation
    sub = cpath.replace('picadeiro-fundacao\\', '') if cpath.startswith('picadeiro-fundacao\\') else None
    g_match = df01[(df01['Tipo'] == 'Arquivo') & (df01['CaminhoRelativo'] == sub)] if sub else pd.DataFrame()
    if len(g_match) > 0:
        g_sha = g_match.iloc[0]['SHA256']
        rel = "Identico a G:" if g_sha == r_sha else f"Versao evoluida/diferente de G: ({g_sha[:12]})"
    elif r_sha == "E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567":
        rel = "SHA256 IDENTICO ao views\\home.ejs atual de G:! (Prova de ancestralidade)"
    else:
        rel = "Presente apenas em C:\\...\\portfolio-picadeiro-revisao"

    rows.append({
        "Origem": "C:\\...\\portfolio-picadeiro-revisao",
        "CaminhoRelativo": cpath,
        "TamanhoBytes": "",
        "UltimaEscrita_G": "",
        "SHA256": r_sha,
        "Relacao_Entre_Copias": rel,
        "Categoria_Publicacao": cat
    })

out_df = pd.DataFrame(rows)
out_df.to_csv('Matriz_Completa_Auditoria_Picadeiro.csv', index=False, encoding='utf-8-sig')
print("Saved Matriz_Completa_Auditoria_Picadeiro.csv with", len(out_df), "rows.")
print(out_df['Categoria_Publicacao'].value_counts())


```

Saída de código

```

Saved Matriz_Completa_Auditoria_Picadeiro.csv with 95 rows.
Categoria_Publicacao
1. Publicar no GitHub (Apos reconciliacao G: vs Revisao)                 61
1. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3)    17
4. Material historico / Snapshot / Artefato (Decidir estrutura)          10
3. Preservar localmente e avaliar/sanitizar antes de publicar             4
2. MANTER EXCLUSIVAMENTE LOCAL (Credenciais / APIs Privadas)              2
3. Avaliar antes de publicar (Comparar Etapa 1 vs Etapa 3)                1
Name: count, dtype: int64


```

Seu arquivo CSV consolidado com os hashes SHA-256 e a classificação individual de todos os 95 arquivos do projeto está pronto:

![Ícone do app CSV][image1]

Matriz\_Completa\_Auditoria\_Picadeiro

Exportar

|  | A | B | C | D | E | F | G |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **1** | Origem | CaminhoRelativo | TamanhoBytes | UltimaEscrita\_G | SHA256 | Relacao\_Entre\_Copias | Categoria\_Publicacao |
| **2** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | .env.example | 270 | 2026-12-02 1:27:28 | EEC07614BC199C31EC447404FB6C01C28BFFF76CA9D68D906F49168FB0B57C43 | Divergente de Revisao\\picadeiro-fundacao (98EBF0E81493) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **3** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | .gitignore | 61 | 2026-12-01 8:19:32 | 7CC68C9435CD0DE06D83246406A2EBF8C40D9561529B83D73907001C033D1B48 | Divergente de Revisao\\picadeiro-fundacao (7E8D792C3581) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **4** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | package-lock.json | 32187 | 2026-12-01 8:19:37 | D25F82FC346F3C2A004257F4F1426A9D5FF2F1B2F458FBB02C065DEEFF256CEF | Divergente de Revisao\\picadeiro-fundacao (96B3227F2281) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **5** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | package.json | 582 | 2026-12-01 8:19:40 | F7DFB96C2A48C8B8CA12A7C7768062D3FACFA5CC3370E744051B3145EF26B861 | Divergente de Revisao\\picadeiro-fundacao (909A2FE8D029) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **6** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | README.md | 150 | 2026-12-01 8:20:22 | 098C4B79D72840CA3AA06A09F5B91B4519A68696A6D3A964A0D9F737368D0C3A | Divergente de Revisao\\picadeiro-fundacao (2B5383C79462) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **7** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | config\\site.config.json | 264 | 2026-12-01 8:19:32 | 8269D66810AD86CD844650384F2EF638F22141E45FCB6C381D68C583F6C80F8B | Divergente de Revisao\\picadeiro-fundacao (7362785E8409) | 3\. Avaliar antes de publicar (Comparar Etapa 1 vs Etapa 3\) |
| **8** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | data\\.gitkeep | 0 | 2026-12-01 8:20:22 | E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855 | Identico em Revisao\\picadeiro-fundacao | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **9** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | docs\\FUNDACAO-ETAPA-1.md | 1029 | 2026-12-01 8:20:22 | D5DB5D2BB2B382A31E3F452DD9DE1AEDFFB38E2A02E9520A398816DD17482270 | Divergente de Revisao\\picadeiro-fundacao (D423E3BDCF4D) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **10** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | public\\css\\base.css | 364 | 2026-12-01 8:19:32 | 1E17517A44EB797E21A36DB1ECB14B83B95E8AB3C008D83F57009767B3E1A086 | Divergente de Revisao\\picadeiro-fundacao (16329E4BA7E0) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **11** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | scripts\\criar-admin.js | 1377 | 2026-12-01 8:19:32 | 217B39B23C63E9E507C55232AE85081C20C36715DF55985B8F953E3B75B15AA2 | Identico em Revisao\\picadeiro-fundacao | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **12** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | server\\app.js | 1565 | 2026-12-01 8:19:32 | 91AEDD4CEB6A3479F8DC2C3FD1D7AB09BC8264521CBAED7231A07C8C084A7A72 | Divergente de Revisao\\picadeiro-fundacao (ECB6225220F8) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **13** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | server\\config.js | 2082 | 2026-12-02 1:26:34 | 98BB68B0B6BE2D499EFF0DFD8EF7519ABD5301BD615E0AE06EEA7CB0ED45395F | Divergente de Revisao\\picadeiro-fundacao (3D6FF8DA8F16) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **14** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | server\\index.js | 497 | 2026-12-02 1:26:45 | E81E6DFF8711C083EBE21F7EB439EE5F58EA010173C292A85932C570F3888784 | Divergente de Revisao\\picadeiro-fundacao (65016F86D375) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **15** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | server\\db\\admin.js | 1420 | 2026-12-01 8:19:32 | 654F73ECBA7273A3738EE7CFDAEA70FA4B6B73D1C015CE790F91501D55246769 | Identico em Revisao\\picadeiro-fundacao | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **16** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | server\\db\\index.js | 1677 | 2026-12-01 8:19:32 | EB9E82E124D73514538C24D0722BE957DA13BEEC6DD17434FD3B6A2502BE172E | Divergente de Revisao\\picadeiro-fundacao (16256292D3E4) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **17** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | test\\fundacao.test.js | 2616 | 2026-12-01 8:19:32 | 81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D | Identico em Revisao\\picadeiro-fundacao | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **18** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | views\\erro.ejs | 354 | 2026-12-01 8:19:32 | 4F3BF9D18418701934C3B3F1E63D45ABB9851136917172CD18F7FBB3F4AB6742 | Identico em Revisao\\picadeiro-fundacao | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **19** | [DRIVE_ORIGEM]/.../picadeiro-fundacao | views\\home.ejs | 607 | 2026-12-01 8:19:32 | E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567 | Divergente de Revisao\\picadeiro-fundacao (CB2396EB1D6D) | 1\. Publicar no GitHub (Preservar versao G: / Reconciliar com Etapa 3\) |
| **20** | C:\\...\\portfolio-picadeiro-revisao | .gitignore |  |  | FBFA58B3D83E1ECCEC58340362B7D3E49208E88FC19F8B9733EA60D35612D907 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **21** | C:\\...\\portfolio-picadeiro-revisao | README.md |  |  | 6CD6293EC19BE3775C9C71EE44EEBFE73091FF1FF3ADBB438C8CAADD8C417847 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **22** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\data\\picadeiro.db |  |  | D99B08EF57568A4E7D09B93F3B69F059A27F56A388870AF0638E984BF481F9CD | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 3\. Preservar localmente e avaliar/sanitizar antes de publicar |
| **23** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\fundacao.test.js |  |  | 81367DAD1DF2F65F55A9FE436D29517B2EE5DA2207AF66B74DF9A9102C62F64D | Identico a G: | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **24** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\ETAPA-3.md |  |  | C87EA05E72D64B48A944263C852B3FEEF4D3A8E2ED18B5E191DCEDA4E9B22FD7 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **25** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\app.js |  |  | ECB6225220F808836A62B51043BA7096A602414BE65F9B1139C0866793EF0230 | Versao evoluida/diferente de G: (91AEDD4CEB6A) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **26** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\db\\admin.js |  |  | 654F73ECBA7273A3738EE7CFDAEA70FA4B6B73D1C015CE790F91501D55246769 | Identico a G: | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **27** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\etapa2.test.js |  |  | E6D6F06DC8631FED33336037A5666893BC2153B5589F540E5F6CC3F76A19C8FD | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **28** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\config\\site.config.json |  |  | 7362785E8409F226640AAC8E5A74DF5DDD69F08C43802EB1CD8B7375FA5F0276 | Versao evoluida/diferente de G: (8269D66810AD) | 3\. Preservar localmente e avaliar/sanitizar antes de publicar |
| **29** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\home-integracao.test.js |  |  | 8423844496D2FDAA9C944DD2635221061F83E17F530078901958DA6DB4F349B3 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **30** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\package.json |  |  | 909A2FE8D0297592AF418B0E09E8EC00917049B08ADD8E84B2583DD8731E730B | Versao evoluida/diferente de G: (F7DFB96C2A48) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **31** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\data\\.gitkeep |  |  | E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855 | Identico a G: | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **32** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\public\\css\\home.css |  |  | 2977D454A8D183E34B941DC431574C06184F89BEB751299D2F277D4631B92330 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **33** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\erro.ejs |  |  | 4F3BF9D18418701934C3B3F1E63D45ABB9851136917172CD18F7FBB3F4AB6742 | Identico a G: | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **34** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\configuracoes.test.js |  |  | 13C6296B0B503AE2CC0D29BD3B469D1A37B4A2888A95881D7DBFF02D5B67E960 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **35** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\midia.test.js |  |  | 1719AB1F2BFCA213B28968BB955961E6E9868D8BE5AA9BF5ADE926DCFE18300A | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **36** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\lista.ejs |  |  | 63D7B7C40C72518E5232AB92907C60D62AB4DB343593E091852E852C51A2939F | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **37** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\ETAPA-2.md |  |  | 54BC9735665F54DD9D94D7E7E70D5F9764D7FA75E349CE7156AE8B51DDBEE919 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **38** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\midia\\arquivos.js |  |  | 8D10148A6359F561D6A7676649BAF5F0E441FCF09FD8ED0148DC9516FBD4B158 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **39** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\painel.ejs |  |  | DE0636EB322272D8113B9CB6EB83D8107C45F1806E5E4EDCFB1640B875BCD48A | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **40** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\routes\\admin.js |  |  | 22CA9D324F9C4A28FA2FA2ED5BB86F949AE6C74C5161FC8C797E8F565F3683CE | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **41** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\public\\css\\base.css |  |  | 16329E4BA7E0096F568E652D9D69C64DC8FC1B22B6604D35D1AA9C084A6588A5 | Versao evoluida/diferente de G: (1E17517A44EB) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **42** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\\_fim.ejs |  |  | C29B8B0DA0EA514E63E3CD6844B09E324C1FD79A319C62AB0D9E2965F5508FB3 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **43** | C:\\...\\portfolio-picadeiro-revisao | docs\\BRIEFING-PRODUTO.md |  |  | E35E81F18809D10B16FE14D8106909E2AC54E6FA2E80BFD5F58681AFA3A2B13B | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **44** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\public\\js\\admin-gallery.js |  |  | 31D6A09414F17BDF2AA380839F4547E2AD8668EC8A11CCC25790DF0390D12393 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **45** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\public\\js\\home.js |  |  | B1BB347EC6127DC48CE9D08C79EA448A30027DECEE665312313C6CF2A2C74EE6 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **46** | C:\\...\\portfolio-picadeiro-revisao | backup-integracoes-20261202-101839\\views\\admin\\painel.ejs |  |  | 905A6AEBE531AF699B03AA6488A1D435BD9BA02A6E6AB2FB146C3FFBB21B17FE | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **47** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\scripts\\criar-env.js |  |  | 741918DCB5B16A8E3B807DE05674F7EF72B69B198AFC0E055366968183881B23 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **48** | C:\\...\\portfolio-picadeiro-revisao | backup-integracoes-20261202-101839\\server\\routes\\admin.js |  |  | 88D4796A7D59874781A231B7E561896E0F5BB0319DC5B434223911C297CFF146 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **49** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\index.js |  |  | 65016F86D3756FEBEEA28572A5A0CBDD456B32A729023A0DC62D2D2CA254633E | Versao evoluida/diferente de G: (E81E6DFF8711) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **50** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao-para-claude-20261202.zip |  |  | 5B33A436CE5D46E4889956227BA42477D797E1E22887D251152C77BA2294318E | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **51** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\upload-route.test.js |  |  | 44E0F66E482296802DCDBEB4BD329B290EC083E6F55308FCB9AFD92EEE14AEB8 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **52** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\scripts\\criar-admin.js |  |  | 217B39B23C63E9E507C55232AE85081C20C36715DF55985B8F953E3B75B15AA2 | Identico a G: | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **53** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\db\\midia.js |  |  | BE394D2CAC3D55042B311D646EA5D3949DBA899667181D7BB76BEAE9FD3C0464 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **54** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao.zip |  |  | 540F585A604162A8E1A7A2991D371838FE2B0B6BF952E885561A2C3B4F626400 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **55** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\data\\uploads\\6e6fb122-8f5d-4071-9412-8f323aa9822d.jpg |  |  | 5F0FE9F54FFBF6876ADCFABEF4EA57E44A90A77476CAC4D368438B0F8537346B | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 3\. Preservar localmente e avaliar/sanitizar antes de publicar |
| **56** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\config.js |  |  | 3D6FF8DA8F167DFFA6BE64C34B6BAE9C3CD86DAEA503DA5ACD52DF13CD3202BD | Versao evoluida/diferente de G: (98BB68B0B6BE) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **57** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\desktop-escuro.png |  |  | 390122FD2098CF4AD73DA9016FF541360A2A1CA9DAFBC765AE7EC0703A61F1EF | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **58** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\home.ejs |  |  | CB2396EB1D6DCDAB932FF37BC6F16D4B78166999A46F4A5F3EF1B7077B822184 | Versao evoluida/diferente de G: (E93079A9E629) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **59** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\upload.test.js |  |  | A28AF381DB598FD7B26E28180E716CE27522D407AD3F45FDDD8FAB75E18DC030 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **60** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\security\\sessions.js |  |  | D5CE9A9AFA904F5A37C26DD77A7D4F63D9E47E16A5B7DE1AF6A7FF12067DC420 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **61** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\configuracoes.ejs |  |  | DFC293D09F9CB5288C31ADEC76B955003AA286F7875CAA419ECEEE3414038C99 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **62** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\login.ejs |  |  | 3060006D2BF25A147E0FC819D28EB0469D27E0A57D6D928E13ACFAC8B0E7E3A5 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **63** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\FUNDACAO-ETAPA-1.md |  |  | D423E3BDCF4DCEACFF1ED2FE53AD5299D66D4ABA644C35C8C1BC4BDF638B4209 | Versao evoluida/diferente de G: (D5DB5D2BB2B3) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **64** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\mobile-com-cases.png |  |  | 728C5CF2C074D423595FE0F727B4E90B61FC12C81FDBD90074D16900F0CF6730 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **65** | C:\\...\\portfolio-picadeiro-revisao | backup-integracoes-20261202-101839\\test\\configuracoes.test.js |  |  | 6AC2920434745E76884EE3107034172B937FCDD78F448E14EBB929F1A094B4A5 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **66** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\site.js |  |  | 75CE8B6F8E371B1372B4AF427A4CEC6A489D9733208090695225AD45B21FF24F | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **67** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\test\\site.test.js |  |  | 4D4EC6B97AD8B09D162B9588EBF4D8406CC5CC31EF11A474A2D9F0AEC42DE465 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **68** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\site.js |  |  | 41D4DAF328515576045AD6D5558AC3E34BC231C0286D974803B08AD330ACC093 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **69** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\desktop-com-cases.png |  |  | 4EC9F37950BAAB4571C6D1C966C184766003FF42B9F4AC2577098567FBBD8B84 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **70** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\.npmrc |  |  | D3F1CE6DD232AE733D8618A28E266A302FAD70A115F3D4D25F4625E509A4EA90 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **71** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\security\\ratelimit.js |  |  | 01BEBA04E7E4D594EEA647B65BF5B5FA4EAF63304710B3860D3F4642A24A8344 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **72** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\publico\\case.ejs |  |  | 231DA58001899D7E25CA10B5872A048D557E21A25AC433F12F3AB214EFF2D7D1 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **73** | C:\\...\\portfolio-picadeiro-revisao | backup-integracoes-20261202-101839\\.gitignore |  |  | 7E8D792C3581843305B2E2E82369BC0BC767CAC95BB9B14D28A4A5BC45A62CE7 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **74** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\mobile-escuro.png |  |  | 563797807E076D9ADC920EA4DF1C3D440E3F7D4C0BC8A2F0788B2D2B4110C454 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **75** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\config\\env.exemplo |  |  | F9F527F85ADBC17FBC7846F8E370489DB45DB0392DDDD5E8AD805108194CFABA | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **76** | C:\\...\\portfolio-picadeiro-revisao | t \`n=== RESUMO DAS ALTERACOES \=== |  |  | CA4AB198426C97DA2A4413E9262D3427A378253D69903DBE7BC0DA6703704E89 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **77** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\.env |  |  | 8AEE5E55147A5C466ACE9BFAE0526288680E22600C773E81210BD5E2CD7B0FBB | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 2\. MANTER EXCLUSIVAMENTE LOCAL (Credenciais / APIs Privadas) |
| **78** | C:\\...\\portfolio-picadeiro-revisao | docs\\DECISOES-E-RESTRICOES.md |  |  | DF9E1E8B90F6CB36AB4AF666666A0FCDDA7A0F9C38000AE2232FE21F40C245F0 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **79** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\db\\cases.js |  |  | C08E6474A2263B679B8B18717DBA1631CCD475DF6BD8BA8D23EFC8A32E3816AF | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **80** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\config\\admin.integrations.json |  |  | 1C01A3EB79268EB6662EECE3B37D725F3177C210BE7873C49D1DCC4CC10CE8FF | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 2\. MANTER EXCLUSIVAMENTE LOCAL (Credenciais / APIs Privadas) |
| **81** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\midia\\upload.js |  |  | 01C57A187657D31331017A5A1007341DE4D2FD2200B7B26EBDD9FA9F93A1B775 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **82** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\mobile-vazio.png |  |  | DA15A517D3BE8AE62FE74A0EA4C9D91C578D84463B460CD087C8F07FF4B60B33 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **83** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\form.ejs |  |  | CF895B762B99410D66279FA82B491AD3CB2740BE7A5EF0BEA47F832C461E5258 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **84** | C:\\...\\portfolio-picadeiro-revisao | backup-integracoes-20261202-101839\\server\\config.js |  |  | 8DB747AE4B0E8A3DC7E2E6540E6352789944A1A92A0A2906861715F31D863867 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **85** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\excluir.ejs |  |  | DACE691724FA7D0F0E44188EBAEEB4630662E2F510A3089ADED05BC8A2C22EC8 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **86** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\backup-home-20261202-085631\\app.js |  |  | 3035C3C982DE540C9E5F4CB36824A3DADCBAA74D2580AB8C760F7DEAE900D408 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **87** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\views\\admin\\\_topo.ejs |  |  | FE5632F3AA852F61F9C383FA4E403FCE1D2E015EC792869486E31A75DA9468C0 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **88** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\.env.example |  |  | 98EBF0E814936DFF1AE866938168F36690B14AE0A8DF67B89954A2665CAFEE67 | Versao evoluida/diferente de G: (EEC07614BC19) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **89** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\backup-home-20261202-085631\\home.ejs |  |  | E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567 | SHA256 IDENTICO ao views\\home.ejs atual de G:\! (Prova de ancestralidade) | 4\. Material historico / Snapshot / Artefato (Decidir estrutura) |
| **90** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\package-lock.json |  |  | 96B3227F228192EE9C13E7B5F69440F6DA2D939F1FBAD5ADA59AEB30C62D779D | Versao evoluida/diferente de G: (D25F82FC346F) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **91** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\config\\site.config.json.bak |  |  | 0D505C1483A2396699BB7ABCB686AEC0C36A4F0B019E9E58607678B7DBF7A6DB | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 3\. Preservar localmente e avaliar/sanitizar antes de publicar |
| **92** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\server\\db\\index.js |  |  | 16256292D3E447C4B9B8DC3ACDAF181A328376DDBA5970396707DF37D6F4A802 | Versao evoluida/diferente de G: (EB9E82E124D7) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **93** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\README.md |  |  | 2B5383C79462E71C1E92779D1CC01CE49BF747A5C365E83719A62565BCF733DC | Versao evoluida/diferente de G: (098C4B79D728) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **94** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\public\\css\\admin.css |  |  | 78A211D38B67972A9A408F94A648EA79EB6BCD5BAE8FD17B280225BEF35A2666 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **95** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\docs\\referencias-visuais\\claude\\desktop-vazio.png |  |  | BAE7EA68155012B11A723DCC2BF5201B12ABE5C956D20488CDFD0C0A36F59F40 | Presente apenas em C:\\...\\portfolio-picadeiro-revisao | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |
| **96** | C:\\...\\portfolio-picadeiro-revisao | picadeiro-fundacao\\.gitignore |  |  | 7E8D792C3581843305B2E2E82369BC0BC767CAC95BB9B14D28A4A5BC45A62CE7 | Versao evoluida/diferente de G: (7CC68C9435CD) | 1\. Publicar no GitHub (Apos reconciliacao G: vs Revisao) |

## **Descoberta Crítica da Auditoria Forense (Evidência Real de Hashes e Datas)**

A inspeção cruzada dos 4 relatórios de Pacote\_Auditoria\_Leve.zip
evitou o que seria uma **perda massiva de código e histórico** se publicássemos apenas G: diretamente sobre o GitHub. Eis o diagnóstico técnico provado matematicamente pelos hashes SHA-256:

1. **A pasta** [DRIVE_ORIGEM]/picadeiro-fundacao **NÃO possui** .git e contém **exatamente 18 arquivos e 10 pastas (47.102 bytes / \~46 KB no total)**. Não há node\_modules, nem .env, nem banco SQLite em G:.
2. G: **corresponde estruturalmente apenas à Etapa 1 (**docs\\FUNDACAO-ETAPA-1.md**)**, com 15 arquivos gravados em 01/12/2026 08:19–08:20 e **apenas 3 arquivos editados na madrugada de** 02/12/2026 **(**01:26–01:27**)**:
   * server\\config.js (02/12/2026 01:26:34)
   * server\\index.js (02/12/2026 01:26:45)
   * .env.example (02/12/2026 01:27:28)
3. **Prova Forense Irrefutável de Linhagem Cronológica (**SHA-256 **idêntico):**
   * O arquivo views\\home.ejs atualmente ativo em G: tem o hash E93079A9E629F5FACBCFC2C4A13AD148D0D14283F06F88D752C66C0923364567.
   * Esse **exato mesmo hash bit-a-bit** está guardado dentro da pasta de backup picadeiro-fundacao\\backup-home-20261202-085631\\home.ejs (criada às **08h56 de 02/12/2026**) lá em C:\\Users\\gabriel.andreoli\\portfolio-picadeiro-revisao, enquanto o picadeiro-fundacao\\views\\home.ejs dessa pasta revisao já avançou para uma versão nova (CB2396EB1D6D...).
4. **Onde estão as Etapas 2 e 3 completas:**
   * A pasta C:\\Users\\gabriel.andreoli\\portfolio-picadeiro-revisao é um **repositório Git aninhado (monorepo/envelope)** cuja aplicação real vive na subpasta picadeiro-fundacao\\ (com **65 arquivos de projeto** \+ 766 arquivos em node\_modules\\, além de 12 arquivos na raiz externa da revisão, incluindo docs\\BRIEFING-PRODUTO.md, docs\\DECISOES-E-RESTRICOES.md, backup-integracoes-20261202-101839\\ e 2 arquivos .zip).
   * É dentro de C:\\Users\\gabriel.andreoli\\portfolio-picadeiro-revisao\\picadeiro-fundacao que estão docs\\ETAPA-2.md, docs\\ETAPA-3.md, todo o painel administrativo (views\\admin\\\*), rotas (server\\routes\\admin.js), segurança (server\\security\\\*), galeria/upload de mídia (server\\midia\\\*, server\\db\\midia.js, server\\db\\cases.js), 9 arquivos de teste automatizado (test\\\*), screenshots do Claude (docs\\referencias-visuais\\claude\\\*), o banco SQLite (data\\picadeiro.db) e os arquivos sensíveis (.env e config\\admin.integrations.json).

**Conclusão de Governança:** Seguindo sua regra de **tratar** G: **como referência principal sem descartar nem presumir nada sem evidências**, **não** descartaremos os 13 arquivos de G: que diferem da pasta revisao (especialmente os 3 editados às 01:26–01:27 de 02/12). Faremos um diff cirúrgico linha a linha entre G: e revisao\\picadeiro-fundacao para garantir que qualquer ajuste exclusivo feito em G: seja preservado junto com todas as funcionalidades das Etapas 2 e 3\!

## **1\. Relatório de Inventário Integral (**G: **vs.** Revisão**)**

### **1.1. Estado Real de** [DRIVE_ORIGEM]/.../picadeiro-fundacao

* **Estado do Git (Frente D):** **Sem repositório Git (**.git **ausente).** Nenhum histórico de commits, branch ou worktree existe dentro de G:. Conforme regra obrigatória, nenhum git init ou reconstrução artificial será executado ali.
* **Volumetria Total em** G:**:** **10 diretórios** e **18 arquivos** visíveis (**0 arquivos ocultos de sistema**, **0** node\_modules, **0** .env), somando exatos **47.102 bytes (46,0 KB)**.

| Caminho Relativo em G: | Bytes | Última Escrita (G:) | SHA-256 (12 primeiros hex) | Status frente a Revisão\\picadeiro-fundacao\\ |
| :---- | :---- | :---- | :---- | :---- |
| .env.example | 270 | 2026-12-02 01:27:28 | EEC07614BC19 | **Divergente** (Revisão: 98EBF0E81493) |
| .gitignore | 61 | 2026-12-01 08:19:32 | 7CC68C9435CD | **Divergente** (Revisão: 7E8D792C3581) |
| package.json | 582 | 2026-12-01 08:19:40 | F7DFB96C2A48 | **Divergente** (Revisão: 909A2FE8D029) |
| package-lock.json | 32.187 | 2026-12-01 08:19:37 | D25F82FC346F | **Divergente** (Revisão: 96B3227F2281) |
| README.md | 150 | 2026-12-01 08:20:22 | 098C4B79D728 | **Divergente** (Revisão: 2B5383C79462) |
| config\\site.config.json | 264 | 2026-12-01 08:19:32 | 8269D66810AD | **Divergente** (Revisão: 7362785E8409) |
| data\\.gitkeep | 0 | 2026-12-01 08:20:22 | E3B0C44298FC | **Idêntico** |
| docs\\FUNDACAO-ETAPA-1.md | 1.029 | 2026-12-01 08:20:22 | D5DB5D2BB2B3 | **Divergente** (Revisão: D423E3BDCF4D) |
| public\\css\\base.css | 364 | 2026-12-01 08:19:32 | 1E17517A44EB | **Divergente** (Revisão: 16329E4BA7E0) |
| scripts\\criar-admin.js | 1.377 | 2026-12-01 08:19:32 | 217B39B23C63 | **Idêntico** |
| server\\app.js | 1.565 | 2026-12-01 08:19:32 | 91AEDD4CEB6A | **Divergente** (Revisão: ECB6225220F8) |
| server\\config.js | 2.082 | 2026-12-02 01:26:34 | 98BB68B0B6BE | **Divergente** (Revisão: 3D6FF8DA8F16) |
| server\\index.js | 497 | 2026-12-02 01:26:45 | E81E6DFF8711 | **Divergente** (Revisão: 65016F86D375) |
| server\\db\\admin.js | 1.420 | 2026-12-01 08:19:32 | 654F73ECBA72 | **Idêntico** |
| server\\db\\index.js | 1.677 | 2026-12-01 08:19:32 | EB9E82E124D7 | **Divergente** (Revisão: 16256292D3E4) |
| test\\fundacao.test.js | 2.616 | 2026-12-01 08:19:32 | 81367DAD1DF2 | **Idêntico** |
| views\\erro.ejs | 354 | 2026-12-01 08:19:32 | 4F3BF9D18418 | **Idêntico** |
| views\\home.ejs | 607 | 2026-12-01 08:19:32 | E93079A9E629 | **Idêntico ao backup** 085631\\home.ejs (Evoluído em Revisão para CB2396EB1D6D) |

## **2\. Mapa de Origens (Onde Está Cada Parte do Projeto)**

A comparação revelou um **desalinhamento de nível de diretório (offset de pasta)** que explica por que o script inicialmente viu 16 arquivos "exclusivos" em G::

* Em G:, a raiz do app Express está diretamente em picadeiro-fundacao\\package.json.
* No repositório Git local (C:\\Users\\gabriel.andreoli\\portfolio-picadeiro-revisao), a raiz do Git está **um nível acima**, contendo documentos estratégicos na raiz e o app inteiro dentro da subpasta picadeiro-fundacao\\package.json:

| Camada / Local | Quantidade de Arquivos (sem node\_modules) | Conteúdo Exclusivo / Relevante Identificado |
| :---- | :---- | :---- |
| **1\.** [DRIVE_ORIGEM]/.../picadeiro-fundacao | **18 arquivos** | Versão base Etapa 1 \+ edições de 02/12 01:26 em .env.example, server\\config.js e server\\index.js. Não tem .git. |
| **2\. Raiz de** C:\\...\\portfolio-picadeiro-revisao **(fora da subpasta)** | **12 arquivos** | • Documentação executiva de produto: docs\\BRIEFING-PRODUTO.md e docs\\DECISOES-E-RESTRICOES.md, além de README.md e .gitignore da raiz do repositório. • Snapshot de segurança: backup-integracoes-20261202-101839\\ (5 arquivos: .gitignore, server\\config.js, server\\routes\\admin.js, test\\configuracoes.test.js, views\\admin\\painel.ejs). • 2 pacotes ZIP: picadeiro-fundacao.zip e picadeiro-fundacao-para-claude-20261202.zip. • 1 arquivo acidental de comando mal escapado no terminal: t \`n=== RESUMO DAS ALTERACOES \===.  |
| **3\. Subpasta** C:\\...\\portfolio-picadeiro-revisao\\picadeiro-fundacao | **65 arquivos** (+ 766 em node\_modules) | • **Etapas 1, 2 e 3 completas:** docs\\ETAPA-2.md, docs\\ETAPA-3.md, docs\\referencias-visuais\\claude\\ (6 PNGs desktop/mobile). • **Backend completo:** server\\site.js, server\\db\\cases.js, server\\db\\midia.js, server\\midia\\arquivos.js, server\\midia\\upload.js, server\\routes\\admin.js, server\\security\\ratelimit.js, server\\security\\sessions.js, scripts\\criar-env.js, .npmrc. • **Frontend & Admin:** public\\css\\admin.css, home.css, public\\js\\admin-gallery.js, home.js, 8 templates em views\\admin\\\*.ejs \+ views\\publico\\case.ejs. • **Suíte de Testes (9 arquivos):** etapa2.test.js, configuracoes.test.js, home-integracao.test.js, midia.test.js, site.test.js, site.js, upload.test.js, upload-route.test.js, fundacao.test.js. • **Dados, Segredos e Backups:** .env, config\\admin.integrations.json, config\\site.config.json.bak, config\\env.exemplo, data\\picadeiro.db, data\\uploads\\6e6fb122-8f5d-4071-9412-8f323aa9822d.jpg, backup-home-20261202-085631\\ (app.js, home.ejs).  |
| **4\. Pasta de Backups em** Documents **(7 pastas históricas)** | *Ainda não escaneada* | Citada no histórico do projeto; opcionalmente verificável se você quiser confirmar se há algum ativo visual/documento anterior a 01/12/2026 fora das pastas acima. |

## **3\. Relatório de Integridade, Duplicatas e Divergências (**SHA-256**)**

1. **Duplicatas Internas em** G: **(**03\_integridade\_duplicatas\_G.csv**):**
   * **Zero duplicatas exatas** dentro de G:.
   * Apenas **1 par de homônimos legítimos de arquitetura** (server\\index.js vs server\\db\\index.js), ambos módulos distintos necessários.
2. **Coincidências Exatas de** SHA-256 **entre Cópias (7 pares provados):**
   * **5 arquivos intocados desde a Etapa 1** entre G: e Revisão\\picadeiro-fundacao\\: data\\.gitkeep, scripts\\criar-admin.js, server\\db\\admin.js, test\\fundacao.test.js e views\\erro.ejs.
   * **1 elo cronológico provado:** [DRIVE_ORIGEM]/.../views/home.ejs \=== Revisão\\picadeiro-fundacao\\backup-home-20261202-085631\\home.ejs (E93079A9E629...).
   * **1 backup exato de** .gitignore**:** Revisão\\backup-integracoes-20261202-101839\\.gitignore \=== Revisão\\picadeiro-fundacao\\.gitignore (7E8D792C3581...).
3. **Divergências Críticas que Exigem Inspeção de Diff antes de Publicar (Zero Perda):**
   * **13 arquivos presentes tanto em** G: **quanto em** Revisão\\picadeiro-fundacao\\ **com hashes diferentes:** precisamos verificar se a pasta G: recebeu alguma customização específica sua às 01:26 de 02/12 (em server\\config.js, server\\index.js e .env.example) que não estava no pacote picadeiro-fundacao-para-claude-20261202.zip, **ou** se Revisão\\picadeiro-fundacao\\ já incorpora essas mudanças somadas às Etapas 2 e 3 (10:18 de 02/12).
   * **3 versões distintas de** README.md **e** .gitignore**:** uma na raiz de Revisão, uma em Revisão\\picadeiro-fundacao\\ e uma em G:. Todas serão preservadas/mescladas sem sobrescrita cega.

## **4\. Matriz de Classificação Real dos Arquivos Identificados**

Todos os **95 arquivos reais** (excluindo os 766 de node\_modules) estão classificados individualmente no arquivo CSV gerado acima. Abaixo está o resumo executivo por categoria:

| Categoria | Qtd. | Arquivos Reais Mapeados | Regra Operacional e Segurança |
| :---- | :---- | :---- | :---- |
| **1\. Publicar no GitHub** | **78** | • **Documentação raiz e etapas:** docs\\BRIEFING-PRODUTO.md, docs\\DECISOES-E-RESTRICOES.md, FUNDACAO-ETAPA-1.md, ETAPA-2.md, ETAPA-3.md, docs\\referencias-visuais\\claude\\\*.png (6 telas), README.md. • **Código completo (Etapas 1–3 reconciliadas com** G:**):** server\\\*\* (12 arquivos), public\\\*\* (5 arquivos), views\\\*\* (11 arquivos), scripts\\\*\* (2 arquivos), test\\\*\* (9 arquivos), package.json, package-lock.json, .gitignore, .npmrc, .env.example, config\\env.exemplo, data\\.gitkeep.  | Versionar integralmente no GitHub após reconciliar os 13 arquivos divergentes entre G: e Revisão\\picadeiro-fundacao\\ e passar por scan de expressões regulares contra tokens hardcoded. |
| **2\. Manter Exclusivamente Local (Credenciais / APIs Privadas)** | **2** | 1\. picadeiro-fundacao\\.env (SHA256: 8AEE5E55147A...) 2\. picadeiro-fundacao\\config\\admin.integrations.json (SHA256: 1C01A3EB7926...)  | **BLOQUEIO ABSOLUTO DE UPLOAD.** Contêm segredos de sessão/admin e chaves de integrações privadas. Permanecem intocados na máquina local (e sugerimos copiar backup criptografado local), protegidos no .gitignore, enquanto publicamos um config\\admin.integrations.example.json limpo com campos vazios. |
| **3\. Preservar Localmente e Avaliar / Sanitizar Antes de Publicar** | **5** | 1\. picadeiro-fundacao\\data\\picadeiro.db (D99B08EF...) 2\. picadeiro-fundacao\\data\\uploads\\6e6fb122-8f5d-4071-9412-8f323aa9822d.jpg  3\. [DRIVE_ORIGEM]/config/site.config.json (8269D668...) 4\. Revisão\\picadeiro-fundacao\\config\\site.config.json (7362785E...) 5\. Revisão\\picadeiro-fundacao\\config\\site.config.json.bak (0D505C14...)  | **Risco de vazamento indireto:** O banco SQLite picadeiro.db usa server\\db\\admin.js e server\\security\\sessions.js — logo, quase certamente armazena **hash de senha do usuário administrador e tokens de sessão ativa** junto com os cases cadastrados. Se quiser o banco no GitHub, exportamos no Staging uma cópia com as tabelas admins/sessions esvaziadas (mantendo os cases/midia), sem tocar no .db original\! |
| **4\. Material Histórico, Snapshots e Artefatos de Terminal** | **10** | • backup-integracoes-20261202-101839\\\* (5 arquivos) • picadeiro-fundacao\\backup-home-20261202-085631\\\* (2 arquivos) • picadeiro-fundacao.zip  • picadeiro-fundacao-para-claude-20261202.zip  • t \`n=== RESUMO DAS ALTERACOES \=== (arquivo órfão de erro de comando no terminal)  | Preservar 100% no disco local. Para o GitHub, aguarda sua decisão (Pendência \#2): • Mover cópias dos backups/ZIPs (após checar que os ZIPs não contêm .env dentro\!) para uma pasta organizada archive/ ou branch archive/historico, e **não publicar** o arquivo órfão t \`n=== RESUMO... (mantendo-o apenas local).  |
| **5\. Dependências Geradas** | **766** | picadeiro-fundacao\\node\_modules\\\*\* (inclui binários nativos better-sqlite3\\prebuilds\\\*.node) | Manter ignorado no .gitignore do GitHub (reconstruível via npm ci usando package-lock.json). Intocado localmente. |

## **5\. Lista Objetiva de Verificações Remotas \+ Diagnóstico Git da Pasta** Revisão

Agora sabemos um detalhe arquitetural decisivo sobre o repositório Git: no commit local de C:\\Users\\gabriel.andreoli\\portfolio-picadeiro-revisao, **existe uma pasta raiz com** docs\\BRIEFING-PRODUTO.md **e uma subpasta** picadeiro-fundacao\\ **dentro dela\!**

Portanto, além da checagem remota no GitHub (\[https\://github.com/MuranoLeal/portfolio-picadeiro\](https\://github.com/MuranoLeal/portfolio-picadeiro)), precisamos confirmar se o GitHub já usa essa estrutura com a subpasta picadeiro-fundacao/. Quem tiver acesso ao GitHub deve rodar em uma pasta temporária vazia (C:\\Temp\\check-remoto):

Bash

```

git clone --bare https://github.com/MuranoLeal/portfolio-picadeiro.git remoto.git
cd remoto.git

# 1. Confirmar todas as branches e hashes HEAD atuais no GitHub
git show-ref

# 2. Confirmar divergência exata hoje entre main e entrega-claude-01
git rev-list --left-right --count main...entrega-claude-01
git log --graph --oneline --decorate --all -n 30

# 3. Ver exatamente quais arquivos mudaram nos commits exclusivos de main e de entrega-claude-01
git diff --name-status entrega-claude-01...main

# 4. Confirmar a estrutura de pastas na raiz de main e entrega-claude-01 (se usa subpasta picadeiro-fundacao/)
git ls-tree -r --name-only main
git ls-tree -r --name-only entrega-claude-01

```

## **6\. Estratégia Integral de Publicação e Reconciliação (Sem Alterar Originais)**

Como descobrimos que G: **tem a Etapa 1 (com 3 edições de** 02/12 01:26**) sem** .git e portfolio-picadeiro-revisao **tem o** .git **\+ Etapas 1, 2 e 3 completas**, a sequência operacional segura tem **6 passos em ambiente isolado de Staging**:

1. **Verificação Somente-Leitura dos 13 Diffs entre** G: **e** Revisão\\picadeiro-fundacao\\ **(Pré-Staging):**
   * Antes de qualquer cópia, rodamos um comando somente-leitura comparando linha por linha os 13 arquivos de texto divergentes entre G: e Revisão\\picadeiro-fundacao\\ (foco total em server\\config.js, server\\index.js e .env.example).
   * Se Revisão\\picadeiro-fundacao\\ já contiver tudo o que estava em G: mais o código das Etapas 2 e 3, nenhum merge manual de código será necessário; se houver alguma linha exclusiva em G: (ex.: porta customizada, variável de ambiente ou rota específica), ela é documentada e incorporada na versão unificada, preservando também o snapshot exato dos 18 arquivos de G: caso queira guardá-lo em histórico.
2. **Criação do Ambiente Isolado de Staging (**C:\\Users\\gabriel.andreoli\\picadeiro-staging-publicacao**):**
   * Clonamos o repositório oficial do GitHub nessa pasta nova. **Nem** [DRIVE_ORIGEM]/.../picadeiro-fundacao **nem** C:\\...\\portfolio-picadeiro-revisao **sofrem qualquer escrita,** git checkout**,** git reset **ou** git clean**.**
3. **Tags/Branches de Segurança Remotas:**
   * No Staging, criamos refs de preservação antes de tocar em main: backup/estado-remoto-main-20261203 e backup/estado-remoto-claude01-20261203.
4. **Respeito à Topologia Real do Repositório (**raiz **\+** picadeiro-fundacao/**):**
   * Mantemos a estrutura exata esperada pelo histórico Git do projeto (documentos estratégicos docs/BRIEFING-PRODUTO.md e docs/DECISOES-E-RESTRICOES.md na raiz \+ aplicação em picadeiro-fundacao/), evitando que o Git interprete a publicação como exclusão e recriação de todos os caminhos.
5. **Gate Rigoroso de Segredos e Sanitização:**
   * Garantimos no .gitignore o bloqueio de picadeiro-fundacao/.env, picadeiro-fundacao/config/admin.integrations.json e \*\*/node\_modules/.
   * Criamos picadeiro-fundacao/config/admin.integrations.example.json (apenas chaves vazias, sem ler nem expor tokens reais).
   * Inspecionamos se os 2 arquivos .zip contêm .env antes de decidir publicá-los (se um .zip contiver .env embutido, ele **não** sobe para o GitHub sem antes gerar um pacote limpo, mantendo o .zip original intocado localmente).
6. **Integração Limpa sem Force Push:**
   * Criamos a branch release/unificacao-etapa3-completa a partir de entrega-claude-01, aplicamos os arquivos reconciliados em commits atômicos organizados (1: Core/Backend/Segurança/Mídia, 2: Views/CSS/JS, 3: Testes e Docs/Referências Visuais, 4: Configurações públicas/Seeds/Histórico aprovado).
   * Fazemos merge dos commits exclusivos da main remota para dentro da release/unificacao-etapa3-completa (resolvendo eventuais conflitos preservando o trabalho mais recente), rodamos npm test dentro do Staging para validar os **9 arquivos de teste** e finalizamos via Pull Request fast-forward/merge normal na main.

## **7\. Lista de Pendências (Decisões que Precisam da Sua Aprovação)**

Para avançarmos da **Investigação/Planejamento** para a **Inspeção Fina de Diffs e Preparação do Staging**, preciso das suas decisões sobre estes **5 pontos objetivos**:

1. **Relação entre** G: **(Etapa 1 — 18 arquivos) e** C:\\...\\portfolio-picadeiro-revisao\\picadeiro-fundacao **(Etapas 1, 2 e 3 — 65 arquivos):**
   * Diante da evidência de que G: contém apenas os 18 arquivos iniciais da Etapa 1 (sem Etapas 2 e 3), você confirma que o objetivo final no GitHub é **unificar toda a evolução das Etapas 1, 2 e 3 presente em** portfolio-picadeiro-revisao **\+ quaisquer ajustes exclusivos que existam nos 18 arquivos de** G:? *(Posso te mandar um script somente-leitura de 10 linhas para vermos o* diff *exato de código dos arquivos divergentes sem exibir segredos).*
2. **Banco de Dados (**data\\picadeiro.db**) e Upload (**data\\uploads\\6e6fb122...jpg**):**
   * Você quer publicar o conteúdo de cases/mídias desse banco picadeiro.db e a imagem .jpg no GitHub (usando uma cópia sanitizada no Staging sem senhas/sessões de admin), **ou** prefere manter data/picadeiro.db apenas local e publicar somente o esquema/código que recria o banco \+ data/.gitkeep?
3. **Destino das Pastas de Backup e ZIPs (**backup-home-20261202-085631/**,** backup-integracoes-20261202-101839/**, e os 2** .zip**):**
   * No GitHub, você prefere:
     * **(A)** Guardar esses snapshots organizados dentro de uma pasta archive/ na própria branch principal (desde que livres de .env);
     * **(B)** Guardá-los em uma branch separada archive/snapshots-locais no GitHub para deixar a main 100% limpa; ou
     * **(C)** Mantê-los preservados apenas localmente, já que o próprio histórico de commits do Git registrará as etapas?
4. **Sete Pastas Históricas em** Documents**:**
   * Quer que a gente rode a leitura de SHA-256 também na pasta de backups em Documents (basta me informar o caminho exato dela), ou os arquivos de G: \+ portfolio-picadeiro-revisao já cobrem todo o escopo que você quer levar ao GitHub?
5. **Verificação Remota do GitHub:**
   * Você mesmo tem acesso à conta MuranoLeal/portfolio-picadeiro na sua máquina para rodar os 4 comandos git somente-leitura da Seção 5 (ou até um git fetch \--dry-run / inspeção do histórico remoto já baixado no .git de portfolio-picadeiro-revisao), ou outra pessoa fará essa consulta?

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADYklEQVR4Xs1XWU9TURC+LtEY10QTNS4xMdEYjfEHaPTBaPTJxGCLCAqiBLcouDy4Jyg+GDQSNyQxLhXcaNkRKokKDRAoSJFFRREoLciO2oW245mp99jeWxsf7I3TfM09M3NmvjPnzM09AgAICEEbtkrQqTIErcrKACECi61+JGSHr+R5vcnVkczoDDAhVHAIWaoIyk0rVza5CAdWQvhVdqlRKWhYBbZ1BzAoA53KwgioPDKDcvAgAalSWcgUSkOmUBoyhdKQKRiW6RPgZGMmXGsthKOmBzCnME7ms/r1WfJJ+ZgP0TU3YXJOFOnH6tSw23gLVFVX/fzH6cIhvi4dNhmSgxNIZAldHjf4Sq9jGJaWHOE+Nz4V+9lRmkfMMCs/FsKqrnDdujfn+RxMjuJhv3mF8YEJ4AR0CCR5FiP5rGU+onx32aHT1sfHpxofw8byi3yMRMXY+h4T6exuJ0zN3RWYwHNzJZ+c9lkPC4r2QXpbKY0r+j+Qz8G3d7lPXO0dKu0zcwU43KOwpeIyTMzeAUOjP8j+fsRCcyblRILN5SRdobXud3IpgS7bADlhFWaycqIOA0ZUp8L8Im/ZNhsucQJW+yDEGm8TiQnZETxOZqeB+yx6cQDWlyXxMZIOSGCMVg2jHhc5DTi/+Tv5AP20XVU8IEr90BdYww6l6IMHUBQkmNyio2e3xwNzpQfad/A3BBC4YlxJt32IJ3K6XbCh/ALZp7E9xr1Gyegop+1DMfS1yGL9cQvwRIvJsHXEVlxcfAhiWJtNyd0J0/OiIbW1iJMo/drAY+VbjaTrYSSRHMrxBk1wAlk+pb3X/gqWlBzmLYdlRh9sN5SSnno6zUhCbNu6wTYea09tGo8lCsYLSsD3sEilrLeZfAqstVyHJ1883ShYDTHW7IK9tOeivBvukCeXEkCcZr3sOxHFbOuHlS+PkX1h0X4wDbX72VEwwYy8GL9YuZYabsc3qjRXQAKI5fpEOMH2K6k5i16zWGZf+3jddur5c01P4UzTE9hamULtKo2D8xJM9yGq+jq9oqV2gkyhNGQKpSFTKA2ZQmkI/8FHaSivYsHh/SxndzWpQSnoVA8Fuh7hNUlqDD3s7H64wns5ZRdFQVkSdnYjC6fc+EcP3kpomKErwIR/BIqtwZWLeX8CYk1NhnNf+ncAAAAASUVORK5CYII=>