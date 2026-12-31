# Finite ternary decoding from smaller-ancestor bits

Let D* be the backward Syracuse shadow from the [reviewed all-length density proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6), and D_k its truncation at depth k. Let g(n) indicate whether the positive odd integer n has a smaller positive odd Syracuse ancestor. For each d≥1 and 0<ε<1/2, **a deterministic bank of O((d+log(1/ε))3^(γd)) nonnegative even shifts decodes n mod 3^d from g(n+shift) with limiting error at most ε**, for odd sampling and prime sampling. One may take γ=19/[14(log₂3−1)]−1≈1.320051. The largest shift is <2·3^k with k=O(d+log(1/ε)). The decoder corrects an additional c·3^(−γd) fraction of arbitrary bit errors, for an absolute c>0, on the same high-density set. This is a statistical decoder with a finite, explicitly searchable bank, not a decoder at every integer.

## Separation input and its finite certificate

Every unit d-ball contains a D* subball at depth L(d)≤(1+γ)d+O(1). To replay this, minimize the sum of m inverse exponents keeping all m outputs units, on each unit class mod 3^(m+1). For a candidate b≤4m, reduce z=2^b y−1 modulo 3^(m+1), require 3|z and 9∤z, and use cost b plus the previous minimal cost at z/3. Initialize with cost zero on both units modulo 3. The all-class maxima for m through 14 are 4,7,10,12,14,17,19,21,23,25,27,29,31,33. A single step of cost at most 4 always exists because the two exponents of the right parity in 1,…,4 give powers differing by a factor 4 mod 9. Work through the d−1 initially usable trits in blocks of 14 of cost ≤33, then handle the bounded remainder. The last known unit trit specifies an integral step of cost ≤2 and its image fills Z_3. Append ones until the exponent sum falls strictly below the length times log₂3; this cuts out the announced subball and agrees with all d prescribed trits.

For t with ternary valuation j≥1, rotation by t cycles the 3^(L(j)−j) depth-L(j) subballs of every unit j-ball. Each complement point in that j-ball visits its forced yes subball in one such cycle, hence lies in a translate of the mismatch set by one of these steps. Summing over unit j-balls gives
```
mu(D* △ (D*+t)) ≥ (2/3−mu(D*))·3^(j−L(j)) ≥ c0·3^(−γj).
```
For j=0 the mismatch is 2/3: g* is zero on coset 0 and one on coset 2, and any unit shift permutes the three shores, so the residual shore contributes complementary masses. The reviewed proof gives mu(D* minus D_k)=O(r^k), r<1.

## Finite robust bank

Put δ=c1·3^(−γd) with c1 small enough for the separation bound. Choose k≥d so its omitted Haar mass is ≤c2 εδ for a small absolute c2. This takes k=O(d+log(1/ε)). On the finite group Z/3^k, any two inputs a,b that differ mod 3^d give different truncated bits at a uniform translated offset with probability at least δ, by the full-shadow separation minus twice the truncation error.

Take M independent uniform offsets in this group. For a fixed pair a,b as above the Hamming distance of the two observation strings is <Mδ/2 with probability at most exp(−Mδ/8). Union bound over fewer than 3^(2k) pairs gives a deterministic bank achieving distance ≥Mδ/2 simultaneously, for M=ceil(24k/δ), for instance. Repeated offsets are permitted and only improve the stated distinct-query bound. Replace each offset by its unique even representative in [0,2·3^k). The decoder chooses a nearest truncated string among all 3^k states and outputs its class mod 3^d. The distance property ensures correct output whenever the observed string differs from the true truncated one in fewer than Mδ/4 positions.

For Haar x, the mean fraction of discrepancies between the full and truncated strings is exactly the omitted tail mass, no independence required. When x is Haar conditioned to be a 3-adic unit, it is at most 3/2 times that mass. Markov gives probability ≤ε of exceeding δ/8 after reducing c2. This leaves an additional δ/16 error fraction for arbitrary flips. Finite-shift total variation transfer of the physical bits follows from truncating the shifts, counting the resulting classes (for primes using Siegel–Walfisz or the fixed-modulus prime number theorem and the absolute restart tail), then sending the truncation depth to infinity. For each fixed d,ε the bank is fixed; no assertion about growing d in physical X follows from this argument.

## Replay for the block bound

```js
function tab(K){let p=[0,0,0],out=[];for(let h=1;h<=K;h++){let m=3**(h+1),a=1,pow=[1],g=new Uint8Array(m),mx=0,ct=0,wit=0;for(let b=1;b<=4*h;b++)pow.push(a=(2*a)%m);for(let y=1;y<m;y++)if(y%3){let best=4*h+1;for(let b=2-y%3+1;b<best&&b<=4*h;b+=2){let z=(pow[b]*y+m-1)%m;if(z%9){if(z%3)throw Error("parity");best=Math.min(best,b+p[z/3]);}}if(best>4*h)throw Error("bound");g[y]=best;if(best>mx){mx=best;ct=0;wit=y;}if(best===mx)ct++;}out.push([h,mx,ct,wit]);p=g;}return out;}
console.log(tab(14));
```
All modular products here are below 3^30<2^53. The greedy bound caps each candidate exponent and also provides an input-integrity check for the table.

## Archive connections

The [order-five Cheeger census](https://github.com/eliottcassidy2000/math/blob/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0/04-computation/concrete_cheeger_s92v.py) measures a worst named cut, rather than the average orbit: here the separation margin must also hold for every pair of different target classes. The [factorial carry collar](https://github.com/eliottcassidy2000/math/blob/cb47e3be370e1e18826d663936d5e6b5c6a50bce/01-canon/theorems/THM-4250-odd-core-suffix-lift-automaton-and-density-one-compiler.md) uses a sufficient suffix, not a necessity criterion: the decoder similarly uses only one yes-cylinder per unit ball. The [vertex-budget/height separation](https://github.com/eliottcassidy2000/math/blob/4668c20be18cddd84e578dfb444d303a04afaaec/05-knowledge/results/height23_three_moves_midpoint124_126_20261130/README.md) suggests keeping bank size and maximum shift separate, since the latter is much larger here.
