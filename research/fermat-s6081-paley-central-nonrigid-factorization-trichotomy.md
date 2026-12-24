# S6081 — factorization trichotomy of the rare symmetric Paley-central children

Source: [minimal core grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_minimal_core_grammar_20261122/README.md), equation (2). For prime p=2m+1=3 mod4, m>1, Paley deletion at the central mask weights m,m+1 gives an exact cyclic stabilizer inventory. The archive proves almost all these children are rigid. **We resolve the internal distribution of the exceptional nonrigid population**, showing a structural p/semiprime/more-factors transition. This is the specified Paley-deletion fiber, not the full strong class census.

For divisors d>1 of m define C_d=binom(2m/d,m/d), U_d=p C_d. In the central layer the source subgroup count has only the no-center choice because d|m but d∤m−1. Hence the exact number M_d of weight-m masks with exact stabilizer d satisfies
M_d=U_d−Σ_(d|e,e>d) M_e,
and the child class count is N_d=2d M_d/(pm)−[d=m].
The top term U_m=2p always gives **three** classes of group order m. The other d have no clone correction.

## Closed inventory over divisors

Möbius inversion gives M_d=p Σ_(d|e|m) μ(e/d) C_e for d>1. Consequently the total nonrigid ordinary classes is
```
N_nonrigid=(2/m)Σ_(d|m,d>1) (φ(d)−μ(d)) C_d − 1.
```
Indeed sum over all stabilizers weighted by d using d=Σ_(e|d) φ(e), then subtract the masks of trivial stabilizer, recovered by Möbius inversion. This collapses the source triangular recursion to an explicit divisor sum. The subtraction of one is the actual clone collision, not a rounding correction.

## Prime, square and two-prime interfaces

If m is prime, the exact nonrigid class count is always **3**, all C_m, independently of the much larger rigid layer. At m=r², r prime, the only other positive order is r, with
N_r=2(C(2r,r)−2)/r, N_m=3.
If m=rs with distinct odd primes r<s, every nonrigid class has order r,s,rs and
N_r=2(C(2s,s)−2)/s,
N_s=2(C(2r,r)−2)/r,
N_rs=3.
Both formulas include all nonrigid classes, not merely a lower bound from explicit rotations. For example m=9,p=19 gives N3=12,N9=3; m=15,p=31 gives N3=100,N5=12,N15=3. With r,s→∞ along any admissible primes p=2rs+1, the probability ratio of order s versus r under a uniform nonrigid class is asymptotic to (s/r)^(3/2) 4^{r−s} by Stirling. If s−r stays equal to a fixed gap Δ on some sequence, both stabilizer strata have nonzero limiting proportions: r has 1/(1+4^−Δ), s has 4^−Δ/(1+4^−Δ). This is a conditional asymptotic along such a sequence, not a claim that infinitely many such prime triples exist. If s−r→∞ the smallest divisor dominates, even if r is fixed. The square case also concentrates on r.

## Three or more factors force one exceptional symmetry scale

Let d be the least prime factor of odd m and Ω(m)≥3, counting repetitions. Then d≤m^(1/3). For any larger divisor e>d, e≥d+2, so
m/d−m/e ≥2m/[d(d+2)]=Ω(m^(1/3)).
Use 4^k/(2k+1)≤binom(2k,k)≤4^k. Hence C_e/C_d≤polynomial(m)·exp(−c m^(1/3)), for an absolute c>0. There are at most m divisors, and the automorphism weighting ratio e/d adds at most another factor m. Therefore M_d=(1−O(exp(−c' m^(1/3)))) p C_d, and the total nonrigid class count from all larger divisors is exponentially smaller than N_d. In this regime **the least-prime stabilizer accounts for 1−O(exp(−c' m^(1/3))) of the nonrigid isotypes**, with absolute c'>0. This controls exceptional symmetry uniformly along every such Paley-prime sequence. It is not generally correct to infer dominance just from m→∞ without inspecting the semiprime gap.

134 exact prime/square/semiprime Paley inventory checks at p≤3000 agree with the source descending recursion. Example p=71,m=35 has 980 order5,100 order7,3 order35 nonrigid classes; p=43,m=21 has 980 order3,12 order7,3 order21. No new group order is inferred from these numerical coincidences.

Three roots: the target-capped strong-core recursion, the first nonunique rigid H9 scalar fiber, and the Paley affine fixed-point stabilizer grammar. This separates how often a symmetry occurs in a fixed count fiber from the arithmetic possibility of that symmetry. Compare Kaczynski's all-order fixed-count semicomplete prime-core strata: both factorization types matter, but here it is the affine multiplier order rather than the Hamilton count factorization. The prime/semiprime/more-factors split gives an exact model of the user's p,p³,p²qr themes without claiming it classifies all automorphism towers, proves Chan–Pak, or determines a Fermat-prime cutoff.
