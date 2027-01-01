<script setup lang="ts">
import type { Option } from "../../shared/interfaces/option";
import type { OptionCount } from "../../shared/interfaces/optionCount";

const messages = ref<string[]>([]);

const voteOptions = ref<Option[]>([]);
const optionCounts = ref<OptionCount[]>([]);
const hoveredOptionId = ref<string | null>(null);

const chartData = computed(() =>
  voteOptions.value.map((option) => ({
    label: option.name,
    value: optionCounts.value.find((o) => o.id === option.id)?.count ?? 0,
    color: option.hexValue,
  })),
);

function optionTextColor(optionHexValue: string) {
  const r = parseInt(optionHexValue.slice(1, 3), 16);
  const g = parseInt(optionHexValue.slice(3, 5), 16);
  const b = parseInt(optionHexValue.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "black" : "white";
}

function darkenenBgFifteenPercent(optionHexValue: string) {
    const r = parseInt(optionHexValue.slice(1, 3), 16);
    const g = parseInt(optionHexValue.slice(3, 5), 16);
    const b = parseInt(optionHexValue.slice(5, 7), 16);
    const darkenedR = Math.max(0, r - 38);
    const darkenedG = Math.max(0, g - 38);
    const darkenedB = Math.max(0, b - 38);
    return `#${darkenedR.toString(16).padStart(2, "0")}${darkenedG.toString(16).padStart(2, "0")}${darkenedB.toString(16).padStart(2, "0")}`;
}

function optionStyle(optionHexValue: string) {
  return `background-color: ${optionHexValue}; color: ${optionTextColor(optionHexValue)}; transition: background 0.3s;`;
}

function optionStyleHover(optionHexValue: string) {
  return `background-color: ${darkenenBgFifteenPercent(optionHexValue)}; color: ${optionTextColor(optionHexValue)};`;
}

async function preloadVotes() {
  try {
    const data = await $fetch<{ options: Option[]; optionCounts: OptionCount[] }>(
      "/api/preloadVotes",
    );

    messages.value = [];

    return data;
  } catch (error) {
    messages.value = ["Failed to preload votes. Try to seeding votes."];
  }
}

async function seedVotes() {
  try {
    await $fetch("/api/seedVotes", {
      method: "POST",
    });
    messages.value = [];
  } catch (error) {
    messages.value.push("Failed to seed votes.");
  }
}

async function vote(optionId: string) {
  try {
    await $fetch("/api/handleVote", {
      method: "POST",
      body: { optionId },
    });
  } catch (error) {
    messages.value.push("Failed to cast vote.");
  }
}

useRealtime<{ voteOptionsWithCounts: OptionCount[] }>("votes", (payload) => {
  optionCounts.value = payload.voteOptionsWithCounts;
});

useRealtime<string>("message", (payload) => {
  messages.value.push(payload);
});

useRealtime<{ options: Option[] }>("options", (payload) => {
  voteOptions.value = payload.options;
});

onMounted(async () => {
  messages.value = [];
  messages.value = ["Loading options..."];

  const data = await preloadVotes();
  if (!data) return;

  voteOptions.value = data.options;
  optionCounts.value = data.optionCounts;

  if (voteOptions.value.length === 0) {
    messages.value = [];
    messages.value.push(
      "No options available. Please seed votes to populate the options.",
    );
  }
});
</script>

<template>
  <h1>What's your favorite color?</h1>

  <p v-for="message in messages" :key="message">{{ message }}</p>

  <div class="selections" v-if="voteOptions.length > 0">
    <div class="w-50">
      <div
        v-for="option in voteOptions"
        @click="vote(option.id)"
        class="option"
      >
        <button
          :style="
            hoveredOptionId === option.id
              ? optionStyleHover(option.hexValue)
              : optionStyle(option.hexValue)
          "
          @mouseenter="hoveredOptionId = option.id"
          @mouseleave="hoveredOptionId = null"
        >
          Vote {{ option.name }}
        </button>
      </div>
    </div>

    <div class="w-50">
      <PieChart :data="chartData" />
    </div>
  </div>

  <div class="seed-container">
    <button @click="seedVotes()" class="seedBtn">Seed or Reset Votes</button>
  </div>
</template>

<style scoped>
h1 {
  font-size: calc(18px * 1.2 * 1.2 * 1.2 * 1.2 * 1.2);
  font-weight: bold;
  letter-spacing: 2px;
}

button {
  border: none;
  background: #0eea3d;
  font: inherit;
  color: inherit;
  padding: 10px 14px;
  border-radius: 4px;
  transition: background 0.3s;
}

button:hover {
  background: #e0e0e0;
  color: #000;
}

.seedBtn {
  background: #ff4d4d;
  color: #fff;
}

.option {
  padding: 8px;
}

.selections {
  display: flex;
  justify-content: space-between;
}

.w-50 {
  width: 50%;
  box-sizing: border-box;
}

.w-50:first-child {
  padding-right: 8px;
}

.seed-container {
  margin-top: 24px;
  border-top: 1px solid #ccc;
  padding-top: 8px;
}
</style>
