<script setup lang="ts">
import type { Option } from '../../shared/interfaces/option';
import type { OptionCount } from '../../shared/interfaces/optionCount';

const voteOptions = ref<Option[]>([]);
const optionCounts = ref<OptionCount[]>([]);

const chartData = computed(() => voteOptions.value.map(option => ({
  label: option.name,
  value: optionCounts.value.find(o => o.id === option.id)?.count ?? 0,
  color: option.hexValue
})));

function vote (optionId: string) {
  $fetch('/api/handleVote', {
    method: 'POST',
    body: { optionId }
  });
}

useRealtime<{ voteOptionsWithCounts: OptionCount[] }>('votes', (payload) => {
  optionCounts.value = payload.voteOptionsWithCounts;
});

function optionStyle (optionHexValue: string) {
    return `display: inline-block; width: 20px; height: 20px; background-color: ${optionHexValue} !important;`;
}

function seedVotes() {
    $fetch('/api/seedVotes', {
      method: 'POST'
    });
}


const messages = ref<string[]>([])

useRealtime<string>('message', (payload) => {
  messages.value.push(payload)
})

useRealtime<{ options: Option[] }>('options', (payload) => {
  voteOptions.value = payload.options;
});


onMounted(async () => {
  const data = await $fetch<{ options: Option[]; optionCounts: OptionCount[] }>('/api/preloadVotes');
  voteOptions.value = data.options;
  optionCounts.value = data.optionCounts;
});
</script>

<template>
    <h1>What's your favorite color?</h1>

    <p v-if="voteOptions.length === 0">Loading options...</p>

    <div class="selections" v-else>
        <div class="w-50">
            <p v-for="option in voteOptions" @click="vote(option.id)" class="option">
                <span :style="optionStyle(option.hexValue)"></span>
                {{option.name}}
            </p>
        </div>

        <div class="w-50">
            <PieChart :data="chartData" />
        </div>
    </div>

    <div>
        <button @click="seedVotes()">Seed Votes</button>
    </div>
</template>

<style scoped>
    h1 {
        font-size: calc(18px * 1.2 * 1.2 * 1.2 * 1.2 * 1.2);
        font-weight: bold;
        letter-spacing: 2px;
    }

    .option {
        padding: 8px;
    }

    .option:hover {
        background: #e0e0e0;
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
</style>