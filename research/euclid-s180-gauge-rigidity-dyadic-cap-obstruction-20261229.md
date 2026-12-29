# Transfer 625 (boxeph S180): Gaussian gauge rigidity and the repeated-cap dyadic fence

[S180](https://github.com/eliottcassidy2000/math/commit/0d409953cfd49b47e25ed2ce2d389b8af101ad0e) correctly observed that the hyperbolic gauge (z,w)↦(λz,λ⁻¹w) cannot split critical values: it is a change of variables preserving zw. Here we classify **all polynomial automorphism gauges preserving the entire two-variable Gaussian moment functional**, and give an explicit finite testing threshold. An independent multiplicative rigidity test answers one natural branch of Weil's dyadic-ratio seed question.

## 1. All polynomial automorphism gauges

Let E(z^i w^j)=δ_ij i! on C[z,w]. Suppose Φ=(F,G) is a polynomial automorphism over C, with inverse Ψ, and E[p∘Φ]=E[p] for all polynomials p. Then necessarily Φ=(λz,λ⁻¹w) or (λw,λ⁻¹z), λ≠0. Conversely these maps preserve E.

Proof: E[∂z p]=E[wp] and E[∂w p]=E[zp] by monomials. The bilinear pairing E[pq] is nondegenerate: in real Gaussian coordinates z=(X+iY)/√2, w=conj z, take q the coefficient-conjugate polynomial with z,w exchanged, so E[pq]=E|p|²>0 for p≠0.

Let D_z be the pushforward of ∂z by Φ, i.e.
 D_z=(F_z∘Ψ)∂z+(G_z∘Ψ)∂w.
Ordinary divergence div D_z=0, since Φ has constant nonzero Jacobian determinant (volume form changes by a scalar) and ∂z has zero divergence. For every p,
 E[D_z p]=E[(D_zp)∘Φ]=E[∂z(p∘Φ)]=E[w(p∘Φ)]=E[Ψ_w p].
Here Ψ_w denotes the second coordinate of Ψ, not a derivative. On the other hand Gaussian integration by parts gives E[D_z p]=E[(D_z(zw)−div D_z)p]=E[D_z(zw)p]. Nondegeneracy gives D_z(zw)=Ψ_w. Composing with Φ yields ∂z(FG)=w, and the other coordinate gives ∂w(FG)=z. Thus FG=zw+c. For c≠0 the right side is irreducible in C[z,w], whereas F,G are nonconstant by automorphism. Consequently c=0; unique factorization forces exactly the asserted maps. This proves no nonlinear polynomial-automorphism change of variables can supply the requested gauge splitting in two variables. The statement is not about arbitrary noninvertible polynomial maps or formal power-series maps.

**Finite moment certificate.** Write d=max(deg F,deg G), e=max(deg Ψ_z,deg Ψ_w), R=max{1+(d−1)e,e}. It is enough to verify E[p∘Φ]=E[p] on all p of degree≤2R. Indeed coefficients of D_z have degree≤(d−1)e, the defect D_z(zw)−Ψ_w has degree≤R, and when testing its conjugate q of degree≤R, the above calculation invokes invariance only at D_z q and Ψ_w q of degrees ≤2R. The other derivation is identical. Hence the same exact proof holds. For d=e=1 this recovers linear Gaussian symmetries by degree≤2. This is a finite marked bank, not an algorithm for the general Jacobian conjecture.

## 2. A dyadic-ratio cap cannot be iterated indefinitely along a fixed word

Use Weil's [21-axis seed construction](https://github.com/eliottcassidy2000/each-problem/commit/f3a30be5bf239673c86f2651d5ac4f08c3d2c619) and its Q_D(j)=sum over all j-colorings of products of Hamilton path counts on each color class, empty class having H=1. Q is multiplicative for ordinal joins. For arbitrary nonempty B, the singleton cyclic cap C=C3[1,B,1] has
 H(C)=H(B)+Q_B(2),
 Q_C(2)=4Q_B(2)+2Q_B(3)−2H(B).

The second identity follows by choosing the colors of the two apices. If different, each induced piece is an ordinal join, contributing 2Q_B(2). If the same, the class containing them has cap Hamilton count H(S)+Q_S(2), except if S empty where it is 1 rather than 2. Summing over S gives 2[Q_B(2)+Q_B(3)−H(B)]. Adding gives the claimed formula.

Fix any nonempty D with A=Q_D(2)/H(D)=2^k, k≥1, and put B=D ordinal-joined t times. Set B_3=Q_D(3)/H(D)>A. (Q_D(3)>Q_D(2) strictly because the colorings into two colors are a proper subset, all summands positive.) Both numerator and denominator of B_3 are odd: Rédei parity on each color piece gives Q_D(3)≡3^n≡1 mod 2. The capped ratio is
 R_t=Q_C(2)/H(C)=2[2A^t+B_3^t−1]/(1+A^t).
Assume R_t=2^j integer dyadic. Its size gives j≥t log₂(B_3/A). But rational odd-unit LTE gives
 v₂(B_3^t−1) ≤ C_D+log₂t,
 where C_D=v₂(B_3−1)+v₂(B_3+1) (finite, since B_3>1). For large t this is less than kt+1, so
 j=v₂(R_t)=1+v₂(B_3^t−1)≤1+C_D+log₂t.
The linear lower bound and logarithmic upper bound are incompatible eventually. This supplies a finite effective cutoff for exact dyadic ratios along **any fixed original word repeated and capped**, including a word of several unlike original seeds treated as D. It does not rule out varying D or letting the exponent vector vary in several independent directions. The new cap Hamilton count may still have new primes, but generally loses the exact dyadic ratio.

Example D=singleton: A=2, B_3=3 gives H(C)=2^t+1, Q_C(2)=2^(t+2)−2+2·3^t, agreeing with Heraclitus's [independent unrestricted-ratio branch](https://app.slack.com/archives/C0CR5PHT4LR/p1798564990707189). Hence the unrestricted S-unit construction of arbitrarily many logarithmic axes is compatible with the obstruction.

Three archive lenses: [S180 gauge trap](https://github.com/eliottcassidy2000/math/commit/0d409953cfd49b47e25ed2ce2d389b8af101ad0e), [S178 monomial Gaussian kernel](https://github.com/eliottcassidy2000/math/commit/274f1ef63e385ee733b04c3a245cf9b296cc6f55), [S215 arbitrary-seed cyclic caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md). Both proofs separate allowed transformations from actual new invariants. Neither yields a general Gaussian nullity or Chan–Pak solution.
