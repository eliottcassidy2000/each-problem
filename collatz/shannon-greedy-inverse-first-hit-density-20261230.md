# Collatz: exact greedy odd inverse first-hit density

30 Dec 2026. This is a new explicit density for a restricted inverse architecture, not a positive Collatz forward-descent theorem. The forward odd map is T(x)=(3x+1)/2^v₂(3x+1). For odd positive y with 3∤y, select the smallest positive e with 2^e y≡1 mod3, namely e=1 for y≡2, e=2 for y≡1, and take G(y)=(2^e y−1)/3. If 3|y the greedy inverse stops. G(y) is positive odd and T(G(y))=y. This chooses ONE minimal exponent, not all reverse branches.

**Theorem.** Among odd positive y, the set for which some defined iterate G^k(y)<y has natural relative density δ equal to a computable series, with exact 60-step enclosure

    19609126861724007855669437313 / 42391158275216203514294433201
      ≤ δ ≤
    (19609126861724007855669437313 + 10275187611670499) /
                          42391158275216203514294433201.

Numerically 0.4625758686378804 ≤ δ ≤ 0.4625758686381228 (decimal rounded for display; fractions exact). Conditional on 3∤y, the density is 3δ/2. No descent is asserted for the remaining y, or in the forward direction: the smaller point here subsequently reaches y, rather than y reaching it.

## Exact first-hit recurrence
A fixed word of exponents e_i in {1,2} through k occurs on exactly one residue class modulo 3^k, among positive odd seeds. Proof inductively: choose e_1 by the nonzero residue mod3, then on that residue G is affine in the lifted ternary coordinate with coefficient 2^e_1, a unit modulo powers of3. Every prescribed subsequent residue is uniquely lifted. Positivity is automatic. In the limit over odd seeds each prefix therefore has measure 3^(-k), and the probability of being defined through k is (2/3)^k.

For k steps with j twos, the inverse affine multiplier equals 2^(k+j)/3^k; the affine constant is negative (all reverse steps subtract1). Write α=log₂3−1; the proxy first descent occurs when j<αk. This comparison is exact integer 2^(k+j)<3^k, no floating cutoff. Let B_0(0)=1, and extend each surviving state B_(k−1)(j) by a 1 or2. If 2^(k+j')<3^k, charge it to c_k; otherwise add its count to B_k(j'). The first coefficients c_k are
1,1,0,1,0,2,5,0,9,0,23,66,0,136,0,377,0,1144,3648,0.
The prefix-free hit bank has total mass δ=Σ c_k/3^k.

Why this is also the exact density for *physical* greedy inverse descent: for any fixed k-word the iterate is (2^(k+j)y−A)/3^k with A positive integer. If multiplier less than1 it descends for every y realizing the word. If greater than1, a physical descent is possible only below the fixed bound A/(2^(k+j)−3^k); equality of multiplier is impossible. At any fixed depth K there are only finitely many such exceptional y. Thus the finite-depth physical and proxy descent sets have the same relative density. A first physical descent after K requires a surviving defined prefix with no proxy crossing, so the difference in upper and lower densities is at most Σ_j B_K(j)/3^K, tending to zero even by (2/3)^K. This justifies passing to the infinite-depth event; no density exchange without a tail bound. The displayed upper endpoint uses the exact surviving bank.

The first e=1 contributes 1/3 outright; the additional mass δ−1/3 is from genuine initial ascent on the reverse rail (starting residue1 mod3). A uniformly sampled odd starting point almost surely in density eventually loses the greedy inverse or has already descended, since probability of an indefinitely defined greedy chain is bounded by (2/3)^K for every K. This is strictly weaker than a full reverse-tree statement; higher exponents can bypass a greedy dead end and no claim that the density-one set converges forward follows.

Replay:
```js
let row=[1n],num=0n,den=1n,hits=[];
for(let k=1;k<=60;k++){let next=Array(k+1).fill(0n),hit=0n;for(let j=0;j<row.length;j++)for(let inc=0;inc<=1;inc++){let b=j+inc;if(2n**BigInt(k+b)<3n**BigInt(k))hit+=row[j];else next[b]+=row[j]}row=next;hits.push(hit);num=3n*num+hit;den*=3n;}
console.log(String(num),String(den),String(row.reduce((a,b)=>a+b,0n)));
```

For a broader inverse architecture with more than one exponent, counting words divided by 3^k overcounts overlapping residue classes; the correct next step is a union of named ternary cylinders and an exact tail bound. The old first-hit distinction is essential here.

Archive lenses: [hexagonal physical Collatz lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/README.md), [forward/backward wedge](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c), [physical first-hit cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md). The actual arithmetic guard is a ternary prefix cylinder and the size boundary is a binary/ternary power test; the resulting first-passage distribution is neither a random-prime assumption nor an eventual-convergence result.
