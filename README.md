<p align="center">
  <img src=".github/logo.svg" width="72" alt="Oblyx">
</p>

<h1 align="center">Oblyx API examples</h1>

<p align="center">
  Ready-to-run examples for the Oblyx API in Python, JavaScript and curl.<br>
  OpenAI-compatible: change the base URL and the key, your code stays the same.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/API-OpenAI%20compatible-8f7cf0" alt="OpenAI compatible">
  <img src="https://img.shields.io/badge/Sealed-end--to--end%20encrypted-28dcbe" alt="Sealed">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-lightgrey" alt="MIT"></a>
</p>

---

## Setup

1. Create a key in [Console → Keys](https://oblyx.app/console#/keys). For scripts and agents, give it a spend cap.
2. Make it available to the examples:

```sh
export OBLYX_API_KEY=oblyx_...
```

| | Base URL |
| --- | --- |
| Standard models | `https://oblyx.app/v1` |
| Sealed models | `https://oblyx.app/sealed/v1/` (through the Tinfoil SDK) |
| MCP | `https://oblyx.app/mcp` |

## Examples

| Example | Python | JavaScript |
| --- | --- | --- |
| Ask one question | [`chat.py`](python/chat.py) | [`chat.mjs`](javascript/chat.mjs) |
| Stream the answer | [`stream.py`](python/stream.py) | [`stream.mjs`](javascript/stream.mjs) |
| Make an image | [`image.py`](python/image.py) | [`image.mjs`](javascript/image.mjs) |
| Function calling | [`tools.py`](python/tools.py) | [`tools.mjs`](javascript/tools.mjs) |
| **Sealed model** (end-to-end encrypted) | [`sealed.py`](python/sealed.py) | [`sealed.mjs`](javascript/sealed.mjs) |
| Balance and model list | [`balance.py`](python/balance.py) | |
| No SDK, plain `fetch`, with the cost receipt | | [`fetch.mjs`](javascript/fetch.mjs) |
| Everything with curl | [`curl/examples.sh`](curl/examples.sh) | |

### Python

```sh
cd python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python chat.py
```

### JavaScript (Node 18+)

```sh
cd javascript
npm install
node chat.mjs        # or: npm run chat
```

### curl

```sh
bash curl/examples.sh
```

## Pick a model

Any id from [`/v1/models`](https://oblyx.app/v1/models) works. The examples read it from `OBLYX_MODEL` (and `OBLYX_IMAGE_MODEL` for images), so you can switch without editing code:

```sh
OBLYX_MODEL=anthropic/claude-sonnet-5.5 python chat.py
OBLYX_MODEL=x-ai/grok-4.7 node stream.mjs
```

## Standard vs Sealed

| | Standard | Sealed |
| --- | --- | --- |
| Who can read the prompt | The model host, but not who sent it | No one but you. Not Oblyx, not the host |
| How | Oblyx forwards it on a pooled key with your wallet, IP and device removed. No prompt logs. | Your machine verifies the enclave's attestation and encrypts the request to it. Oblyx relays ciphertext. |
| Models | 50+ models from 20 makers | Open-weight models running in Tinfoil enclaves |
| Client | Any OpenAI SDK, `fetch`, curl | The [Tinfoil SDK](https://docs.tinfoil.sh) pointed at Oblyx |

Sealed calls can't go through `/v1/chat/completions`, the CLI or MCP, because those send readable text. Sealed model ids in the SDK have no `sealed/` prefix (for example `deepseek-v4-1-flash`).

## Related

- [oblyx-cli](https://github.com/oblyx-ai/oblyx-cli): Oblyx from your terminal
- [oblyx-mcp](https://github.com/oblyx-ai/oblyx-mcp): Oblyx inside Claude, Cursor and other MCP apps
- [oblyx-chrome](https://github.com/oblyx-ai/oblyx-chrome): Oblyx on any web page
- [API docs](https://oblyx.app/docs.html) · [oblyx.app](https://oblyx.app) · [@oblyxapp](https://x.com/oblyxapp)

## License

[MIT](LICENSE)
