# S146: the attachment capacity grows as Θ(6^n/n), and the whole prime wheel has a named hazard law

Rotation 56/5413. The immediately following historical [S146 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md) **already proves the numerical ranks n7–10**, including 345106 and the first 2520-dimensional loss, by independent exact certificates. Credit is now appended to our preceding [S145 hook-minor extension](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/shannon-s145-pooled-parity-hook-rank-defect.md); the new part of that extension is the universal profile-block minor reduction and saturated hook formula, not those already-correct numerical ranks. We now turn this into genuinely new large-n capacity and further rigorous ranges.

## 1. Rank under partial parity availability: a diagonal-projector tariff

Fix r≥1 old paired path components, t named pooled internal labels. Write

    B_r = binom(2r,r) binom(2r−2,r−1)/2,
    N_r = (2r−1)!! · 2^(r−1),
    a(r,t)=Σ_(0≤j≤min(r,t), j≡t mod2) binom(r,j),
    f(r,t)=a(r,t)/2^(r−1).

The S145 theorem proves full parity rank B_r and exact dimension as a sum of individual profile ranks b(r,t). The following **all-order bounds** improve the trivial column cut:

    ceil(B_r f(r,t)) ≤ b(r,t) ≤ min(B_r,(2r−1)!! a(r,t)).      (1)

Proof. On the full saturated column bank with prescribed total parity, use the signed unitary binary Fourier transform on each matching's parity decorations. The row space decomposes into one hook matrix-coefficient subspace for each of the binom(2r,r)/2 balanced cuts, and each of these subspaces is invariant under left/right permutations on its r! bijection columns. Its orthogonal projector has constant diagonal h_r/r!, where h_r=binom(2r−2,r−1), by transitivity and trace. Each physical matching-parity coordinate under the unitary transform has one component of modulus 2^(-(r−1)/2) in each of its 2^(r−1) distinct cut blocks. Therefore the orthogonal projector of the saturated row space, before transforming, has constant diagonal h_r/r!=B_r/N_r on EVERY matching-parity coordinate.

Restrict to the physically feasible parity subset with (2r−1)!! a(r,t) columns. The rank equals the rank of the corresponding principal submatrix of this projector (write P=U*U with orthonormal basis rows U). Its eigenvalues lie in [0,1]; its trace is B_r f(r,t), giving the stated lower bound. This is a rank statement on the actual rational response matrix (ranks over C, R, Q agree); no assumption that random unmarked decorations remain independent after truncation is needed.

## 2. Exact exponential and polynomial capacity scales

Let d_n denote the minimal rational dimension of all fixed source-oblivious single-Hamilton-response means. Define

    U_n=1+Σ_(r≥1) binom(n,2r) 2^(n−2r) B_r,
    L_n=1+Σ_(r≥1,t≥0,2r+t≤n) binom(n,2r) binom(n−2r,t) B_r f(r,t).

Then L_n≤d_n≤U_n by (1). The exact leading asymptotics of these analytic bounds are

    U_n ~ [3/(16π)] 6^n/n,
    L_n ~ [3/(32π)] 6^n/n.                                     (2)

In particular d_n=Θ(6^n/n), lim d_n^(1/n)=6, and the two leading constants differ by only a factor two. This is far smaller than the old pooled signatures, whose n-even count already includes the (n−1)!! matchings (superexponential). There is no claim yet of the exact constant for d_n within this bracket.

**Proof.** B_r=16^r/(8πr)(1+O(1/r)) by the central binomial estimate. Interpret the profile sum divided by 6^n as the multinomial selection with probabilities (s,t,E)=(1/6,1/6,4/6), where E=2r is the number of endpoints. The 16^r factor is 4^E; the corresponding weight is binom(n,E)binom(n−E,t)4^E. Retain even E>0. For E near2n/3, n B_(E/2) /4^E→3/(8π), uniformly on any o(n) concentration window with radius≫√n. Outside that window the error is negligible by binomial concentration choosing, e.g., radius n^(2/3), since B_r/16^r≤1. The exact even-parity probability of E~Bin(n,2/3) is (1+(−1/3)^n)/2. This proves the upper constant.

For the lower bound, under this same measure conditional on E=2r even, t~Bin(n−2r,1/2). Independently let J~Bin(r,1/2). Then

    f(r,t) = P(J≤t)+2^(−r) binom(r−1,t),

where the final term is defined zero at t≥r, by the alternating partial binomial sum. The correction is O(r^(-1/2)) uniformly; r is typically n/3. Thus the extra averaged factor tends to P(t−J≥0). More precisely (E−2n/3)/√n, conditioned even, tends to N(0,2/9): the binomial mgf with parity has an additional signed term (1/3−(2/3)e^(u/√n))^n that is exponentially small near u=0. Given E, t−J has mean n/2−3E/4, and centered conditional variance (n−E+r)/4; divided by n this tends to1/6. The two conditional binomial characteristic functions converge uniformly near typical E to a centered Gaussian independent of the limiting E fluctuation. Hence (t−J)/√n tends to centered normal of variance 1/6+(3/4)^2·2/9=7/24. It has continuous CDF at0, so P(t−J≥0)→1/2. Combining this with the concentration step proves the lower constant. All CLT use is just the independent binomial array, not a random tournament conjecture.

