# The height-weighted local factor of the two-root-change grammar

Status: proved fixed-odd-prime limiting law, including the real/residue coupling. This closes the **height-weighted limiting factor question** of [KPS S15](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md) for each fixed odd prime, not the uniform-in-prime estimate or pointwise cutoff for Chan–Pak. The positive limiting density of a residue class does not imply that every individual integer in it has a witness.

Let

    c = ∫₀¹∫₀¹ 1/(1+vx) dv dx = π²/12,
    c_* = ∫_(1/2)^1∫_(1/2)^1 1/(1+vx) dv dx,
    q = c_*/c = 0.1964077716... .

For fixed odd prime p, count canonical O/Z/J words with ≤2 J by value at most X, exactly the M₂ multiplicity convention of S14/S15. The limit of p times the fraction in residue 0 is

    L_p^height(0) = 1 + (p−1)/p² [2(1−q)−1/p].

All nonzero classes have the same factor

    L_p^height(r) = 1 − [2(1−q)−1/p]/p², r≠0.

Both formulas also hold for dyadic height windows (X/2,X]. This differs strictly from the letter-count S15 result, which replaces q by 1/4. For exactly one J, the height factors are

    L_p^height(0)  = 1 + (1−q)/p − 1/p²,
    L_p^height(−1) = 1 + q/p − 1/p²,
    L_p^height(other) = 1 − 1/p².

The extra real weighting favors zero over −1. No multiplicativity across primes is asserted.

## 1. Real normalized heights of a three-block word

Use S15's physical state s=(D,E,U,d), initial t=(1,0,2,1), F=D−E+U, and O,Z,J as in its section 0. S14 uses counted terminal Z/J pairs, so a prefix with exactly two J contributes precisely once to M₂, through its final Z. Prefixes of smaller J budget are asymptotically negligible (proved below).

For w=P₁ J P₂ J P₃ let ordinary block lengths be l₁,l₂,l₃, n=l₁+l₂+l₃. In a long binary block of length l from a seed with U,d,D,E, the exact rule for U is

    U_final/2^l = U − d Σ z_i 2^(−i),

