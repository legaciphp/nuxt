<template>
  <main>
    <NuxtPage />
  </main>
</template>

<style>
:root {
  color-scheme: light dark;
  font-family: system-ui, sans-serif;
  --accent: #4f46e5;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: light-dark(#f6f6f8, #111114);
}

main {
  width: min(100% - 2rem, 24rem);
  padding: 2rem;
  border-radius: 12px;
  background: light-dark(#fff, #1c1c21);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
}

h1 { margin: 0 0 1.5rem; font-size: 1.4rem; }
label { display: block; margin-bottom: 1rem; font-size: 0.9rem; }
input { display: block; width: 100%; box-sizing: border-box; margin-top: 0.35rem; padding: 0.6rem; border: 1px solid #8884; border-radius: 6px; font: inherit; }
button { width: 100%; padding: 0.65rem; border: 0; border-radius: 6px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
button:disabled { opacity: 0.6; }
.error { margin: 0.35rem 0 0; color: #dc2626; font-size: 0.85rem; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 0.5rem 1rem; margin: 0 0 1.5rem; }
dt { color: #888; }
dd { margin: 0; }
</style>
