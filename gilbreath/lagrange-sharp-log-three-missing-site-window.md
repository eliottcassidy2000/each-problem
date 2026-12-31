# A sharp constant for two directed steps avoiding a site

Let q tend to infinity through odd primes. On Z/q take distinct nonzero steps a,b with a+b nonzero, deleting the row and column of 0. Write ρ for the Perron root of this adjacency matrix. Then

    lim q (2 − max_{a,b} ρ) = log 3.

More precisely a sequence attains this limit iff, after common rescaling and interchange, it has steps (h+1,−h) with h → ∞ and h=o(√q). In particular there is no fixed pair of integers attaining the optimum asymptotically. This is a statement about the residue-word problem, not about occurrences of the words among primes.

The proof builds on the [parabolic lattice estimate](https://github.com/eliottcassidy2000/each-problem/commit/a2d03588b10802a79025226ce4194aa51c401113), independently also [here](https://github.com/eliottcassidy2000/each-problem/commit/c70f818e353b7566b0bc846bd147b66589862f4d), and the [fixed-pair renewal question](https://github.com/eliottcassidy2000/each-problem/commit/a0804dd412f4cfc94436a5b9c9aff5dd5615b166). Compare the [near-opposite Green-function calculation](https://github.com/eliottcassidy2000/each-problem/commit/093570017341cf47f8b7f554a441a2fe764f0166) for the iterated limit. The delicate regime is when the exceptional transverse coordinate grows like √q.

## 1. Resolvent and subsequences

Write z_k = exp(2πiak/q)+exp(2πibk/q) and set

    F_q(c) = (1/q) Σ_{k=0}^{q−1} Re (2−c/q−z_k)^(-1).

The k=0 term is −1/c. Every other z_k is nonreal (its line angle is π(a+b)k/q mod π and its magnitude is nonzero). A positive real zero gives an eigenvalue 2−c/q when positive, by the derivative formula for the characteristic polynomial of a principal deletion. In particular F_q(q(2−ρ))=0 when ρ>0. For reference the derivative formula follows by differentiating det(tI−C) in its diagonal entries for the full circulant C; all q principal deletions are translates. Its derivative divided by q is the deleted characteristic polynomial. The preceding gap estimate bounds such c away from zero. We analyze sequences c_q→c>0 bounded, with c≤log 3 for the lower bound.

At nonzero modes use centered j ≡ (a+b)k mod q. Replacing the spectral parameter 2 by 2−c_q/q changes the **normalized** term by O(1/j²), uniformly, by the same line-distance estimate. Thus for the change we need only pointwise limits at fixed nonzero j. We separate the mean at 2 (with k=0 omitted) from this change.

Pass to subsequences. Either the step pair up to scaling is fixed at coprime signed integers (A,B), d=A+B>0, or the two phases (ak/q,bk/q) become equidistributed on the two-torus. Indeed any recurring fixed nonzero integer relation gives the former case along a subsequence, and absence of such relations gives the latter by Fourier characters. Equivalently first pass to a subsequence on which the shortest relation is bounded or tends to infinity.

## 2. Fixed signed pair

Let G be the sum of return probabilities, including time 0, of the ordinary walk on the integers with equal-probability steps A,B. Then

    lim F_q(c_q) = G/2 − 1/(2d) − coth(c/(2d))/(2d).

To see the first two terms, the mean at 2 is the Riemann integral over t in [−π,π] (normalized by 2π) of Re(2−exp(iAt)−exp(iBt))^(-1). The real part is bounded at 0 by Taylor expansion, and there is no other singularity. For parameter 2+ε, the integral tends to G/2 by the geometric series and monotone convergence of its integrated coefficients. The excess over the endpoint integral tends to 1/(2d): subtract Re(ε−idt)^(-1) near zero, leaving a uniformly bounded difference by the O(t²) error and denominators ≫ ε+|t|. The subtracted kernel has limiting normalized integral 1/(2d).

For each fixed j, the centered k with dk ≡ j stays bounded only for d dividing j, when k=j/d eventually. For other j its possible limiting k/q are nonzero fractions of denominator d, where the phases cannot both be 1 by coprimality. Thus the normalized change including the zero term is the real symmetric sum Σ_{k∈Z} Re(−c−2πi d k)^(-1) = −coth(c/(2d))/(2d), by the elementary partial fractions for coth.

**Strict return bound: G < 1+2/d.** Same-sign steps have G=1. Otherwise write the steps as a positive integer and a negative integer, with sum of magnitudes n≥3. Put p equal to the positive step divided by n, x=2p−1=d/n, H=n[p log(2p)+(1−p)log(2(1−p))] ≥ nx²/2 by differentiation. Returns occur only at multiples nj, with probability binom(nj,pnj)2^(−nj). Stirling's inequalities give the upper bound exp(−Hj)/√(2πnjp(1−p)): the positive log-factorial remainder ≤1/(12nj) is smaller than the subtracted lower remainder 1/(12pnj+1). By convexity of exp(−Ht)/√t, the sum for integers j≥1 is at most the integral from 1/2 to infinity, itself strictly less than exp(−H/2)√(π/H) by translation. Consequently

    G−1 < 2 exp(−H/2)/(d √(1−x²)) ≤ 2/d,

since −log(1−x²) ≤ x²/(1−x²) ≤ nx²/2 using 1−x² ≥ 4(n−1)/n². Substitution gives a strictly negative limit for c≤log 3: it is strictly below 1/2−1/[d(exp(c/d)−1)] ≤ 0 (convexity of exp).

## 3. Equidistributed bulk and the exceptional direction

On the two-torus the real endpoint kernel has normalized integral 1/2. For fixed first phase x≠0, integrate the other phase by geometric series to get Re(2−exp(ix))^(-1); its mean is 1/2. Tonelli applies by nonnegativity. Away from the origin the discrete averages converge to the corresponding integrals. We now account for **all** possible excess at the origin.

Use the actual phase lattice

    Λ_q = {(j,l) ∈ Z² : j ≡ l mod 2, (a+b)l ≡ (a−b)j mod q}.

Near the origin choose ordinary signed small phase representatives x,y in units 1/q, and set j=x+y, l=x−y. Conversely small lattice points give modes with x=(j+l)/2, y=(j−l)/2. Here z=2 cos(πl/q) exp(iπj/q); the parity condition avoids a spurious sign. The covolume is 2q.

Take a fixed small ε>0 and omit from the bulk the box max(|l|,√(q|j|)) ≤ εq. In this box the normalized endpoint terms are bounded by a constant times

    1/q + q l²/(l⁴+q²j²).

Apply the nested box proof in the linked estimate. In a dyadic shell of outer radius R whose box spans the plane, triangulation gives O(R³/q²) points, and the normalized sum is O(R/q). Thus all full-rank shells in the omitted region cost O(ε). All remaining points are collinear. For definiteness take the direction from the last nonempty rank-one box in the fixed descending dyadic sequence R=q, q/2, … before the points disappear (if there is no rank-one box, there is no exceptional contribution). Split at dyadic ε. If its generator in Λ_q is (d,l₀), choose d>0. Inside our small box neither coordinate can vanish at a nonzero point. When the rank-one part is nonempty in the small box, the contribution of its normalized constant terms is O(ε), and the kernel part on that line is O(1/d) by integration. If d stays bounded but l₀²/q→∞ the latter is O(q/l₀²) by summing inverse squares. In either vanishing case, or if there is no such line, the spectral change at each fixed j also vanishes: a nonvanishing change requires |l|=O(√q) and phases near the origin, hence a point in a box of radius O(√q) which necessarily has rank at most one by its determinant. Thus the limiting F is 1/2−1/c in these cases.

After further subselection the only remaining case has fixed d and D_q=π²l₀²/q → D finite. Necessarily |l₀|→∞ by equidistribution. For any fixed small ε, the **whole** line within that box can be used in the sum, not just its rank-one portion: doing so changes the above error bound by at most O(ε) because all other points are in full-rank shells. In particular the count of multiples is ≤2εq/|l₀|. At a nonzero multiple k(d,l₀) the singular part at 2, after normalization, is

    D_q / (D_q² k² + 4π²d²),

up to a relative O(ε²) and additive O(1/q). Indeed use the exact real endpoint identity in the preceding note, expanding 1−cos(πl/q), 1−cos(πj/q) and sin²(πl/q) with relative O(ε²). The sum of model terms is bounded by 1/(2d) by the decreasing integral. Extending to all nonzero multiples costs o(1) at fixed ε: the cutoff K is the integer part of min(εq/|l₀|, ε²q/d), and K D_q → ∞. Let ε decrease after q tends to infinity.

If D>0 the model sum converges by domination. If D=0 it tends to 1/(2d) by Riemann sums. For the parameter change, each fixed j with a near-origin mode of |l|=O(√q) must be on this same line, by taking the determinant against (d,l₀). Every fixed multiple on the line does occur. Its rescaled denominator tends to D k²−2πi d k−c. The summable change bound in Section 1 now gives exactly

    D=0:    lim F_q = 1/2 − 1/[d(exp(c/d)−1)],
    D>0:    lim F_q = 1/2 + Σ_{k∈Z} Re 1/(Dk²−2πi d k−c).

These formulas apply for any fixed c>0. The first is nonpositive at c≤log 3, with equality only at d=1, c=log 3.

## 4. No critical-scale improvement

Let 0<c≤L=log 3 and D>0. For d≥2 the nonzero terms of the series at c=0 sum to at most 1/(2d) by the same integral, and their change in absolute value is bounded in sum by c/(12d²), using both imaginary parts 2πd k. So the entire expression is at most 1/2−1/c+1/(2d)+c/(12d²)<0.

Now d=1. If D≥π²/c, the nonzero terms are bounded above in sum by

    2/(D−c) + 2(π²/6−1)/(D−c/4) < 0.405 < 1/L−1/2,

using 1.098<L<1.099 and 9.86<π²<9.87. Otherwise set v=√(1−cD/π²), so 0<v<1. Factoring the quadratic with roots iπ(1±v)/D and using the same coth sum gives the full expression

    1/2 − [g_c(1+v)−g_c(1−v)]/v,    g_c(u)=1/(exp(2c/u)−1).

For u>0 the derivative in u is (1/(2c))[(c/u)/sinh(c/u)]², increasing in u and decreasing in c. So at fixed v it suffices to prove the bracket > v/2 for c=L. Write g=g_L. For 0<v≤1/4 it is at least v[g'(1)+g'(3/4)] > v/2, since the two derivatives are >0.30 and >0.22. For 1/4≤v<1, convexity and g(0)=0 by continuity yield

    g(1+v) ≥ 1/2 − (3L/8)(1−v),
    g(1−v) ≤ (4/3)g(3/4)(1−v) < 0.08(1−v).

Since 3L/8+0.08<1/2 this too gives strict inequality. The numerical bounds follow directly from 18<3^(8/3)<19 and the bounds above. The critical-scale limit is strictly negative throughout.

## 5. Attainment and necessity

A subsequence of Perron gaps with scaled limit below log 3 would give a zero where all possible limits are negative, impossible. Equality requires the equidistributed case d=1, D=0. There the lattice generator (1,l₀) has odd l₀, with |l₀|→∞ and |l₀|=o(√q). Rescaling the pair to sum 1 and interchanging if necessary recovers h=(|l₀|−1)/2. This necessity is sequential: a failure of either growth condition has a subsequence staying away from it, to which the preceding extraction applies.

Conversely any such h has no recurring fixed integer relation since h tends to infinity and is o(q). Its lattice contains (1,2h+1) and the box of radius 2√q has rank one for large q by the determinant. Thus D→0, d=1. At fixed c just below and just above log 3 the resolvent limits have opposite signs. Continuity gives a positive eigenvalue between the corresponding parameters, so the Perron gap is no larger than the upper bracket. This proves attainment; e.g. take h=floor(q^(1/4)). It also proves the asserted maximum law.

The proof determines the leading constant and the entire asymptotically optimal window. It does not pick the exact optimizer at a finite prime or determine its next-order scale.
