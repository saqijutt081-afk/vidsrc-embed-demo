import React from "react";

/**
 * VidSrcPlayer — embed the free VidSrc player in React.
 * Docs: https://vidsrc.pk/docs/react/
 *
 * <VidSrcPlayer tmdbId={550} />                          // movie (TMDB id)
 * <VidSrcPlayer imdbId="tt0133093" />                    // movie (IMDb id)
 * <VidSrcPlayer tmdbId={1399} season={1} episode={1} />  // TV episode
 * <VidSrcPlayer tmdbId={550} provider="imovies" />       // force one provider
 */
export default function VidSrcPlayer({ tmdbId, imdbId, season, episode, provider, title }) {
  const id = imdbId || tmdbId;
  let src =
    season != null && episode != null
      ? `https://embed.vidsrc.pk/tv/${id}/${season}/${episode}`
      : `https://embed.vidsrc.pk/movies/${id}`;
  if (provider) src += `?p=${provider}`;

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "#000" }}>
      <iframe
        src={src}
        title={title || "VidSrc player"}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
      />
    </div>
  );
}
