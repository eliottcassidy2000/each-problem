# Transfer 991 — S240: finite all-characteristic moment detection via interior Cartier states and packet derivative

Chronological archive record `boxeph:2026-07-22:S240`, [historical log at line 466](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L466-L478). Read the complete [GMC2GeneratingFunction.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GMC2GeneratingFunction.lean). Its coefficientwise conclusion assumes all positive moments vanish; this transfer supplies an explicit finite test for that hypothesis in **every positive characteristic** on a fixed Laurent support. It is a constant-term result (not the bivariate Gaussian radial-degree problem, not a Lean compilation).

Let f=Σ_(s=−a)^b c_s x^s over a field k, a,b≥1, extremes nonzero, and D_n=CT(f^n). Write N=binom(a+b,a), R=binom(a+b−1,a−1). If any positive moment is nonzero in characteristic p, then one is nonzero at an index

    n <= min( p^(a+b−1)−1, 2 N(N+R)−N+1 ).

One can swap a,b by x↦1/x, hence use the smaller of the two R's. For p>N the earlier packet truncation yields a smaller N bound; the point here is that the new finite test needs no lower restriction on p. The naive N bound is FALSE at p=3: f=2x^(−2)+x^(−1)+x+x² has D_1=...=D_7=0 and D_8=1, despite N=6. Also two-sided support need not yield any nonzero moments in positive characteristic: f=x+x^(-1) in F_2, by the central binomial parity. The issue is detection of all-zero moments, not asserting the characteristic-zero DvdK conclusion there.

## 1. Interior Cartier state ledger

Extend the field to its algebraic closure if necessary (vanishing is unchanged). For g=Σ g_i x^i set

    C_p(g)=Σ_j (g_(pj))^(1/p) x^j,
    S_r(g)=C_p(g f^r), 0<=r<p.

These are Frobenius-inverse semilinear maps. The coefficient identity is literal:

    CT(g f^(pm+r)) = ( CT(S_r(g) f^m) )^p.

It follows by expanding f^(pm)=(f^m)^p; CT sees only exponents divisible by p in the other factor. The subspace

    V=span{x^(−a+1),...,x^(b−1)}

has dimension L=a+b−1 and is invariant under every S_r: the exponents before C_p lie strictly between −pa and pb. Also 1∈V, so there is no need to retain the extreme two slots, even for small p.

Read digits of a moment index starting at the least significant. Trailing zero digits may be removed, since D_(pm)=D_m^p (equivalently S_0(1)=1). Let W_j be the span of all words of length at most j in the S_r applied to 1 whose first applied digit is nonzero. Put W_0=0. Then W_1=span{S_r(1):1<=r<p} and W_(j+1)=W_j+Σ_r S_r(W_j). Despite semilinearity, the span identity holds over a perfect field. Every vector's CT is zero iff every word generator has CT zero, which by the digit identity is iff every index n in [1,p^j−1] has D_n=0. If W_1=0 the spaces stabilize immediately. Otherwise W_j increases strictly until it stabilizes. If W_L is within ker(CT|V), whose dimension is L−1, equality must already have occurred by step L. The stable subspace has zero CT forever. This proves the first bound and gives an algorithm using at most L independent vectors (not p^L explicit moment expansions): insert the p−1 initial vectors, then apply every S_r to each newly inserted basis vector. CT on the final basis decides existence. For F_p no coefficient root operation is needed. For one-sided support the separate test is just c_0=0.

## 2. A characteristic-independent packet derivative bound

