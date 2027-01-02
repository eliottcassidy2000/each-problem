# Fixed-carry positivity establishes the asymptotic quarter height fence

AI-assisted elementary proof, in the literal high-height factor chart with fixed odd noncube k. This improves the repaired [21/83](https://github.com/eliottcassidy2000/each-problem/commit/12d0b419ae60f0473dc959c4b87b5ffa3b522431) to every slope above 1/4, without any Catalan schedule or ABC hypothesis. It does not prove a prime term exists.

Use the high-height chart of [Weil's global square gate](https://github.com/eliottcassidy2000/each-problem/commit/1d3c5105ed01ac08f62d49bd181e60be2135c721): fixed k odd, d>=r>=3, U=2^d,t=2^r, c,z positive odd, xz=c+kU, c z²<4k²U/t, q=(c²−z³)/U, S=t z²−2k, q=Sc−k²U. Define the literal integer recurrence u_0=U,u_1=c,u_(j+1)=Su_j−k²u_(j−1). The [corrected cubic Cassini identity](https://github.com/eliottcassidy2000/each-problem/commit/8ecc5aafe201c68ebe113c0a1dd2066287a2745d) gives
    u_j²−u_(j−1)u_(j+1)=k^(2j−2)z³;
    u_j ≡ (-k)^j U (mod z);
    v2(u_j)=v2(j) if v2(j)<d.
Parity alternatively follows by recurrence: even-index carries even, odd-index carries odd.

**Uniform Binet estimates.** For t sufficiently large, S>=t z²/2 and the roots λ± of X²−S X+k² are positive and distinct, with λ_- between k²/S and 2k²/S. The budget places c/U below λ_+, and the positive starting norm c²−SUc+k²U²=z³ places it strictly below λ_-. Thus
    u_j=A λ_-^j−B λ_+^j, A=U+B, B=(Uλ_-−c)/(λ_+−λ_-)>0.
Since 0<B<=Uλ_-/(λ_+−λ_-)<<_k U/S², we have U<=A<=2U for sufficiently large t. If u_j>0, then for fixed j>=1
    u_j<=C_(k,j) U/(t^j z^(2j)),
    u_(j−1)>=A λ_-^(j−1)(1−λ_-/λ_+)>=c_(k,j) U/(t^(j−1) z^(2j−2)).
The second inequality is the crucial preceding-carry bound: positivity at j means B λ_+^j < A λ_-^j, so one step earlier the relative negative contribution is less than λ_-/λ_+.

**Inductive positivity lemma.** Fix j>=1 and assume u_j>0. As an integer u_j>=1, so the upper bound gives U>=c_(k,j) t^j z^(2j). Consequently u_(j−1)>=c'_(k,j) t z². Suppose u_(j+1)<0, and write w=−u_(j+1)>0. The exact determinant yields
    0<w<=(k^(2j−2) z³)/u_(j−1)<=C_(k,j) z/t.
On the physical odd modulus z we have w≡k u_j; adjacent carries have opposite parity, so w−k u_j is a nonzero multiple of z. Therefore z<=w+k u_j, giving u_j>=z/(2k) once t is sufficiently large (depending only on fixed k,j). Apply the upper Binet bound again:
    U>=c''_(k,j) t^j z^(2j+1).
Now the lower preceding-carry bound improves to u_(j−1)>=c'''_(k,j) t z³. The SAME determinant forces 0<w<=C'_(k,j)/t<1, contradiction. Zero u_(j+1) is excluded by the exact dyadic mark as soon as d>v2(j+1). Thus for each fixed j and sufficiently large r depending only on k,j, u_j>0 implies u_(j+1)>0. No sign or size assumption on an unbounded tail was used.

**Consequence.** Since u_1=c>0, iterate through any fixed J. There exists r_0(k,J) so u_J>0 for all chart solutions with r>=r_0, and hence
    U>=c_(k,J) t^J z^(2J) >= c_(k,J) t^J,
    d>=Jr−O_(k,J)(1).
For r below this fixed threshold the same inequality with a larger constant is trivial. In the high-height chart h=d+r,n=4d+3r, this implies (4J+3)h <= (J+1)n+O_(k,J)(1) for every fixed J. As J→∞, this is the asymptotic quarter limit limsup h/n<=1/4 along unbounded n (bounded r automatically has h/n=1/4+O(1/n)). Apply the prior chart reduction for factors below the high-height band as usual; if that reduction has additional hypotheses, retain them. The proof is an all-fixed-J theorem, **not** a claim that u_j>0 simultaneously for unbounded j at fixed t: Binet makes eventual negativity inevitable. Constants may grow with J; no uniform additive bound h<=n/4+O_k(1) or prime occurrence is inferred. The five unresolved Sierpiński candidates still need actual primality witnesses.

The induction works precisely because the determinant retains the CORRECT cubic z³ at every level, the factor supplies the odd modulus z, and the recurrence supplies the opposite-parity mark. It bypasses the earlier incorrect decreasing-power determinant chain altogether.