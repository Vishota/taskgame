import { AssetsManifest } from "pixi.js";


export default {
    bundles: [
        {
            name: 'skyBackground',
            assets: [
                { alias: 'sky', src: 'sky.png' },
                {
                    alias: 'cloud1',
                    src: 'cloud-1.png',
                },
                {
                    alias: 'cloud2',
                    src: 'cloud-2.png',
                },
                {
                    alias: 'cloud3',
                    src: 'cloud-3.png',
                },
                {
                    alias: 'mountain1',
                    src: 'mountain-1.png'
                },
                {
                    alias: 'mountain2',
                    src: 'mountain-2.png'
                },
                {
                    alias: 'mountain3',
                    src: 'mountain-3.png'
                },
                {
                    alias: 'mountain4',
                    src: 'mountain-4.png'
                }
            ],
        },
        {
            name: 'ground',
            assets: [
                {
                    alias: 'dirt1',
                    src: 'dirt-1.png',
                },
                {
                    alias: 'dirt2',
                    src: 'dirt-2.png',
                },
                {
                    alias: 'dirtTop',
                    src: 'dirt-top.png',
                },
                {
                    alias: 'gold',
                    src: 'gold.png',
                },
                {
                    alias: 'water',
                    src: 'water.png'
                },
                {
                    alias: 'waterTop',
                    src: 'water-top.png'
                }
            ],
        },
        {
            name: 'characters',
            assets: [
                {
                    alias: 'sheep',
                    src: 'sheep.png'
                }
            ]
        }
    ]
} as AssetsManifest;
