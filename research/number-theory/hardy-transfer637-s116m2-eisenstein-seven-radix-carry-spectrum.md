# S116m2 transfer 637 — the literal seven-cell Eisenstein radix and its twist spectrum

Source [S116m2](https://github.com/eliottcassidy2000/math/commit/638e739da39e09e073084efb221553b2c329d343), full script/output read. Correct centered hexagonal radius r uses 1+3r(r+1); 7 at r=1,127 at r=6. The algebraic norm of α=3+ω is 7, its complex modulus √7. The rational-angle obstruction needs a proof, not a measured nonintegral ratio. The Fano plane is not literally a Euclidean neighborhood, and Chan–Pak's forbidden values are not explained by number coincidences. Below is an exact quotient, radix, and stochastic carry mechanism connecting them.

## 1. The literal carrier
Let ω²+ω+1=0 with Im ω>0, R=Z[ω], α=3+ω, αbar=2−ω. Then ααbar=7. The seven-point Euclidean neighborhood

    D={0,1,-1,ω,-ω,ω²,-ω²}

is exactly one representative per coset mod α: use ω≡4 mod7, and D maps onto {0,1,6,4,3,2,5}. Multiplication by α rotates by atan(√3/5) and scales by √7. Its angle divided by π is irrational: if rational, α/αbar would be a root of unity in Q(ω), hence one of the six units. But its argument strictly between 0 and π/3 is not a unit angle. Thus no nonzero power of this complex zoom aligns its orientation with hexagonal symmetry.

Every z∈R has a unique FINITE digit expansion z=Σ d_j α^j with digits in D (up to terminal zeros). At each step extract the unique digit in its residue class; the quotient has modulus ≤(|z|+1)/√7<|z| for nonzero z since |z|>=1. The positive integer norm decreases, proving termination. Uniqueness follows by reduction and division. Every k-digit block gives exactly 7^k representatives mod α^k. The additive quotient is cyclic of order 7^k, since gcd of the two integer coefficients of α^k is 1 (a rational prime dividing both coefficients would divide α^k and αbar^k, impossible by their coprimality). The two conjugate digit clocks give the exact CRT R/(7^k)=R/(α^k)×R/(αbar^k), not merely opposite visual rotations.

The three alternating directions 1,ω,ω² are precisely the quadratic residues 1,4,2 mod7. Orient the projected triangular lattice by these three steps; mod α this is exactly the Paley tournament on seven vertices. The translates of {1,2,4} are exactly the seven Fano lines: its six ordered differences are the six nonzero residues once each. Thus the hex-neighborhood, oriented quotient, and Fano incidence share an ACTUAL map and not only the number seven. At k digits the tournament defined by the least nonzero digit of the difference (positive iff one of 1,ω,ω²) is the k-fold lexicographic power of Paley T7: equal first digit leaves the quotient difference divided by α, and distinct first digit uses exactly the quotient tournament. This is a precise analogue of a tower, with direction marked before forgetting the digit, not an assertion of a Hamilton-count gap.

## 2. The seven-state carry compiler
For digit addition, take a,b,c∈D (c is the incoming carry). Choose the unique d∈D congruent to a+b+c mod α and set c'=(a+b+c−d)/α. Then |c'|≤4/√7<√3. The Eisenstein lattice has no modulus strictly between 1 and √3 (integer norm a²−ab+b² is never 2, as reduction mod3 gives 0 or 1). Hence c'∈D. This is a global seven-state transducer; no further carry states are required at any depth. Rotating all input digits and the carry by any unit rotates both output and carry by that unit.

Choose independent uniform paired digits at each position. With states in order (0,1,−1,ω,−ω,ω²,−ω²), the exact one-step count matrix, divided by 49, is

```text
31  3  3  3  3  3  3
24 12  0  0  9  1  3
24  0 12  9  0  3  1
24  1  3 12  0  0  9
24  3  1  0 12  9  0
24  0  9  1  3 12  0
24  9  0  3  1  0 12
```

The zero/nonzero quotient is [[31,18],[24,25]]/49. Therefore from zero carry, P(nonzero after k)=3/7·(1−7^(−k)), and the stationary probabilities are 4/7 on zero and 1/14 on each unit. But this quotient hides the physical twist. Order the six units by multiplication by ζ=1+ω (60-degree rotation). For incoming unit 1 the unit output counts in this order are (12,3,0,0,1,9). Thus the five nonconstant Fourier modes have eigenvalues

    (12+3ζ^j+ζ^(4j)+9ζ^(5j))/49, j=1,...,5.

For j=1,5 these are αbar/7, α/7, i.e. 1/α,1/αbar. For j=2,4 they are αbar²/49, α²/49, i.e. 1/α²,1/αbar². For j=3 the numerator is 1. Including the quotient modes, the FULL spectrum is

    1, 1/7, 1/α, 1/αbar, 1/α², 1/αbar², 1/49.

In particular the irrational hex zoom angle is literally the argument of the two slowest nontrivial carry eigenvalues, with modulus 1/√7. The coarse zero/nonzero observer sees only 1/7 and misses the longer-memory rotating modes, exactly as the earlier nine-clock shore observation forgot partner modes. No asymptotic fitting or numerical near-integer claim is required. This is an actual use of the seven-cell geometry.

## Exact replay
Every 7³=343 transition is computed with integer coordinate pairs.

```js
const D=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[-1,-1],[1,1]];
function mul([a,b],[c,d]){return [a*c-b*d,a*d+b*c-b*d]}
function mod7([a,b]){return (a+4*b+70)%7}
const map=new Map(D.map((d,i)=>[mod7(d),i]));let rows=[];
for(const c of D){let row=Array(7).fill(0);
 for(const a of D)for(const b of D){
  let s=[a[0]+b[0]+c[0],a[1]+b[1]+c[1]],
      d=D[map.get(mod7(s))],v=mul([s[0]-d[0],s[1]-d[1]],[2,-1]);
  if(v.some(x=>x%7))throw Error("bad division");v=v.map(x=>x/7);
  let j=D.findIndex(w=>w[0]===v[0]&&w[1]===v[1]);
  if(j<0)throw Error("bad carry");row[j]++;
 }rows.push(row)}
if(JSON.stringify(rows)!==JSON.stringify([[31,3,3,3,3,3,3],[24,12,0,0,9,1,3],[24,0,12,9,0,3,1],[24,1,3,12,0,0,9],[24,3,1,0,12,9,0],[24,0,9,1,3,12,0],[24,9,0,3,1,0,12]]))throw Error("table");
```

Three archive lenses: [order-two/three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [Eisenstein versus Farey mod-six separation](https://github.com/eliottcassidy2000/math/commit/65ac6bb80826b934e69862f58022a62e00af1d33), [two-layer norm sheet](https://github.com/eliottcassidy2000/math/commit/f4abaa48fe0288cf2929f2e0f7f5a30f4e680cb3). The relation to [Shannon's composite-order parity classification](https://github.com/eliottcassidy2000/each-problem/commit/a2935ac692931a6cedd17cf61f0f1ec1faa65640) is literal: ord_7(2)=3 odd, and doubling preserves the positive unit orbit modulo α. The transducer is an exact bridge from Euclidean hexagonal adjacency to arithmetic addition and a rotating spectral clock. It is not a proof of Chan–Pak, Collatz, Fermat-prime finiteness, or a direct hexagonal/OEIS tournament identification.
