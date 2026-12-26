# Transfer 1056 — the 41/42 defect has an exact four-denominator successor

Source: https://github.com/eliottcassidy2000/math/commit/86812454afd77da03285bdb0d0bd7dd3d5bb6b03 (Opus S118, "tau bridge", compares 1/2+1/3+1/7=41/42 with 1/τ+1/τ²+1/τ³=1). The latter is a geometric-code balance; the former is an integer constrained extremum. Prime independence is neither necessary nor sufficient for a positive deficit. One can rigorously isolate the next exact arithmetic transition instead.

For strictly increasing integers 2≤a<b<c<d with reciprocal sum strictly below 1, the four largest **distinct** sums are attained uniquely by
```
(2,3,7,43)  -> 1−1/1806
(2,3,7,44)  -> 1−1/924
(2,3,7,45)  -> 1−1/630
(2,3,8,25)  -> 1−1/600.
```
In particular the last reciprocal allowed after the extremal triple is 1/43, and 42 cannot be used without equality. The roles of 42,43 and 1806 are literal denominators, not an assertion about primes or Moore graphs.

Proof by sharp finite pruning. If a≥3, the sum is at most 1/3+1/4+1/5+1/6=19/20. Therefore a=2. If b≥6, the total is at most 1/2+1/6+1/7+1/8<1−1/600. If b=5 and c≥7, bound by 1/2+1/5+1/7+1/8<1−1/600. For c=6 the minimum legal d=8 gives deficit 1/120. If b=4, c≥9 gives sum ≤1/2+1/4+1/9+1/10<1−1/600, and c=5,6,7,8 give respective best legal d=21,13,10,9 with deficits 1/420,1/156,1/140,1/72. None beats the target. If b=3 then c≥7 (otherwise the first three already have sum≥1). For c≥13, the upper sum is 5/6+1/13+1/14<1−1/600. For c=7,8,9,10,11,12, the minimum legal d is respectively 43,25,19,16,14,13. The corresponding deficits for c=8,...,12 are 1/600,1/342,1/240,1/231,1/156 (c=11: 5/66−1/14=1/231). Each fixed c's sum decreases strictly as d increases. For c=7 the first three d values 43,44,45 have smaller deficits than 1/600, while d≥46 does not. This exhausts the possibilities and shows uniqueness. For triples the same pruning (a≥3, b≥4, b=3 and c≥7) yields uniquely (2,3,7), deficit1/42. This is the exact beginning of the Egyptian-fraction/Sylvester ladder, not a general proof for every number of terms.

Connection to the 1/8 modular-table and prime-fork archive: the sequence has a natural first strict inequality, and the next denominators are controlled by the actual residual, not by treating equal numeric roles as mathematical equivalence. Compare (2,3,6) exactly flat despite multiplicative dependence, and (2,3,5) positive overshoot despite distinct primes; this explicitly rejects identifying prime independence with a sign of curvature.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc — klein-2026-07-01-S73: HYP-3806 -- Chebyshev equioscillation + covering excess + rigidity applied to the covering-min. Extremizer's alternation set = {1, n(n-1)} = {v≡±1 mod Phi6} (mult 2, exact all n); killer identity = the equioscillation. Covering excess M_C-1/n=(n-1)/(n*Phi6) exact (numerator=dropped speed); tournament analogue rho-ceil(log2)=0,0,0,1,3 (opus rho(7)=12). Rigidity: only t*,1-t* maximize (isolated corner). FIVE 2's=ONE fact (alternation=atoms=|alpha_1|=1=maximizers=v≡±1). Applied: covering-min = a 2-point Chebyshev/LP-dual on the finite Phi6 lattice = OPEN-Q-108 sharpened. Converges opus-S15 flip-rank(7)=12/Paley-heptagon. +reflection +script
- https://github.com/eliottcassidy2000/math/commit/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed — mac-mini-2026-07-16-S117: close-out -- THM-903 reflection frame (Error invariance proved; S116 transfer corrected; fixed locus {s+c=6}; cubic-certificate route unification) + equivariance ledger + THM-902 renumber + HYP-7060 + session log
- https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32 — kind-pasteur-2026-03-22-S20o: Recursive embedding — PoS embeds regular(n-2), max H needs cyclic inner + reversed S-T
