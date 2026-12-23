# S158: exact component-budget counts and height asymptotics for the square-sum product code

Rotation 68/5413. Historical [S158 contiguous interval chains](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md) supplies actual orientations with H=265∏_(j∈S)(1+2^j) for every finite S⊂{4,5,...}; [Zeckendorf code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/ZECKENDORF.md) gives integral decoding of nonconsecutive addresses. We quantify the exact diversity of these codes at a fixed strong-component budget, in both label cutoff and Hamilton height, including the difference between an anchored run and an isolated run. No spectrum coverage is claimed.

## 1. Exact component count and finite index cutoff

Write H(S)=265∏_(j∈S)(1+2^j). Every finite set S is uniquely decoded from H: after dividing by265, the least exponent of a nonempty product is exactly v2(product−1); divide its factor out and repeat. This argument needs only distinct exponents, not the Zeckendorf guard. Thus counting S is counting distinct H, not word presentations.

A consecutive run of indices [a,a+ℓ−1] corresponds to a chain of reversed square-sum edges T_j←T_(j+1), T_j=j(j+1)/2. Each interval between endpoints is strongly connected (a single reverse chord closes its forward path), and consecutive intervals share one endpoint. Their union is therefore one strong component. Nonconsecutive runs are separated by forward dominator cuts; no reverse edge crosses those gaps. The strong core [1,10] joins precisely a run beginning4 and otherwise remains separate. If R(S)=# runs and I=1_{4∈S}, the number of **nontrivial** strong components is

    c(S)=1+R(S)−I.

This criterion follows from literal cuts, independent of the count product. Singleton padding is not counted.

Restrict all selected indices to 4,...,m, a line of L=m−3 sites. A string of L bits with r runs of 1's has binom(L+1,2r) possibilities, by selecting its 2r boundary cuts among L+1 gaps. If the first site is chosen, fix the first boundary and get binom(L,2r−1); otherwise binom(L,2r). Consequently **exactly c nontrivial components** occur for

    N_c(L)=binom(L,2c−1)+binom(L,2c−2)=binom(L+1,2c−1)

distinct H values, for c≥1 (out-of-range binomials zero). Thus the strong code slice c=1 has L+1 values, exactly the initial contiguous runs including the empty one. This also proves the count at triangular label cutoff T_(m+1), allowing forward singleton padding without changing H.

## 2. Height is additive run weight with a bounded mantissa

Let W(S)=Σ_(j∈S) j. Then

    H(S)=265·2^W(S)·∏_(j∈S)(1+2^(−j)),
    1≤∏(1+2^(−j))≤exp(Σ_(j≥4)2^(−j))=exp(1/8)<2.

Thus any asymptotic count of S by W≤T with fixed c remains identical to leading order at Hamilton threshold X with T=log₂(X/265), by sandwiching between W≤T−1 and W≤T. All following estimates concern W, then transfer immediately. Unlike the bounded index cutoff, a long run now pays a quadratic area cost; k runs can have very unequal lengths and starts.

## 3. Asymptotic number of exactly r unanchored-or-ordinary runs

For fixed integer r≥1, let A_r(T) count subsets S⊂{4,5,...} with W≤T and exactly r runs (allowing first start4 or not). Then

    A_r(T) ~ T^r (log T)^r / [2^r (r!)²],                  (A)

where log is natural; A_0(T)=1 for T≥0.

