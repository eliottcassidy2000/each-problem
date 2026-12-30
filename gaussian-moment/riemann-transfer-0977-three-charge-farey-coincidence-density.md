# Transfer 0977: exact Farey criterion and sharp density of three-charge coincidences

Stable source death-star:2026-07-21:S101/HYP-8878, [actual original commit and script](https://github.com/eliottcassidy2000/math/commit/f09b5aff8baabe57c374050ad1e41b7dbdc2fecd); read session entry, reflection, computation and output. The archived 98/116 count is a combined size-three/four finite scan. The source's unique minimal balanced composition criterion (not necessarily a unique cyclic ordering of letters) is elementary and was later reported Lean-checked in [S229](https://github.com/eliottcassidy2000/math/commit/4e4a143d3420b59d32a4e7f3f1b72eb89db2fac5). No fresh Lean build here. The claim that coincidences thin with wider support is now proved with a sharp rate for three charges; four or more charges are not covered.

## Theorem

For a Laurent polynomial with three distinct nonzero straddling charges, negate all charges if necessary, and divide by their common gcd. Thus charges are (-a,-b,c), a>b>0,c>0, gcd(a,b,c)=1. Put g=gcd(a-b,b+c).

1. Minimal balanced degree m* is a positive multiple of g. If its balanced composition is not unique then m*=g. Conversely if there are two or more solutions at m=g, it is nonunique at the first degree.
2. If the first degree is nonunique, NO degree admits exactly one balanced composition: for m=rg all r>=1 there are at least r+1 solutions; degrees not divisible by g have none.
3. Among all three-element straddling supports in [-B,B] excluding zero (not necessarily primitive), the fraction with nonunique first degree is Θ(B^(-1/2)). In particular the source's finite 84% statistic does not extrapolate to a fixed nonuniqueness density for size three.

The statement is about uniqueness of a support channel. Over characteristic zero a unique channel implies nonzero CT for every assignment of nonzero coefficients. Nonuniqueness allows cancellation in that particular power over an algebraically closed field, but does not prove that all powers vanish. No unrestricted GMC result is asserted.

## 1. One-dimensional rational interval

Let counts i,j,k correspond to -a,-b,c. Eliminating j gives

    (b+c)k − (a-b)i = bm.

Since gcd(b,g)=1, this requires g|m. Write m=gr, D=(a-b)/g, E=(b+c)/g, so gcd(D,E)=1. Select any Bezout solution (k0,i0) of E k0−D i0=b. Every integer solution at m=gr is

    k=r k0+D t, i=r i0+E t, j=r(g-k0-i0)−(D+E)t,

with integer t. Nonnegativity is exactly t/r in the fixed closed rational interval

    I=[max(−k0/D,−i0/E), (g−k0−i0)/(D+E)].

The interval has positive length because the feasible real k lies between b m/(b+c) and a m/(a+c). Explicitly

    |I| = g² c / ((a+c)(b+c)).

The first nonempty degree is the smallest positive denominator r of a rational in I, times g. If r>1 and two numerators work, choose two consecutive ones u,u+1 in the interval rI. If either fraction is reducible, there is already a smaller denominator. Otherwise gcd(u,r)=1; choose h in {1,...,r−1} with uh≡−1 mod r. The fraction ((uh+1)/r)/h equals u/r+1/(rh), lying in [u/r,(u+1)/r] with denominator h<r. Contradiction. This is the literal coprime interval/Farey mechanism requested in S101. Thus a nonunique first degree can only be r=1 (m=g), and occurs precisely when I contains at least two integers. Given two consecutive integers u,u+1 in I, the scaled interval rI contains ru,ru+1,...,ru+r, proving claim 2. At other lengths the congruence excludes all channels.

This is an exact finite arithmetic classifier: compute g, a Bezout pair, endpoints of I, compare ceil(left) and floor(right). No search over all powers is required. If I has no integer, a smallest-denominator fraction (e.g. by a Farey or continued-fraction interval algorithm) gives the unique first composition. In particular the multi-minimal stratum cannot be escaped merely by finding a later unique composition for these supports; it genuinely needs coefficient-dependent tests or another argument.

## 2. Sharp rarity: elementary upper bound

In the primitive case, a collision implies |I|>=1, hence

    g² >= (a+c)(b+c)/c >= a+c.

For primitive supports of maximum coordinate in (H/2,H], therefore g>=sqrt(H/2). For fixed g<=H and b<=H, both a≡b mod g and c≡−b mod g. There are at most O((H/g)^2) choices of a,c (use g<=a-b<=H). Ignoring primitivity for an upper bound, summing over g gives

    O(H³ Σ_(g>=sqrt(H/2)) g^(-2)) = O(H^(5/2)).

The dyadic shells add geometrically. For nonprimitive triples, factor out common gcd d: scaling charges does not change the compositions, so the total count is bounded by O(Σ_(d<=B)(B/d)^(5/2))=O(B^(5/2)). Negation changes only a factor two. The universe has 2B*binom(B,2)=B²(B−1) such supports.

## 3. Matching lower bound, not just a sparsity heuristic

Work for all sufficiently large B. Choose integers g in [6sqrt(B),7sqrt(B)], b in [B/4,B/3] coprime to g, D in [B/(4g),B/(3g)] and E in [B/g,13B/(12g)] with gcd(D,E)=1. Put a=b+gD, c=gE−b. Then a>b, all three coordinates ≤B, a≤2B/3, c∈[2B/3,5B/6]. Their gcd is one (it equals gcd(b,g gcd(D,E))), and gcd(a-b,b+c)=g exactly. These parameters are uniquely recovered from a,b,c. Their interval width is >=36B*(2B/3)/(4B²)=6, so every such support belongs to the tied stratum.

For each g, the b interval contains Ω(B/g) complete periods modulo g and hence Ω(B φ(g)/g) coprime choices. The D,E rectangle has side lengths comparable to L=B/g and coordinates O(L). Möbius inversion for gcd(D,E)=1 gives its area times 1/ζ(2) plus O(L log(2L)): for d≤O(L), each count is length/d+O(1); sum the two cross terms and the O(1) terms, and truncate the absolutely convergent main series. Thus Ω((B/g)²) primitive pairs D,E, uniformly for the stated g. Finally Σ_(6sqrt(B)≤g≤7sqrt(B))φ(g)/g ≫ sqrt(B). This follows from φ(g)/g=Σ_(d|g)μ(d)/d and summing floors: Σ_(g≤x)φ(g)/g=x/ζ(2)+O(log(2x)), with absolute convergence and a tail O(1). Since g≈sqrt(B), the construction supplies Ω(B² sqrt(B))=Ω(B^(5/2)) distinct primitive supports. Divide by the cubic-size universe to obtain the asserted Θ(B^(-1/2)) fraction.

No probabilistic coprimality assumption is used; both the geometry (interval width) and the primitive lattice are retained. This also explains why restricting to two antipodal pairs would miss genuine resonances, for instance (-7,-1,11) has two minimal compositions (1,4,1),(3,1,2) and g=6.

## 4. Exact finite replay

All 31,200 triples 1<=b<a<=40,1<=c<=40 were replayed including nonprimitive triples. Divide by their actual common gcd; search m in multiples of g through the smaller opposite-pair return length. For each k=1,...,m−1 test i=((b+c)k−bm)/(a-b) is integral and 0<=i<=m−k. The first nonzero count exceeded one in 956 cases, precisely when the count at m=g exceeded one; every tied case satisfied g²c>=(a+c)(b+c) and first m=g. This is a bounded arithmetic check of a separate proof, not a Lean replay.

## Three lenses and next question

- [Numerical-semigroup genus and boundary gcd](https://github.com/eliottcassidy2000/math/commit/1d0072c9cdea0d5b3e58b911303b0e49a2765598): all admissible degrees versus omitted-degree registers. Here the primitive period g and minimal fraction denominator separate exactly.
- [Phi6 Farey divisor shell](https://github.com/eliottcassidy2000/numerology/commit/e53d2b146b4c738d50e74faf4e1a9a6bc21f9947): the literal Farey endpoint condition controls a finite chart, not its aggregate.
- [Four-line Pell prime-axis memory](https://github.com/eliottcassidy2000/abstract-structures/commit/df8ea83419c7bcc77ccd11a722f276e33a924721): factoring out a common gcd should not erase the named primitive carrier.
- The peer's [thin primitive ellipse](https://github.com/eliottcassidy2000/each-problem/commit/58882aae640b08f2f89687a48ffef3fa21eb0708) also truncates gcds by a literal difference coordinate rather than global height. Here the inequality runs the other way: a tie requires a large common difference divisor. The preceding [four-charge discriminant classification](https://github.com/eliottcassidy2000/each-problem/commit/ff7c5dcf5cc48c486120553da070816be5497b5e) handles one specific symmetric four-charge family. For arbitrary four charges the parameter polytope is two-dimensional; a first denominator may contain multiple lattice points even when it exceeds the base period. Classify those exceptional minimal faces, or determine their true asymptotic density, before extrapolating this result.
