# Arbitrary-degree signed Catalan marks and explicit 11/43 fence

AI-assisted elementary proof. Extends the [quadratic Catalan sign method giving 54/211](https://github.com/eliottcassidy2000/each-problem/commit/4742ee35dc551ea7771da252ac67a8b4594aab68). The new leading slope modestly improves to 11/43=0.25581395. More importantly the sign carrier has a degree-uniform definition and explicit bottleneck. No actual prime witness.

Use exactly the previous Proth chart and notation T=2^r,U=2^d,z,c,R_i=P_i-E_i; E_i=z^(2i)E_0, 0<=E_0<=2z/(TU). The global second-carry sign gate and the earlier factor fences apply. Let ell>=1 be an approximation degree and p>=0 an index. Take a monic degree-ell polynomial Q_{p,ell}(s) orthogonal to 1,s,...,s^(ell-1) for positive weight s^(p+1)dmu(s), dmu(s)=(1/(2pi))sqrt((4-s)/s)ds on (0,4). Its ell roots lie distinctly in (0,4) by the usual sign-change argument. Its coefficients are rational by the Catalan moments and nonsingular Hankel Gram, and after scaling by a positive integer write Q=sum_{j=0}^ell A_j s^j, leading coefficient positive and A_0 nonzero.

Define H_{p,ell}=sum_{j=0}^ell A_j k^(ell-j) T^j R_(p+j). Its pure expansion has its first ell coefficients zero. All subsequent coefficients are strictly positive: subtract from the monomial s^l (l>=ell) the interpolation polynomial of degree <ell at the ell positive roots; the remainder is the monic Q times a strictly positive divided difference on positive nodes. Therefore integrating against Q kills the interpolant and gives the integral of Q² times that divided difference, strictly positive. The tail estimate and exact signed perturbation give
    0<H^pure<=C_(p,ell,k) U/(T^(p+ell+1)z^(2ell+2)),
    H=H^pure-E_0 z^(2p) sum_j A_j k^(ell-j)T^j z^(2j).
The subtracted error is nonnegative for large T, since the bracket is a positive multiple of k^ell Q(T z²/k), and is <= C T^(ell-1) z^(2p+2ell+1)/U.
If the error is <1 and H is a nonzero integer, then H>=1, hence
    z²<=C U^(1/(ell+1))/T^((p+ell+1)/(ell+1)).
As before, integrality/nonzero follow if d-pr tends to infinity, even if later R_(p+j) have denominators: R_p odd, T^j R_(p+j) divisible by 2^min(r,d-pr) for j>=1, so the first term has strictly smaller fixed valuation v2(A_0). This is a direct termwise check.

Within fixed degree ell, previous index p-1 gives error bound
    C U^((2p-1)/(2ell+2)) /
       T^(((p+ell)(2p+2ell+1)-2(ell²-1))/(2ell+2)).
Thus its fixed-size exponent gate is
    d/r < G_ell(p) = p+2ell+1 + (3ell+3)/(2p-1), p>=1,
with constant margin sufficient at equality. The degree-ell bottleneck is an explicit minimum of this rational expression over the integer p-bank actually used. This is not a claim that all degrees can be initialized at arbitrary ratios d/r.

**11/43 step.** Suppose d<=10r-D(k), contrary, with r tending to infinity. The already proved 54/211 gives d>=(49/5)r-O_k(1). Global second-carry positivity gives z²<=C sqrt(U)/T. The degree-one p=1 perturbation <=C U^(1/4)/T^(5/2) is <1 by D large, so z²<=C sqrt(U)/T^(3/2). Degree two p=0 error <=C U^(1/4)/T^(11/4)=o(1), yielding z²<=C U^(1/3)/T. Degree two p=1 crosses easily, since G_2(1)=15; it yields z²<=C U^(1/3)/T^(4/3). No need to traverse the degree-two p=3 bottleneck.

Transition to degree three p=0: its perturbation is <=C T² z^7/U <= C U^(1/6)/T^(8/3)=o(1) in this band, so z²<=C U^(1/4)/T. For degree three p=1..6, G_3(p) is respectively 20,13,62/5,89/7,40/3,155/11, all strictly >10. (The last four are computed directly by the displayed formula.) Thus all these marks have error<1. The final p=6 gives z²<=C U^(1/4)/T^(10/4)<=C 2^(-D/4)<1, impossible. All integer checks apply because d>=(49/5)r-O_k(1) and every p<=6. This proves d>10r-O_k(1), equivalently 43h<=11n+O_k(1).

Degree-uniform signs come from a positive moment measure, not numerical optimization. For a larger target d/r, the first degree-one p=1 initialization can fail at ratio 10 even though subsequent degree-three gates permit more; this is the next literal obstruction. A proof of positivity at every approximation degree in its own regime would NOT by itself establish the quarter limit. All five coefficients still require actual prime terms.
