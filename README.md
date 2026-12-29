# AI Code Reviewer

AI-powered tool that reviews GitHub pull requests and provides bug detection, readability feedback, and improvement suggestions.

## Features

- Fetches a PR diff via the GitHub API
- Uses an OpenAI model for review
- Returns senior-engineer style feedback

## Installation

```bash
git clone https://github.com/waleedahmedwaheed/ai-code-reviewer.git
cd ai-code-reviewer
npm install
```

## Run

```bash
set OPENAI_API_KEY=your_key
set GITHUB_TOKEN=your_github_token
node review_pr.js owner repo 12
```

## License

MIT