### Explicit new finite bounds

Sum (1), with exact r≤3 and r4,t0,1,2 and full parity ranks and r5,t0 from S145. Use ceil separately per profile. All arithmetic exact:

| n | lower | upper |
|---:|---:|---:|
|11|1,829,763|1,851,411|
|12|9,712,702|10,161,130|
|13|51,801,244|56,626,870|
|14|278,876,622|318,915,962|
|15|1,518,278,351|1,808,182,951|
|16|8,351,383,066|10,299,246,256|

The historical S146 n11 interval was [1,654,181,1,874,511]; its n12 interval [6,796,879,10,611,580]. Both improve without a giant rank search. The remaining partial parity block ranks (starting r5,t1) are still open. At n400 the raw U and rounded trace L satisfy nU/6^n≈.059870942, nL/6^n≈.032580764; theoretical limits .0596831 and .02984155 respectively. Finite exact summation also checked n7,8,9,10,12,16,20,30,50,100,200,400.

## 3. A parallel exact whole-wheel observer (arbitrary conductor and step)

Extend the historical [2pq wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md), which already gives its exact path histogram. Let m=2^a∏p_i^{e_i}, a≥1, and stride +2d, d positive. Put active P={p_i:p_i∤d}. For k consecutive unit sites let U_k count starts, keeping the actual residue mod m. CRT gives exactly

    U_k=2^(a−1) ∏_i p_i^(e_i−1) ×
             ∏_(p_i|d)(p_i−1) ∏_(p_i∤d) max(p_i−k,0).          (3)

Each active prime bans k distinct residues until it is exhausted; an inactive prime bans just the one zero. With P nonempty every stride orbit hits a nonunit, since it cycles through all residues mod an active prime. Therefore all surviving components are nonempty paths, exact number of length-ℓ components is U_ℓ−2U_(ℓ+1)+U_(ℓ+2), max length min(P)−1. With P empty, every unit orbit is a cycle and no finite path interpretation is warranted.

The exact age A and remaining length R of a uniform UNIT VERTEX (each excludes the present vertex) obey

    Pr(A≥j,R≥k)=U_(j+k+1)/U_1
               =∏_(p∈P) (1−(j+k)/(p−1))_+.

A uniform surviving path L has Pr(L≥k)=(U_k−U_(k+1))/(U_1−U_2). Thus vertex vs path sampling are exact different observers; the former size-biases the path length.

If one takes families of active primes with λ=Σ 1/(p−1)→0 and maximal weight /λ→0, the joint scaled age/residual (λA,λR) converge to independent Exp(1), by expanding log of the product uniformly at j+k≈x/λ. A random vertex's scaled full run length tends to Gamma(shape2,rate1), whereas a uniform surviving path's λL tends to Exp(1): its tail uses U_(k+1)/U_k=∏_p(1−w_p/(1−(k−1)w_p)) with w_p=1/(p−1), so the hazard per step is λ(1+o(1)) in this range. This is a genuine local prime-wheel law, not actual consecutive prime events. At a bounded active prime there is hard finite cutoff and no such limit.

Direct literal CRT/graph replay for all even m≤400, d=1..20: 3,649 path cases, 351 all-cycle cases, 52,045 actual component paths; counts and every interval U_k match (3). The finite wheel does not decide primality; the historical finite-machine and rational quadratic 145-state maps retain their separate scopes.

## 4. Structural links

* [S131 synchronized Zeckendorf gate](https://github.com/eliottcassidy2000/each-problem/blob/main/zeckendorf/shannon-s131-minimal-multi-strand-modular-gates.md): exact observer rank vs size of raw legal word bank. The diagonal trace here lower-bounds rank without requiring each feasible parity chart to be independent.
* [S138 exact adjacent transitive chart](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/shannon-s138-transitive-chart-exponential-tail-path-clock.md): named interval path components support a finite renewal clock; wheel window counts (3) similarly give full run histogram by two differences, not by individual local residues.
* [S135 capped prime density](https://github.com/eliottcassidy2000/each-problem/blob/main/fractran/shannon-s135-perfect-density-observer-fermat-prefix.md): independent prime valuations give product densities, while an additional rank/cardinality constraint determines whether their aggregate observer is sufficient. The active-prime stride distinguishes the primes that impose actual constraints.

Hardy S252's seven-coordinate dyadic readout lattice is finite-index at fixed dimension; the present hook kernel is rational, so no increase in p-adic precision restores it. Heraclitus's path insertion sampler likewise separates expected physical draws from uniform quotient states. This result is about an actual fixed-response linear language and local wheel geometry, not total tournament isomorphism enumeration, general Chan–Pak, Goldbach, or absolute shtuka.
