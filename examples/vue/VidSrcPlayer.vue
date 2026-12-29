<template>
  <!-- VidSrcPlayer — embed the free VidSrc player in Vue 3.
       Docs: https://vidsrc.pk/docs/vue/
       <VidSrcPlayer :tmdb-id="550" />
       <VidSrcPlayer tmdb-id="1399" :season="1" :episode="1" />
       <VidSrcPlayer imdb-id="tt0133093" provider="imovies" /> -->
  <div class="player">
    <iframe
      :src="src"
      :title="title || 'VidSrc player'"
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowfullscreen
    />
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  tmdbId: [String, Number],
  imdbId: String,
  season: Number,
  episode: Number,
  provider: String,
  title: String,
});

const src = computed(() => {
  const id = props.imdbId || props.tmdbId;
  let url =
    props.season != null && props.episode != null
      ? `https://embed.vidsrc.pk/tv/${id}/${props.season}/${props.episode}`
      : `https://embed.vidsrc.pk/movies/${id}`;
  if (props.provider) url += `?p=${props.provider}`;
  return url;
});
</script>

<style scoped>
.player { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #000; }
.player iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
</style>