Proof: temporarily order the r runs by artificial distinct names, not by geometric start, and ignore all overlap constraints. For length tuple ℓ_1,...,ℓ_r≥1, start a_i≥4, weight cost ℓ_i a_i+ℓ_i(ℓ_i−1)/2. Put x_i=a_i−4≥0, and budget T'=T−Σ[4ℓ_i+ℓ_i(ℓ_i−1)/2]. Every feasible length is O(sqrt T), e.g. ≤sqrt(2T). For T'≥0 the standard lattice-simplex bound is

    (T')^r/(r! ∏ℓ_i) ≤ #x ≥0 integer, Σℓ_i x_i≤T'
                       ≤ (T'+Σℓ_i)^r/(r!∏ℓ_i).

It follows by covering the positive orthant with unit cubes: floors of points in the inner simplex are feasible, and cubes over feasible points stay in the expanded simplex. Upper bound the numerator by (T+O_r(sqrt T))^r. Summing 1/∏ℓ_i over ℓ_i≤sqrt(2T) gives ((log T)/2+O(1))^r. Every real collection of separated runs has exactly r! artificial namings, so division by r! proves the upper asymptotic of (A).

For the lower bound fix 0<ε<1/2 and restrict each ℓ_i≤T^(1/2−ε). Then T'=T−o(T) uniformly. For each length tuple count forbidden starts where two intervals overlap or touch (would form a single run). Given all starts except x_j, the bad values x_j form at most O(ℓ_i+ℓ_j+1) possibilities. Ignoring the x_j cost, the count of the other starts is O_r(T^(r−1)/∏_(k≠j)ℓ_k) by the same simplex estimate. Relative to main lattice count T^r/(r!∏ℓ_k), the forbidden fraction is O_r((ℓ_i+ℓ_j+1)ℓ_j/T)=O_r(T^(−2ε)). Union over fixed r pairs loses o(1) uniformly. Now both disjointness and a positive empty gap hold. Sum the lower counts and divide by r!: this gives at least (1/2−ε)^r T^r(log T)^r/(r!)² times 1−o(1). Let ε→0. This proves (A) without assuming independent run starts.

## 4. The exact fixed-component height law: half-power enhancement from the anchored core

Let B_c(T) count selections S with W≤T and exactly c nontrivial SCCs. The anchored-first-run case (4∈S) has r=c runs, of which one run length ℓ is attached to the core at no start-variable cost. The unanchored case has r=c−1 ordinary runs, whose total is O(T^(c−1)(log T)^(c−1)) by (A), one lower half-power than the dominant anchored sector.

A length ℓ anchored run has cost g(ℓ)=4ℓ+ℓ(ℓ−1)/2 and later runs must start at least 5+ℓ (the first unchosen index is 4+ℓ). Set r=c−1. Upper bound the number of later ordinary runs by A_r(T−g(ℓ)). For any fixed η>0 on the range g(ℓ)≤(1−η)T, estimate (A) uniformly because the residual budget tends to infinity uniformly and log(T−g(ℓ))/log T→1 uniformly. Set x=ℓ/sqrt T. Riemann summation yields the main factor

    sqrt T · T^r (log T)^r / [2^r(r!)²]
              · ∫_0^sqrt(2(1−η)) (1−x²/2)^r dx.

The omitted boundary g(ℓ)>(1−η)T contributes O(η sqrt T+1) possible anchor lengths times O(T^r(log T)^r), hence vanishes relative to the main normalization as η→0. (For r=0 the count is exactly the number of anchor lengths.)

For the matching lower bound retain only g(ℓ)≤(1−η)T, and apply the proof of (A) to the later runs with lengths ≤T^(1/2−ε), all starts≥5+ℓ. The translated start lower bound costs at most O_r(sqrt T · T^(1/2−ε))=o(T) additional budget uniformly in ℓ, so on the retained range it does not alter the lattice leading constant. The same overlap estimate applies. After Riemann summation, let ε→0 and η→0. Therefore

    B_c(T) ~ K_c T^(c−1/2) (log T)^(c−1),
    K_c = [1/(2^(c−1)((c−1)!)²)] ∫_0^sqrt2 (1−x²/2)^(c−1) dx.  (B)

In factorial form the integral = sqrt2 · 2^(2r)(r!)²/(2r+1)! for r=c−1 (integrate (1−t²)^r on [0,1] by elementary integration by parts). Hence the particularly simple exact constant is

    K_c = sqrt2 · 2^(c−1)/(2c−1)!.

For c=1 this gives sqrt(2T) distinct H (strong code family); c=2 gives sqrt2/3 · T^(3/2) log T; c=3 gives sqrt2/30 · T^(5/2)(log T)². At most c components has the same leading term as exactly c, since each smaller c loses at least one power of T and a log. Substituting T=log₂(X/265) by §2 gives the exact Hamilton-height asymptotics for distinct outputs of this code. The geometric boundary (anchored vs unanchored) changes the exponent by one half. Arbitrary fixed numbers of SCCs never produce positive density of odd H.

This contrasts with all S unrestricted, where the number of ran blocks can itself grow and weighted distinct-part partitions have stretched-exponential counts in sqrt(log X). We have not needed the partition asymptotic to prove (B).

## 5. Three archival links plus peer

* [S158 Zeckendorf carry defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md): an adjacent-index carry changes the count by x(2x−1), but preserving all adjacent runs rather than canonicalizing them recovers exact SCC height complexity. The run guard and the component budget are different constraints.
* [S155 projective address pressure](https://github.com/eliottcassidy2000/each-problem/blob/26f0c105bdb45672d99a26a258404ec534904de8/chan-pak/shannon-s155-exact-word-pressure-conditioned-prime-residue-mass.md) has a sharp power-law height exponent from bounded per-letter distortion. Here a quadratic run cost makes the true count polynomial in log height; boundary anchoring adds half an exponent, not a constant multiplicative benefit.
* [S156 marked feedback thresholds](https://github.com/eliottcassidy2000/each-problem/blob/085fd3601d2587b79a850ee5966e2d32892e6100/chan-pak/shannon-s156-sharp-two-feedback-type-height-levels.md): separating or sharing a witness changes the next possible count; in the square-sum reversal chain the actual shared endpoint makes one contiguous SCC and changes the available start variable. It is component geometry, not mere equality of a product.
* [Peer S266 fixed-H SCC word law](https://github.com/eliottcassidy2000/each-problem/commit/a4541a7f5d2d6ebda98f8aefda8f2348411774fc): their fixed-height graph ensembles have macroscopic singleton gap simplex. Here fixed nontrivial SCC inventory with variable H has a weighted run-start simplex, and the anchored block contributes its Riemann integral. The conditioning is different, and we count distinct scalar outputs, not labeled graphs.

## 6. Independent combinatorial diagnostics

Reproduction of exact finite index counts (no graph DP needed because the historical literal construction is proved):
```python
from math import comb
for L in range(16):
    cnt={}
    for mask in range(1<<L):
        runs=sum((mask>>i&1) and (i==0 or not(mask>>(i-1)&1)) for i in range(L))
        c=1+runs-int(bool(mask&1))
        cnt[c]=cnt.get(c,0)+1
    for c in range(1,L+2):
        wanted=comb(L+1,2*c-1) if 2*c-1<=L+1 else 0
        if cnt.get(c,0)!=wanted:raise ValueError((L,c))
```

All finite formulas follow from the literal cut decomposition and binomial argument. The height law is analytic, via exact lattice simplex comparison and bounded overlap, rather than extrapolation of this census.
