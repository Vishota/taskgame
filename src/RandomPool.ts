type RandomDescription<T> = {
    weight: number,
    value: T
}[]

export default class RandomPool<T> {
    private pool: [number, T][] = []
    constructor(description: RandomDescription<T>) {
        const weightSum = description.reduce((s, x) => s + x.weight, 0);

        let sum = 0
        description.forEach(v => {
            const t = v.weight / weightSum
            this.pool.push([t + sum, v.value])
            sum += t
        })
    }
    get value(): T {
        const random = Math.random();

        let i = 0
        while (i < this.pool.length - 1) {
            if (random > this.pool[i][0] && random < this.pool[i + 1][0]) {
                break
            }
            i++
        }

        i = i == this.pool.length - 1 ? 0 : i + 1


        return this.pool[i][1]
    }
}

const o = [
    [ 0.2, 'a' ],
    [ 0.5, 'b' ],
    [ 1, 'c' ]
]