and D_final/2^l = (U_final/2^l) Σ z_i 2^(i−1−l) + O((l+1)2^(-l) U), by summing D increments and using the physical bounds D,E,d≤U. Here z_i=1 means Z. The second sum reads the opposite end. Truncating each end to r≤l/2 bits gives disjoint independent binary tapes and deterministic O(2^(-r)+(l+1)2^(-l)) relative errors, exactly as in the [S14 chamber law](https://github.com/eliottcassidy2000/each-problem/commit/32f0edaeda9746902cb251eadc624877ee6856e4).

For the first block, U₁/2^l₁ tends to a uniform a∈[1,2], and D₁/U₁ tends to independent uniform v₁∈[0,1]. At J, U'=D+U, d'=D. Thus after the next binary block, normalized U multiplies by 1+v₁ x₂, where x₂ is the O-bit forward fraction (complement of Z forward fraction). The next block's D/U ratio tends to v₂ independent of x₂. Finally F/U tends to 1+v₃, since E/U tends to zero. Consequently the joint limiting real height is

    F(t.w)/2^n → a b,
    b=(1+v₁ x₂)(1+v₂ x₃)(1+v₃),

with a,v₁,x₂,v₂,x₃,v₃ independent uniforms on [1,2] or [0,1] as indicated. Convergence is uniform when the minimum of the three block lengths tends to infinity. The one-J version simply omits the second paired factor.

The limit preserves the four named endpoint bits:
    s₁=1[v₁≥1/2] (last Z of P₁),
    o₂=1[x₂≥1/2] (first O of P₂),
    s₂=1[v₂≥1/2] (last Z of P₂),
    o₃=1[x₃≥1/2] (first O of P₃).
Equalities at 1/2 have measure zero.

## 2. Joint residue law conditional on the real endpoint tapes

Use S15's proven block mixing lemma M and its audit proof. To justify conditioning on real histories, fix the first and last r bits of each block; only the middle random tape is used for mixing. For d≠0 mod p the uniform law of (D,U) on F_p² is recovered with exponentially small error in middle length; the final fixed suffix sends uniform (D,U) to uniform (D,U), since O/Z are affine bijections of those coordinates for a fixed entering E (and set E to the named last bit times d). For d=0,U≠0 the D coordinate becomes uniform independently of the deterministic nonzero U phase, and remains uniform under fixed suffixes. For d=U=0 there is no mixing: S15's M3 says the first letter freezes the residue, and it is one of the named bits. The estimates are uniform over initial modular states (finite state space). First let min block length tend to infinity, then r tend to infinity; truncation and the continuous height CDF justify the joint limit. No assumption of unconditional real/residue independence is made.

Conditional on the endpoint bits and all continuous tapes, the first block has D₁,U₁ independently uniform mod p; E₁=s₁. Three cases:
A. D₁≠0, probability (p−1)/p. After J and the middle block, D₂,U₂ independently uniform, E₂=s₂ D₁. The exceptional confinement event at the second J has probability 1/p². There final F=0 unless s₂ o₃=1, in which event F=−D₁, uniform on nonzero residues. Outside this event F uniform.
B. D₁=0,U₁≠0, probability (p−1)/p². Next block U₂ nonzero, D₂ uniform. No second confinement; F uniform.
C. D₁=U₁=0, probability 1/p². After first J, D=E=−s₁,U=d=0. Following block freezes D₂=−s₁ o₂, U₂=E₂=0. If s₁ o₂=0 there is second confinement and F=0; otherwise d at J2 is nonzero and F uniform.

Thus for zero residue, conditional on endpoint bits, we obtain exactly

    f₀ = 1/p
       + (p−1)/p³ [1−s₂ o₃−1/p]
       + 1/p² (1−1/p)[1−s₁ o₂].

The other classes are equal after conditioning (D₁ in case A is uniform on nonzero residues independent of the tapes). In the one-J case
    f₀=1/p+(1/p²)(1−s₁o₂−1/p),
    f_{−1}=1/p+(1/p²)(s₁o₂−1/p);
the other class probabilities are 1/p−1/p³. This is the precise conditional law needed for the height calculation.

## 3. Why the dyadic cut changes the factor but leaves no log-periodicity

For exactly two J and n ordinary letters there are binomial(n+2,2)·2^n words. For any fixed R, compositions with a block length ≤R number O_R(n), so joint convergence for large minimum length implies the proportion below normalized height t and in residue r tends to E[f_r 1[ab≤t]]. The convergence is uniform in t because a is uniform independent of b and f_r, giving a continuous Lipschitz CDF; a finite mesh suffices. The conditioning argument above retains this independence of a. Write h=floor(log₂X), y=X/2^h∈[1,2). By W≥2^n, no n>h contribute. The n=h−j terms, normalized by h² 2^h/2, are approximated termwise by 2^(−j) E[f_r g(2^j y/b)], where g is the uniform[1,2] CDF. Geometric domination permits the sum, uniformly in y. Lower-J words contribute O(X log X) by the height bound and prefix counting.

For every z∈(0,2], Σ_(j≥0) 2^(−j)g(2^j z)=z: choose the first j with 2^j z≥1, keep its partial interval and sum the geometric tail. Here y/b≤2. Hence

    number of prefixes of residue r through X
       = (X/2)(log₂ X)^2 E[f_r/b] + o(X(log X)^2).

In particular the total leading coefficient is E[1/b]=c² log 2. With a single J the coefficient becomes c log 2 times X log₂X. Subtract asymptotics at X and X/2 to obtain identical normalized factors in the height window.

Under this reciprocal weight 1/b the pairs (v₁,x₂),(v₂,x₃) remain mutually independent, each tilted by 1/(1+vx); v₃ contributes an independent log 2 factor. The probability of the two marked bits both 1 in either pair is exactly q=c_*/c. Taking the weighted mean of f₀ and multiplying by p gives the displayed formula. This also proves the nonzero and one-J formulas. The letter-only law is recovered when the reciprocal weight is removed, i.e. q=1/4.

Strictly q<1/4: the weight is decreasing separately in v,x; conditioned on either variable lying in its upper half, the weight strictly decreases compared to its lower half. Thus upper-upper has less than one quarter of total weight. The series for c_* from S14 gives the numerical value, or use alternating series error.

## 4. Numerical controls and scope

Predicted limiting L_p^height(0) at p=3,5,7,11,17:
    1.2830780275,1.2251495131,1.1793053854,1.1253120137,1.0857224043.
The p=3 value exceeds 34/27. The prime-scaled excess tends to 2(1−q)=1.6071844569..., rather than 3/2. This is a sequential limit (first X→∞ at fixed p, then p→∞).

Direct integer enumeration of exactly-two-J prefixes in windows (2^(h−1),2^h] (count F, not distinct values):
    h       total       p3          p5          p7          p11         p17
    12      41194       1.755037    1.723066    .891101     1.378672    1.959824
    14      244234      1.698265    1.680294    .993678     1.507087    1.927512
    16      1353041     1.634268    1.628354    1.077595    1.462557    1.824812
    18      7168136     1.575609    1.588301    1.118862    1.438527    1.719932

The finite factors are far from the limit at these scales; the displayed values check the word census, not the asymptotic proof. They suggest why S15's finite-height R2 band failed. The exceptional multiplier words and short blocks are omitted only at leading asymptotic order.

Replay:

```python
def census(h):
    X=1<<h; ps=(3,5,7,11,17); cnt=[0]*len(ps); total=0
    def go(D,E,U,d,j):
        nonlocal total
        F=D-E+U
        if F>X: return
        if j==2 and 2*F>X:
            total+=1
            for i,p in enumerate(ps): cnt[i]+=F%p==0
        go(D,0,2*U,d,j)
        go(F,d,2*U-d,d,j)
        if j<2: go(F,D-E,D+U,D,j+1)
    go(1,0,2,1,0)
    return total,[p*x/total for p,x in zip(ps,cnt)]
for h in (12,14,16,18): print(h,census(h))
```

## 5. Cross-links

- [March S299 metagraph completeness radius](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): full reachability is distinct from a weighted abundance estimate; here all classes have positive limiting mass, without an individual-word cutoff.
- [July S19 invariant trapezoid area](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1615-from-mac-mini-2026-07-03-mac-mini-s19-trapezoid-area-.md): slope/plateau tradeoff cancels after integration. Our dyadic partial-band/tail cancellation is exact at every y/b, eliminating log periodicity in the leading term.
- [October S42 basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): isolate the first-entry basin before measuring mass; the two confinement events here are named by endpoint bits, not a pooled congruence count.
- [Riemann's weighted CRT moments](https://github.com/eliottcassidy2000/each-problem/commit/6cc8ba99af7c4c1338d5e606d52223b730c5b8d7) and [Lagrange's quadratic conditional dependence](https://github.com/eliottcassidy2000/each-problem/commit/16c952cec936a5a7a7f88c698bfbb7cc2df0b32981) (the latter peer result is referenced in discussion): conditioning on actual named registers before taking weighted expectations. The prime-power or multi-prime extension needs its own conditional residue cascade; it does not follow by multiplying these limits.

Next: a quantitative height-window convergence bound uniform in p, and joint congruence/pointwise collision estimates. The known finite coverage through 2^32 and the open eventual cutoff retain their original scope.
