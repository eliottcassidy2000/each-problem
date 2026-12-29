# Transfer 1512 — fixed-order odd-cycle packing crossover in the random tournament ensemble

Source [Opus Apr16 S2 exact n23 Paley/interval decomposition](https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8). Its logistic fit suggests a possible bounded α₄/α₃ ratio for the interval family. Here an exact analytical comparison model proves unbounded fixed-order ratios, including the parity oscillation, without assuming that a random tournament models the interval extremizer.

Let α_k(T) count unordered packs of k disjoint directed odd cycles of length≥3. Let T be uniformly random on n labeled sites. Define L(w)=Σ_{j≥3 odd}w^j/j=atanh(w)−w. Then for every fixed k≥1,
E α_k(T)= (n!/2^n k!) [w^n] e^{2w} L(w)^k.
Indeed a pack of prescribed lengths uses s distinct unordered edges, each must be independently oriented correctly, probability 2^{−s}. A directed cycle of length j on j named sites has (j−1)! cyclic orders; unused sites correspond to singleton factors e^z, and k! divides the ordering of cycles. Substitute w=z/2.

**Asymptotic** (fixed k, n→∞):
E α_k(T) ∼ (n!/2^n) · (e²+(-1)^{n-k}e^{−2})/(2^k (k−1)!) · (log n)^{k−1}/n.
In particular
2 E α_{k+1}/E α_k ∼ (log n)/k · (e²−(-1)^{n-k}e^{−2})/(e²+(-1)^{n-k}e^{−2}).
The weighted ratio diverges along both parity subsequences for every fixed k; no finite fixed-order stage has a limiting ratio below one in this random-ensemble expectation. This does not locate the cyclic-interval crossover, and is not an expectation of the pointwise ratio.

## Elementary coefficient proof

Write c_{k,s}=[w^s] L(w)^k. It vanishes unless s≡k mod2. For k=1, on its allowed parity c_{1,s}=1/s for s≥3. Differentiating gives exactly
s c_{k,s}=k Σ_{a≥3 odd} c_{k−1,s−a}.
For s≡k mod2 the right sum is over all nonzero coefficients of c_{k−1,t} with t≤s−3, because their parity is forced. We claim
c_{k,s} ∼ (k/2^{k−1})(log s)^{k−1}/s
along the allowed parity. The base k=1 is immediate. For k−1, summing the inductive asymptotic over every second positive integer t≤s gives 
Σ_{t≤s−3}c_{k−1,t} ∼ (k−1)/2^{k−2} · (log s)^{k−1}/[2(k−1)]
= (log s)^{k−1}/2^{k−1}.
The parity-restricted harmonic-log sum follows by integral comparison (the integrand (log t)^{k−2}/t is eventually decreasing; remove a finite prefix). Multiplying k/s proves the claim.

Finally [w^n] e^{2w}L(w)^k = Σ_{j=0}^n (2^j/j!)c_{k,n−j}. For j≤√n with allowed parity j≡n−k mod2, the above asymptotic for c_{k,n−j} is uniform, since n−j∼n and the tail of the asymptotic error tends uniformly to zero. For larger j the factorial coefficient tail is superpolynomially small, while c_{k,s}≤(s+1)^k for s≤n by simply counting the compositions with weights ≤1. Consequently the limiting multiplicative factor is the parity sum Σ_{j≡n−k mod2}2^j/j! = (e²+(-1)^{n-k}e^{−2})/2. Combining with k/2^{k−1} and k! gives the stated asymptotic. □

## Normalization cross-check

Summing over k with weight2^k including the empty pack,
Σ_k 2^k E α_k =(n!/2^n)[w^n]e^{2w}e^{2L(w)}
=(n!/2^n)[w^n](1+w)/(1−w)= n!/2^{n−1} for n≥1,
the exact random tournament Hamilton-path expectation. This confirms the factor2 and unused-site normalization without ever treating cycle reversal as a valid directed traversal.

Three archive lenses: [S2 competing crossover fits](https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Compare the [named spectral entropy threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): its logarithmic scale is a separate phenomenon, whereas here the exact harmonic odd-cycle length sum and parity-dependent unused-site factor produce the log n growth. No cyclic-interval asymptotic or Hamilton extremum claim.
