const rawData = fs.readFileSync('input.json');
const input = JSON.parse(rawData);

function parseRoots(json) {
    const { n, k } = json.keys;
    const roots = [];

    let count = 0;
    for (let key in json) {
        if (key === "keys") continue;
        if (count >= k) break;

        const base = parseInt(json[key].base);
        const value = json[key].value;
        const root = parseInt(value, base);
        roots.push(root);
        count++;
    }

    return roots;
}

function fromRoots(roots) {
    const N = roots.length;
    let coefs = Array(N + 1).fill(0);
    coefs[N] = 1;

    for (let i = N - 1; i >= 0; i--) {
        for (let j = N - i; j >= 1; j--) {
            coefs[N - j] -= roots[i] * coefs[N - j + 1];
        }
    }

    return coefs;
}

// Run the logic
const roots = parseRoots(input);
const coefs = fromRoots(roots);

// Output only the first coefficient (constant term)
console.log(coefs[0]);