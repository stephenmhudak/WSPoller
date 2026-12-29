<script setup lang="ts">
interface Option {
  id: string;
  name: string;
  hexValue: string;
  count: number;
}

const voteOptions = ref<Option[]>([
    {
        id: "a",
        name: "Blue",
        hexValue: "#0000FF",
        count: 0
    },
    {
        id: "b",
        name: "Darker Blue",
        hexValue: "#192b80",
        count: 0
    },
    {
        id: "c",
        name: "Purple",
        hexValue: "#800080",
        count: 0
    },
    {
        id: "d",
        name: "Green",
        hexValue: "#00FF00",
        count: 0
    },
])

const chartData = computed(() => voteOptions.value.map(option => ({
  label: option.name,
  value: option.count,
  color: option.hexValue
})));

function vote (optionId: string) {
  console.log(optionId);
  const option = voteOptions.value.find(o => o.id === optionId);
  if (option) {
    option.count++;
  }
}

function optionStyle (optionHexValue: string) {
    return `display: inline-block; width: 20px; height: 20px; background-color: ${optionHexValue} !important;`;
}
</script>

<template>
    <h1>What's your favorite color?</h1>

    <div class="selections">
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