<template>
  <div id="appContainer">
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Commissioner:wght@100..900&display=swap');
body {
  padding: 0;
  margin: 0;
  font-size: 18px;
  font-family: "Commissioner", sans-serif;
  font-weight: 400;
  font-style: normal;
}

#appContainer {
  width: 100dvw;
  height: 100dvh;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: space-around;
  background: #192b80;
}

main {
  min-width: 300px;
  max-width: 600px;
  width: 75%;
  padding: 1em;
  background-color: #f0f9f0;
}
</style>