# Synchronized-pairs §§19–20: the exact height-cut class tariff is linear, even at higher ranks

Read supplied Le–Nguyen–Nguyen–Duong, Synchronized pairs in the Collatz map, printed pp59–63. §19.1 orders the gap vectors by reverse lexicographic order and reads their residue mod3; §19.2 gives exact whole-class ternary coefficient cancellation and prefix counts by signed block sums. §20 groups parity words, charges each omitted gap class to its own smallest integer, then uses stopped signed tests on the original denominators and a later-even-run removal injection to retain the same integers. The source's maximum-cut class penalty is the only element strengthened here.

In source notation let f count any one residue in a nonempty prefix of N members of a rank-r gap class. For every r≥2 and 19/54≤c≤2/5,

    f−cN ≤ 3−6c.

This replaces the constant 8/9 used for r≥3 in (19.6), matching it at c=19/54 and strictly improving it thereafter. It is sharp for every formal rank≥2, and the witness is physically realizable.

## Proof and finite check

The source gives (19.5), namely 54f−19N≤48, and the rank estimate 3f−N≤2i where i is the largest coordinate positive anywhere in the retained segment (or 1 if all are zero). Its proof also gives 54f−19N≤0 when i≥4 (N≥h_2(3^(i−1))>36i), or when i≤3 and N≥108. In these cases f−(2/5)N≤0 as 2/5>19/54.

It remains i=1,2,3 and N≤107. The source weights are w_j=3^(j−1), signs sigma_j=±1, total budget A=sum w_j a_j including w_0=1. Enumerate coordinates from i to 1 in increasing order, with residue phase sum sigma_j a_j. For A>106 the first 107 outputs already occur with all j≥2 zero and a_1=0,...,106, so no new prefix arises. Across A=0,...,106 and all signs, the following exact integer replay gives both endpoint maxima:

    max(54 f−19 N)=48,
    max(5 f−2 N)=3.

The second is a new endpoint check on the same 131,124 source prefixes. The first gives f−cN≤8/9 at c=19/54; the second gives f−cN≤3/5 at c=2/5. Since both sides of the desired inequality are affine in c and agree with these endpoint bounds, interpolation proves it throughout the closed interval, including the large N cases already handled.

Witness: A=4, first two signs −1,−1. The first six phases run 0,2,1,0,2,2, with counts (2,1,3). Any rank r≥2 has the same first six if all other coordinates vanish (higher weight≥9), so f−cN=3−6c. To realize these signs choose base initial even run e0=9 and next run e1=1, giving first two odd positions 9 and 11. For r≥2 choose other even runs zero and J=r. The prescribed inverse word requires a single solvable target congruence modulo 3^r (2 invertible), and choosing a sufficiently large positive target in that class makes the start positive. The source order/residue lemma then realizes the entire gap class and its first six members. The chosen residue may be translated by x*, which does not affect the maximum f. This does not assert that the maximal class necessarily occurs at the source's maximizing cutoff X.

## Consequence in §20

When r≥3 and c in the stated range, charge each omitted class by the improved tariff. In Theorem 20.1 the signed-weight lower bound delta=1−u−v(c+B_r(c)u^(2K)) increases by v(6c−19/9)u^(2K) relative to the printed 8/9 constant. Since smaller ranks satisfy their own bound (including 1−c≤3−6c), the same proof and counting injection apply unchanged. Theorem 20.3's eta increases by the corresponding quantity divided by 1−c. This is a valid improvement at a fixed c>19/54; no claim that it improves the globally optimized c,K or establishes the large-deadline upper bound. As in the paper, arbitrary exclusions can defeat a class prefix bound, and the joint signed mass of many classes remains the key missing step.

## Integer replay
```js
let best=Array(108).fill(-1),wit=Array(108),checked=0;
for(let r=1;r<=3;r++)for(let sig=0;sig<1<<r;sig++)for(let A=0;A<=106;A++){let counts=[0,0,0],N=0;const a=Array(r).fill(0);function go(j,B,ph){if(N>=107)return;if(!j){N++;counts[(ph+300)%3]++;let f=Math.max(...counts);if(f>best[N]){best[N]=f;wit[N]={r,sig,A,a:a.slice(),counts:counts.slice()}}checked++;return}let w=3**(j-1);for(let l=0;l<=Math.floor(B/w)&&N<107;l++){a[j-1]=l;go(j-1,B-w*l,ph+((sig>>(j-1)&1)?1:-1)*l)}}go(r,A,0)}
let D=-Infinity,E=-Infinity;for(let n=1;n<=107;n++){D=Math.max(D,54*best[n]-19*n);E=Math.max(E,5*best[n]-2*n)}if(D!==48||E!==3)throw Error('endpoint');let active=[];for(let n=1;n<=107;n++)if(best[n]>=0){let lo=19/54,hi=2/5;for(let m=1;m<=107;m++)if(m!==n&&best[m]>=0){let c=(best[n]-best[m])/(n-m);if(n>m)hi=Math.min(hi,c);else lo=Math.max(lo,c)}if(lo<=hi+1e-14)active.push({n,f:best[n],lo,hi,witness:wit[n]})}console.log({active,checked,D,E})
```

Archive lenses: [prime-gap envelope of disjoint Gilbreath grafts](https://github.com/eliottcassidy2000/math/commit/1802c6a4ab7808425036d3e64122e154f0a1b786) keeps the actual cap and named tests, not generic parity; [prefix cuts versus exact moments](https://github.com/eliottcassidy2000/math/commit/1e81bb15931be8ac1854faf9fb300c99d193ce50) uses a piecewise affine hinge envelope; [mature prefix envelopes for unbounded residue collisions](https://github.com/eliottcassidy2000/math/commit/77dba371a941ba5858b808d3e026c4b8c4a0c8f1) prices a common envelope before sums. Parmenides's [clipped panel deletion charge](https://github.com/eliottcassidy2000/each-problem/commit/759260dbb814af05abf1fa8ee494f53860a005b5) likewise requires retaining the common marks rather than charging arbitrary exclusions. No ordinary convergence proof.
