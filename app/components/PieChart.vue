<script setup lang="ts">
import { pie, arc, sum, type PieArcDatum } from 'd3';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

const props = withDefaults(defineProps<{
  data: ChartData[];
  size?: number;
}>(), {
  size: 300,
})

const pieData = computed(() => pie<ChartData>().value(d => d.value)(props.data));
const arcGenerator = computed(() =>
  arc<PieArcDatum<ChartData>>()
    .innerRadius(0)
    .outerRadius(props.size / 2)
);

const hoveredIndex = ref<number | null>(null);
const tooltipPosition = ref({ x: 0, y: 0 });

const hoveredSlice = computed(() =>
  hoveredIndex.value === null ? undefined : pieData.value[hoveredIndex.value]
);

function showTooltip (event: PointerEvent, index: number) {
  hoveredIndex.value = index;
  tooltipPosition.value = { x: event.clientX, y: event.clientY };
}
</script>

<template>
  <div>
    <svg
      class="pie-chart"
      :viewBox="`0 0 ${props.size} ${props.size}`"
      :style="{ minWidth: `${props.size}px` }"
    >
      <g :transform="`translate(${props.size / 2}, ${props.size / 2})`">
        <path
          v-for="(d, i) in pieData"
          :key="i"
          :d="arcGenerator(d) ?? undefined"
          :fill="d.data.color"
          @pointermove="showTooltip($event, i)"
          @pointerleave="hoveredIndex = null"
        />
      </g>
    </svg>

    <Transition name="tooltip">
      <div
        v-if="hoveredSlice"
        class="tooltip"
        role="tooltip"
        :style="{ left: `${tooltipPosition.x}px`, top: `${tooltipPosition.y}px` }"
      >
        {{ hoveredSlice.data.label }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.pie-chart {
  display: block;
  width: 100%;
  height: auto;
}

.tooltip {
  position: fixed;
  z-index: 2000;
  transform: translate(-50%, calc(-100% - 10px));
  padding: 5px 16px;
  border-radius: 4px;
  background: #424242;
  color: #fff;
  font-size: 0.875rem;
  line-height: 1.25rem;
  letter-spacing: normal;
  white-space: nowrap;
  pointer-events: none;
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition: opacity 0.15s ease;
}

.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
}
</style>
