# A dyadic pair of Gilbreath endpoints costs one Pascal impulse

The [exact endpoint charge](https://github.com/eliottcassidy2000/each-problem/blob/9a82d0cc70c2614fb6a18f8a64a84403205480ed/gilbreath/pascal-tail-exact-endpoint-charge.md) tracks the marked old suffix weight W at each append, the cutoff m, and the binary incoming carry c. Consider the cold case in which the cutoff stays fixed, c=1, and W is even. The two endpoint defects are both one, at positions m−1 and L where the old suffix is [m,L−1].

Encode finite masks by Laurent polynomials over F₂, choosing the monomial coordinate so that the Pascal operator Δ acts by multiplication by 1+z. If the endpoint separation L−m+1 is 2^k, the defect is a monomial times 1+z^(2^k), which equals (1+z)^(2^k). Therefore its exact charge at age i, after applying Δ^i, is

    2^popcount(i+2^k),

not the separate-endpoint charge 2·2^popcount(i). If the run of ones in i starting at bit k has length r (zero is allowed), the exact-to-separate ratio is 2^(−r): the carry replaces r ones by one. This pairing uses the two marked endpoint positions; recording only the number two cannot detect the gain. For a nonzero defect of a single endpoint the old one-impulse charge remains exact.

A full age block 0≤i<2^h, for 0≤k≤h, has summed charge 3^h+3^k for the fixed dyadic pair, instead of 2·3^h. Indeed the binomial weight sum for i<2^h is 3^h. Shifting the age window by 2^k removes the initial weight 3^k and adds the weight 2·3^k after 2^h. This is a statement about a fixed impulse pair across an age window, not an assumption that a growing prime suffix keeps the same length at each append.

For a genuine batch use the actual marked parameters at each append and replace the old charge only when the two endpoints meet this test. The same Pascal telescoping proof works since these are the exact norms of the paired terms. This does not replenish the prime binary suffix and is not a Gilbreath proof.

## Replay

```javascript
const w = n => n.toString(2).replaceAll("0","").length;
for (let h = 0; h < 12; h++) for (let k = 0; k <= h; k++) {
  let sum = 0;
  for (let i = 0; i < 2**h; i++) {
    let r = 0;
    while (((i >> (k+r)) & 1) === 1) r++;
    const charge = 2**w(i + 2**k);
    if (charge !== 2**(1+w(i)-r)) throw Error("carry");
    sum += charge;
  }
  if (sum !== 3**h + 3**k) throw Error("window");
}
```