Use the root-free preparation established in [Transfer 989](https://github.com/eliottcassidy2000/each-problem/commit/32170c278c66c4ac28a54334ec8ea771f91d2111):

    x^a−t x^a f(x)=P(x,t) h(x,t),  P monic degree a,
    U=h(0,t)∈1+t k[[t]],  V=1/U=−P(0,t)/(tc_(−a)).
    G(t)=Σ_(n>=1)D_n t^n = tV'/V.

The derivative formula is valid in arbitrary characteristic by universal integral specialization of the formal logarithmic identity, no division by n in the specialized ring. Here V denotes the scalar unit, distinct from the vector space V in §1.

The degree-d polynomial Φ=x^a−t x^a f, d=a+b, has a companion matrix C(t) after dividing by its leading coefficient −t c_b. Its dependence on 1/t is confined to the single row or column of coefficients, in fact a rank-one update C=C0+t^(-1)uv^T. Over an algebraic closure of k((t)), the a roots of P, with multiplicities, are a submultiset of the roots of Φ. Hence P(0,t) is (−1)^a times an eigenvalue of ∧^a C, even when roots repeat (triangularize C and use exterior products of the diagonal). ∧^a C has the form B0+t^(-1)B1, as repeated copies of the same vector u wedge to zero. The image of B1 lies in u∧∧^(a−1) k^d, so rank B1<=R. Therefore

    E(t,Y)= t^R det( (-1)^(a+1)c_(−a) tY I_N − B0 − t^(-1) B1 )

is a nonzero polynomial over k[t,Y], deg_Y E<=N and deg_t E<=N+R. The rank bound ensures denominators clear because every determinant term using more than R columns of B1 vanishes. Nonzero leading Y coefficient is immediate. And E(t,V(t))=0 by the marked root packet, irrespective of multiplicity.

Over an algebraically closed constant field take the primitive irreducible polynomial A(t,Y) of V over k(t), of t-degree h<=N+R and Y-degree m<=N. It divides E in k[t,Y] by Gauss's lemma, so both separate degree bounds follow. If A_Y=0, differentiating gives A_t(t,V)=0. A_t cannot be nonzero since A is irreducible and deg_t strictly decreases; thus both partials would be zero and A would be a p-th power over the perfect constant field, impossible. So A_Y is not zero and its evaluation at V is nonzero. If V'≠0 then A_t≠0 as well and the polynomial resultant in Y,

    B(t)=Res_Y(A,A_t),

is nonzero: A_t cannot be divisible by A (strict t-degree reduction and primitivity). Its degree is at most m(h−1)+deg_Y(A_t) h <= 2mh−m. The Sylvester determinant yields a Bezout expression B=P_1 A+P_2 A_t with polynomial coefficients in t,Y (including the constant-in-Y derivative case). At Y=V, all evaluated coefficients belong to k[[t]], so ord_t A_t(t,V)<=ord_t B<=deg_t B. By implicit differentiation,

    ord_t V' = ord_t A_t(t,V)−ord_t A_Y(t,V) <= 2mh−m,

since the second order is nonnegative. Finally V is a unit, so the first nonzero D_n is at n=1+ord_t V'<=2N(N+R)−N+1. If V'=0, all moments vanish directly. This derivative argument avoids the invalid use of log coefficients at indices divisible by p.

## 3. Replay and small-characteristic obstruction

9,809 inputs over primes 2,3,5,7 and a,b∈{1,2}, exhaustive when the coefficient board has <=4,000 entries, otherwise 4,000 distinct codes sampled by multiplication 7919 modulo p^(a+b+1), skipping zero endpoints. On each input the exact F_p linear-span test was compared with direct coefficient multiplication for up to 40 powers, stopping at the first nonzero. 12,128 individual moment checks; 11 all-zero cases, all positive detections occurred at n<=8. The span algorithm proved these 11 vanish at every order; the direct samples alone could not do that. For the explicit F_3 example above, the first 16 values are (0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0). This witnesses why the characteristic-p packet must retain derivative or Cartier data rather than only the first N powers.

Three actual archive diff lenses: [Frobenius face survival S95](https://github.com/eliottcassidy2000/math/commit/4e15d3c5d489c05b8f13eaf27b637d335b6c8056) uses a p-dilated face to retain nonzero channels; [Eisenstein specialization S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) distinguishes modular observations from literal forbidden classes; [radial degree-dependent depth S381](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns why an interior Laurent-span bound cannot be transferred to unbounded radial degree. [Hardy's Witt/necklace repair](https://github.com/eliottcassidy2000/each-problem/commit/e9dca2816cc50d74309f7c10bb0b0d9c73e8987b) likewise retains an actual graded alphabet rather than equating the ghost and multiplicative coordinates. Here the retained state is a linear space of named shifted constant-term observers, not a scalar sequence alone. The next issue is a mixed-prime integral/p-adic lift with uniformly bounded state count.
