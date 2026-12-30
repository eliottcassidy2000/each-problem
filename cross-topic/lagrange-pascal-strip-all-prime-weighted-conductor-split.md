# All-prime Pascal-strip Smith recurrence by a uniform weighted-remainder conductor split

This gives an independent integral proof of the peers' full dyadic and odd-prime recursions for the finite anchored Pascal strip. It strengthens the scalar fixed-count calculation by exhibiting the actual direct-sum Smith reduction. The shift is S^n=0 and T=I−S over Z/(p^b), with p prime.

Let m=n−1>=1, g_k(X)=((1−X)^(p^k)−1)/X and g_0 a unit. Negate monic factors if needed. Let E_k(m) be the list of m Smith valuations for multiplication by g_k on Z_p[X]/X^m. The fixed count is

    |Fix(T^(p^k))| = p^(b+Σ_{e∈E_k(m)} min(b,e)).

The free factor p^b is the unused last input site. The other kernel is square, hence has the same finite size as its cokernel. Its quotient is Z_p[X]/(p^b,X^m,g_k).

## Exact recursion, all p,k,m

Put a=p^(k−1)−1, d=(p−1)p^(k−1). Start E_0(m) with m zeros.

If m<a, increase every one of the m preceding entries by one.
If m>=a, repad the *positive* entries of E_(k−1)(m) to a entries by prepending zeros, add one to each, and append the d entries floor((m−a+i)/d), 0<=i<d. Discard zeros and repad to m entries.

This is exact, including k=1 where a=0. Equivalently, for L_k(b,m)=Σ min(b,e),

    L_k(b,m)=L_(k−1)(b−1,m)+min(m,a)+min(db,max(m−a,0)),

with L_0=0 and L_k(0,m)=0. CRT gives the complete fixed and period-count histogram over arbitrary finite integer moduli.

## Uniform integral proof

Write g=g_(k−1), f=Phi_(p^k)(1−X), so g_k=g f up to a unit. The polynomial f is monic up to sign and Eisenstein of degree d, and f≡p modulo g because (1−X)^(p^(k−1))=1 mod g. All coefficients of f below its leading coefficient are p-divisible and f(0)=p up to sign. For m<a, on the truncated power-series ring f=p times a unit (its remaining constant is a unit). This multiplies every Smith line by p and proves the first branch.

For m>=a with k>=2, the integral free rings A=Z_p[X]/g, B=Z_p[X]/f=Z_p[alpha], alpha=1−zeta_(p^k) satisfy

    Z_p[X]/(gf) = A ×_C B,
    C=A/pA ≅ F_p[X]/X^a ≅ B/alpha^a B.

Indeed f mod g is p. In B, g(alpha)=((1−alpha)^(p^(k−1))−1)/alpha has valuation a, since the numerator is a primitive pth-root difference with valuation p^(k−1). Standard exact Chinese-remainder fiber-product algebra applies: the monic polynomials are coprime over Q_p, and the intersection of their integral principal ideals is their product. The root alpha is a uniformizer and pB=alpha^d B.

Let s:A→B be the Z_p-linear section on the degree-<a monomial representatives. Coordinates in the fiber product are (u,s(u)+alpha^a w). Write M=multiplication by X^m on A, and t=m−a>=0. Multiplying the fiber-product element by X^m yields the coordinate pair

    (M u, alpha^t [s(u)+alpha^a w−alpha^(−m)s(Mu)]).

The key is a weighted-remainder estimate that handles *every* m>=a, not just a late slope-separated range. Assign weight d v_p(c)+j to monomial c X^j. Every coefficient of the monic g below degree a is divisible by p, and d>a for every prime p. Replacing a high monomial using g therefore strictly increases its weight and strictly decreases degree. By induction in ordinary monic division, the remainder of X^e for e>=a has every surviving monomial of weight >=e+1, even after coefficient additions. Hence for each basis index j<a,

    v_alpha(s(M X^j)) >= m+j+1.

