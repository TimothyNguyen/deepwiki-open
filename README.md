# DeepWiki-Open

Generate a browsable wiki, diagrams and guided code tours for a GitHub, GitLab or Bitbucket repository. A fork of [AsyncFuncAI/deepwiki-open](https://github.com/AsyncFuncAI/deepwiki-open).

## Features

- Analyzes a repository and writes linked documentation pages
- Draws diagrams of how the parts fit together
- Codemaps for code-centric guided tours
- Docker Compose and a Helm chart

## Getting started

You need Node.js, Python 3.11 or newer and API keys in a `.env` file. Embeddings use OpenAI by default, so set `OPENAI_API_KEY` even when another provider generates the text. To use only Google, set `GOOGLE_API_KEY` and `DEEPWIKI_EMBEDDER_TYPE=google`.

Install and start the API from the repository root:

```bash
python -m pip install poetry==2.0.1
poetry install -C api
poetry -P api run python -m api.main
```

In a second terminal, start the web app:

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. The API listens on port `8001`.

> [!NOTE]
> Repository content is sent to the model provider you configure. For local models, see [Ollama instructions](Ollama-instruction.md).

## Deployment

`docker-compose.yml` builds the image from this checkout. The [Helm chart](charts/deepwiki-open/README.md) defaults to the published upstream image, which does not include changes made only in this fork.
