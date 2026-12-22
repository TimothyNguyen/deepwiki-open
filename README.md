# DeepWiki-Open

Generate a browsable wiki, diagrams and guided code tours for a GitHub, GitLab or Bitbucket repository. A fork of [AsyncFuncAI/deepwiki-open](https://github.com/AsyncFuncAI/deepwiki-open).

## Features

- Analyzes a repository and writes linked documentation pages
- Draws diagrams of how the parts fit together
- Codemaps for code-centric guided tours
- Docker Compose and a Helm chart

## Getting started

You need Node.js, [`uv`](https://docs.astral.sh/uv/) and a key for a model provider, for example `GOOGLE_API_KEY` or `OPENAI_API_KEY`.

Start the API:

```bash
uv run -m api.main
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

The [Helm chart](charts/deepwiki-open/README.md) and `docker-compose.yml` run published upstream images, so they do not include changes made only in this fork.