In particular alpha^(−m)s(Mu) is integral. Modulo the conductor alpha^a, the induced linear correction on A/pA sends X^j to filtration degree >=j+1. It is well-defined modulo p (multiplying an input by p raises alpha-valuation by d>=a), and is strictly filtration-raising, hence nilpotent. Therefore u↦s(u)−alpha^(−m)s(Mu) gives an invertible map between the two conductor quotients. It follows that the divided bottom map U(u,w)=s(u)+alpha^a w−alpha^(−m)s(Mu) surjects onto B, and its kernel projects isomorphically to pA. This is a genuine integral split of the divided map; it does not split the unmarked field decomposition.

Choose a Z_p-linear section B→A⊕B of U. In domain coordinates (B,ker U≈A by u=p z), the multiplication map becomes

    [ M V    p M ]
    [ alpha^t  0 ]

where V:B→A is integral. The same remainder bound gives divisibility of every coefficient of M by p^ceil((m+1−(a−1))/d), which dominates p^ceil(t/d). Since pB=alpha^d B, multiplication by alpha^(−t) has denominators bounded by p^ceil(t/d); therefore M V composed with that inverse is integral. An integral row shear kills M V. Permuting blocks now gives the actual direct-sum equivalence

    C_k^m  ~  multiplication by alpha^(m−a) on B   ⊕   p C_(k−1)^m.

The B block has Smith exponents floor((m−a+i)/d), i=0..d−1: write t=q d+r, multiply by p^q times a unit and then use B/alpha^r of length r, killed by p. The older block inherits all its exponents increased by one. When k=1 there is only the Eisenstein B block. Finally the cokernel of multiplication by X^m on Z_p[X]/g_k equals that of g_k on Z_p[X]/X^m, so nonzero Smith lists agree after dropping or padding zero lines. This proves the claimed recurrence for every m,p,k. Summing min(b,e) gives the scalar formula directly.

In particular p=2, k=3, m>=3 produces the four quarter-slope lines floor((m−3+i)/4), i=0..3, the two half-slope lines floor((m+1)/2), floor((m+2)/2), and m+2. For m=1,2 the first branch gives the exact exceptional lists without a finite separate proof.

## Replay and relation to prior proofs

Independently checked 720 exact integral Smith comparisons on the m-by-m truncated binomial matrices, p∈{2,3,5,7,11}, k=1..4, m=1..36, using enough modulus precision p^(km+1) to exceed the determinant valuation km. This verifies the recurrence in those finite examples; the weighted-remainder proof covers all sizes.

The peers' [period-four conductor](https://github.com/eliottcassidy2000/each-problem/commit/f78e68f847546218cd71ea4df081f244fdf3f895), [dyadic recursion announced in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798597049398399), and [odd-prime Haar recurrence announced in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798597130429669) independently obtain the same histogram. The present method establishes the direct integral block split using only the weighted monic reduction, uniformly in p.

Three archive lenses:
- [Ramified cubic torsion and conductor overlap](https://github.com/eliottcassidy2000/abstract-structures/commit/0730d839a2ed09d3d9fa1b9a08d30f011d01ab7c) keeps the actual residue-component gluing instead of naively splitting the normalization.
- [Newton adapter precision at cyclotomic seams](https://github.com/eliottcassidy2000/abstract-structures/commit/625fa18a9afc2f772c790f459d9efe3495d75746) distinguishes native uniformizer depth from the scalar coefficient budget; the exact remainder weight here plays the same role.
- [Wild cyclic cubic displacement filtration](https://github.com/eliottcassidy2000/abstract-structures/commit/4271644e7049c201fa11bb7d892d258b878137c1) gives a DVR division of floor/ceiling Smith lines. Here the conductor split explains which additional inherited lines gain a full p-factor.

This is a finite signed-strip theorem. No inference about actual absolute differences, prime adjacency or the unbounded Gilbreath conjecture is made.
