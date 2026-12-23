# S5947 — exact fractal plateaus for compatible unit marks under an absolute height ceiling

Source [common marked lift and the obstruction at 19](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_ray_mark_height_20261209/README.md). The source exhibits a coherent marked unit at every finite depth, requiring height of order 19^k, whose infinite limit is not an ordinary totally positive unit. We classify intervals of relative-height ceilings by their exact (p)-adic dimension, not merely the existence of a single adverse mark. Input [S5946 balanced gap hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/ce808d456885873aadf863f0ccda0a7e79f3df22), [S5944 chamber extremizers](https://github.com/eliottcassidy2000/each-problem/commit/2217e10b99c38e45c9d7238fdb6c1496890260c3), and [S5945 adaptive Tate read](https://github.com/eliottcassidy2000/each-problem/commit/182bcd1b064811a84a363859f244e2d942069c2a). Peer [Euclid's nested least unit lifts](https://github.com/eliottcassidy2000/each-problem/commit/37a60f7d9e4bb39f8648d701b0640a49f7908610) and [Parmenides's literal repair multiplicities](https://github.com/eliottcassidy2000/each-problem/commit/79ff5b92f89eeeb554df279e759c752a8f8cb860) supply the distinction between a minimum address and the entire number of physical addresses.

## 1. Sharp upper threshold for bounded zero gaps

In the normalized signed residue recurrence of S5946, consecutive nonzero-step magnitudes satisfy
```
y_(i+1)=1/p−y_i/p^(g_i+1)
```
where signs alternate and g_i counts intervening zeros. Suppose eventually g_i≤m, and set U=limsup y_i, V=liminf y_i. Then V≥1/p−U/p, U≤1/p−V/p^(m+1), so
```
U ≤ U_m = (p^(m+1)−1)/(p^(m+2)−1).
```
This upper bound is sharp: alternate gaps 0,m (including m=0 constant), reaching limiting high and low phases solving the two linear equations with equality. The corresponding low value is 1/p−U_m/p. This is a literal sign and gap clock, not a model where gap sizes are independently averaged.

The sharp lower threshold for recurring maximal gap m from S5946 is L_m=p^m/(p^(m+1)+1). For every p≥2,
```
L_m ≤ U_m < L_(m+1) < 1/p.
```
For the strict middle inequality, cross multiplication reduces to (2−p)p^(m+1)<1. Consequently for every height ceiling α in the **entire closed-open interval [U_m,L_(m+1))**, the infinite compatible marks with normalized limsup≤α consist EXACTLY of ordinary integer-return labels plus the labels whose eventual balanced digit tail has alternating nonzero signs and at most m consecutive zeros. Necessity uses L<1/p and the sharp lower threshold in S5946. Sufficiency uses the new upper bound. The classification is for these plateaus; intermediate gaps [L_m,U_m) in the ceiling parameter may have more delicate symbolic sublanguages and are not classified here.

## 2. Physical addresses and exact dimension on a plateau

Fix a sign and a starting active position. Each future nonzero versus zero decision is one binary digit, forbidden to contain m+1 consecutive zeros. It determines the sign of every subsequent nonzero step. Distinct allowed decision words give distinct congruence addresses: at their first unequal decision the two signed digits differ by ±1, which is nonzero modulo p. Arbitrary sufficiently long words satisfying the bound generate a compatible p-adic address by the corresponding signed-digit series. Choose an initial nonzero balanced residue and alternating steps; after a nonzero step all subsequent magnitudes are in (0,1/p], so the resulting residues are indeed balanced (apart from a harmless initial tie at p=2). The recurrence controls their eventual limsup, not merely a formal symbolic weight.

After a marked nonzero step the number A_n of admissible length-n decisions has
```
A_n=2^n (0≤n≤m),
A_n=A_(n−1)+...+A_(n−m−1) (n≥m+1).
```
This follows by the possible trailing zero runs 0,...,m, or by a finite state counter recording the current zero run. Let λ_m≥1 be the positive root of Σ_(j=1)^(m+1) λ_m^(−j)=1. The primitive finite transition graph gives A_n=Θ_m(λ_m^n) (m=0 trivial). At p-adic resolution p^(-n), each fixed initial cylinder therefore has exactly that exponential address count. Its Hausdorff dimension is log λ_m/log p: upper cover by its cylinders; for a lower bound, assign each complete inter-hit block of length j probability λ_m^(−j), which sums to one. The resulting measure assigns any length-n prefix at most O_m(λ_m^(-n)) mass (an unfinished block costs at most m+1 extra symbols). Cylinder mass distribution gives the lower bound. Taking the countable union of allowed finite prefixes and adding countably many eventually zero integer labels preserves the dimension.

Thus the height-ceiling set on **each** plateau has exact dimension
```
dim_H{L≤α} = log λ_m/log p,   U_m≤α<L_(m+1).
```
At m=0 this is 0 (the explicit eventual periodic equality family and integer returns). At m=1 the Fibonacci counts 1,2,3,5,8,... arise and dimension jumps to log φ/log p. At m=2 the Tribonacci counts are 1,2,4,7,13,... . At increasing m, λ_m→2, so the whole set L<1/p has dimension log2/logp, as a countable union of bounded-gap subsets. All individual finite plateaus have Haar measure zero even at p=2; for p>2 even their union has measure zero. This is exactly a Zeckendorf-type forbidden-run geometry from compatible arithmetic heights, not an identification of p-adic valuation with the tournament path count.

## 3. Transfer to the actual 19-adic totally positive unit clock

In Q(√10), ε=19+6√10, source order modulo19^k is 4·19^(k−1), and all totally positive units are ε^t. More generally any real quadratic positive cyclic unit of order h p^(k−j₀) at sufficiently deep p-adic levels (h prime to p) has the same inverse-limit exponent rail, isomorphic to Z/h × Z_p. On each initial phase the level period grows by precisely p; its least absolute-height representative is the balanced integer exponent t_k modulo that period. Hence its normalized height is
```
height_min(k)/(period(k)·h(ε)) = |t_k|/period(k).
```
This is the very same signed-digit recurrence, and the filtration metric on the coherent unit closure is equivalent up to a fixed scaling to the p-adic cylinder metric. The foregoing plateaus hold on actual finite ray marks within that closure, independently of the finite phase choice. Finite words encode distinct ray residues by exact unit order, not a redundant exponent parametrization.

At p=19, m=0 plateau [1/20,19/362) consists of countable eventually periodic or integer exponent labels. The first uncountable plateau m=1 lies at [20/381,361/6860) and has dimension log φ/log19. There are Θ(φ^n) distinct phase addresses for its n-step bounded-gap prefixes inside each fixed initial phase. The historical coherent mark −1 has balanced exponent half the period and normalized limsup exactly 1/2, far outside all these low-height plates. Thus the full compatible closure is much larger than the height-selected subspaces, even though every finite residue in the closure has an actual unit lift.

In particular a unit-coset covering radius is not a global norm bound. This quantifies the size of a possible additional real admissibility condition for a rank-one arithmetic prototype, but does not show which ceiling an absolute shtuka ought to select.

## 4. Exact finite recovery checks

Composed each periodic gap word over {0,1,2,3} of length 1 through6 for p=2,3,5,7,19 using exact rational affine fixed points. All 27,300 have U≤U_m and the strict separation U_m<L_(m+1) holds in each case. Exactly 120 words attain the universal upper bound in this test bank. The finite-state zero counter gives initial counts:
```
m0: 1,1,1,1,1,1,1,1,1,1
m1: 1,2,3,5,8,13,21,34,55,89
m2: 1,2,4,7,13,24,44,81,149,274
m3: 1,2,4,8,15,29,56,108,208,401
m4: 1,2,4,8,16,31,61,120,236,464
```
These finite checks supplement the interval/dimension proof. No global absolute-shtuka construction or effective arithmetic height inequality is claimed.
