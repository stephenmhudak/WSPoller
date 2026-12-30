import { defineHandler } from 'nuxt/server';
import type { Option } from '../../shared/interfaces/option';

const voteOptions: Option[] = [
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
];

export default defineHandler((event) => {
  return voteOptions;
});