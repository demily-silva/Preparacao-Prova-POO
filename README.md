# POO Sprint

Site de revisao de Programacao Orientada a Objetos em Java, com conteudo em portugues baseado nos slides da disciplina e no livro *Java, Java, Java*.

## Rodar no notebook

Use um servidor estatico dentro desta pasta:

```powershell
python -m http.server 5173 --bind 0.0.0.0
```

Depois abra no navegador do notebook:

```txt
http://localhost:5173
```

## Abrir no celular

1. Conecte o celular e o notebook na mesma rede Wi-Fi.
2. Descubra o IP do notebook com:

```powershell
ipconfig
```

3. No celular, abra:

```txt
http://IP-DO-NOTEBOOK:5173
```

Exemplo:

```txt
http://192.168.0.25:5173
```

O progresso fica salvo no navegador usado. Para instalar como app e usar offline com mais confianca, publique em um link HTTPS, como GitHub Pages, Netlify ou Vercel.

## Usar sem o notebook

Para funcionar sem o computador, o site precisa estar publicado em um link HTTPS. Depois disso:

1. Abra o link no celular.
2. No Chrome ou Safari, escolha "Adicionar a tela inicial".
3. Abra o app instalado uma vez com internet.
4. Depois desse primeiro carregamento, os arquivos principais ficam em cache para estudo offline.

Opcoes simples de publicacao:

- GitHub Pages: bom para deixar o site em um link fixo e gratuito.
- Netlify Drop: bom para publicar rapidamente arrastando a pasta do projeto.
- Vercel: bom se depois o projeto virar uma aplicacao maior.

Observacao: os dados de progresso ficam salvos no aparelho. Se voce usar outro celular ou outro navegador, o progresso comeca separado.
