# VidSrc Embed Demo

Working examples for embedding the [VidSrc](https://vidsrc.pk) free streaming
player on your own site. One iframe and an IMDb or TMDB id is the whole
integration — no API key, no sign-up.

- Docs: https://vidsrc.pk/docs/
- Embed player: https://embed.vidsrc.pk
- Provider list (JSON): https://embed.vidsrc.pk/api/providers

## Quickstart

```html
<iframe src="https://embed.vidsrc.pk/movies/550"
  width="100%" height="100%" frameborder="0"
  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
  allowfullscreen></iframe>
```

Movies take an IMDb id (`tt0133093`) or a TMDB id (`550`).
TV episodes add season and episode: `/tv/1399/1/1` (Breaking Bad S1E1).

## Examples

| Example | File |
|---|---|
| Plain HTML, 16:9 responsive wrapper | `examples/html/index.html` |
| React component | `examples/react/VidSrcPlayer.jsx` |
| Vue 3 component | `examples/vue/VidSrcPlayer.vue` |
| WordPress Custom HTML block | `examples/wordpress/snippet.html` |
| JSON API: list providers, pick one | `examples/vanilla/providers.html` |

## Endpoints

| URL | What it is |
|---|---|
| `https://embed.vidsrc.pk/movies/{id}` | Movie player (IMDb or TMDB id) |
| `https://embed.vidsrc.pk/tv/{id}/{season}/{episode}` | Episode player |
| `https://embed.vidsrc.pk/api/providers` | JSON list of the 11 stream providers |
| `https://embed.vidsrc.pk/api/season-list` | JSON season/episode lists |
| `https://embed.vidsrc.pk/movies/{id}?p=castle` | Force one provider (`?p=<provider id>`) |

Full guides: https://vidsrc.pk/docs/ — React, Vue, WordPress, plain HTML,
TV shows, troubleshooting.

## Provider picker

The player lets the viewer switch providers (Castle, IMOVIES, VidRock pool,
Moonflix, FlyStream and more — 11 in total). If one source fails, the player
falls back to the next one automatically.

## License

MIT — use the examples freely.
