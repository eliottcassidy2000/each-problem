# S5939 — the sharp wild conductor and a universal Fermat-quotient unit obstruction

Historical source: [finite Frobenius ancestry and golden unit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_golden_frobenius_ancestry_20261209/README.md). It establishes the one-residue-digit test on the real prime cyclotomic branch. Here we reconstruct the deeper nilpotent overlap rather than extrapolating that residue criterion to wild ramification. The [S5938 all-minor period staircase](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df) and [S5936 golden Smith repair](https://github.com/eliottcassidy2000/each-problem/commit/116f75efafd4b1394a06064a9c08c95221b74424) already separate distinct local digits. The [neighbor Mazur overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_mazur_joint_defect_petersen_20261209/README.md) also requires the integral frame, not only characteristic polynomials; peer [Gauss S141](https://github.com/eliottcassidy2000/each-problem/commit/60dafe0fc7475f169b5260ddd2c9d3fbcbb0086e) warns that the repeated-prime layer of a divisor chart is genuinely different from a squarefree layer.

## 1. Sharp two-branch Frobenius conductor

Let E be a number field having a unique prime 𝔭 over p with residue F_p, totally ramified of degree e. For c≥1 define the finite free integral order
```
A_c = { (a,b)∈Z×O_E : b≡a mod 𝔭^c }.
Ψ_p(a,b)=(a,a).
```
Its generic normalization is Q×E. This endomorphism is a p-Frobenius lift, i.e. Ψ_p(x)≡x^p modulo pA_c, **iff (p−1)c≥e**.

Proof: both componentwise quotients by p must be integral and their difference must lie in 𝔭^c. After clearing p, the latter is exactly b^p−a^p ∈𝔭^(e+c). Write b=a+z, v_𝔭 z≥c. Terms of the binomial expansion of intermediate degrees 1≤j<p contain a factor p, hence have valuation at least e+c; the final term z^p has valuation at least pc. The stated inequality suffices. Conversely take a=0 and b∈𝔭^c of valuation exactly c. Then x^p=(0,b^p) and p-divisibility in A_c requires pc≥e+c, proving necessity. Thus c_min=ceil(e/(p−1)). This is a sharp conductor, not a bound derived from the determinant alone.

If E is an abelian subfield of Q(ζ_(p^a)), the other prime lifts Ψ_q(a,b)=(a,σ_q b) for q≠p (cyclotomic Frobenius σ_q) exist and commute with Ψ_p and one another. Indeed σ_q preserves 𝔭^c and fixes integers, and modulo q on the normalization it is q-power Frobenius. After dividing the componentwise difference by q, the shared congruence survives since q is a unit modulo 𝔭^c. For p, the sharp condition above suffices. Thus these are explicit all-prime integral carriers.

A top algebraic unit b lifts to a unit of A_c exactly if b≡±1 modulo 𝔭^c, because the rational component must be an integer unit and matching residues of its inverse then follow. After localizing away from p, replace ±1 by the rational unit group of that localization. For tame e≤p−1 the minimum c is one, reproducing the original golden condition. For wild e>p−1 the nilpotent digit is unavoidable on this two-branch model.

This does not contradict the global ancestry lemma: arbitrary finite carriers may have extra branches. In fact a two-branch local order projecting surjectively onto both Z_p and O_(E_p) with nontrivial gluing must be their pullback over the common residue F_p when e>1. The subdirect-product theorem gives a shared quotient Z_p/p^r ≅ O_(E_p)/𝔭^d; lengths imply r=d and characteristic p^r=p^ceil(d/e), hence r=d=1. The product with trivial quotient also fails the lift (test (0,1)). Thus full projection to the maximal wild order and this two-branch Frobenius lift cannot coexist. Our A_c for c>1 has projected top order Z+𝔭^c, properly smaller than O_E, while still normalizing to it.

## 2. Every tame-invariant prime-power group-ring seam

Let B_a=Z[C_(p^a)]^H with H the compatible cyclic subgroup of order h|p−1 of (Z/p^a)^×, and E_a=Q(ζ_(p^a))^H. Put B_0=Z. Factor X^(p^a)−1 = (X^(p^(a−1))−1) Φ_(p^a)(X). The two ideals have intersection their product (monic, rationally coprime), and their sum is (X^(p^(a−1))−1,p), since Φ_(p^a)=p modulo the lower polynomial. Consequently the full group ring is exactly the pullback of the lower ring and top cyclotomic integers over F_p[C_(p^(a−1))]. Taking H invariants commutes with this pullback. The lower invariant orbit sums reduce onto the invariant overlap, because H permutes the monomials. The top map is surjective onto the invariant overlap at p by averaging (h is a p-unit), hence also globally since the target is finite p-primary. We obtain
```
B_a = B_(a−1) ×_{D_a} O_(E_a),
D_a = (F_p[ε]/ε^(p^(a−1)))^H.
```
Linearize the tame action: choose t=(1/h)Σ_{u∈H} ū^(-1) u·ε, where ū∈F_p^×; then t=ε+O(ε²), and u·t=ūt. Thus D_a=F_p[t^h] truncated to length
```
L_a = ceil(p^(a−1)/h) = 1+(p^(a−1)−1)/h.
```
This is also O_(E_a)/𝔭_a^(L_a): the full cyclotomic top ideal is generated by ζ_(p^a)^(p^(a−1))−1, valuation p^(a−1) with respect to ζ−1; intersecting E_a divides valuations by the tame degree h, rounding up. Since e_a=p^(a−1)(p−1)/h, the overlap depth is **exactly** the sharp direct two-branch conductor ceil(e_a/(p−1)) from §1.

On the normalization, Ψ_p removes the top root and evaluates the lower generic element at ζ_(p^a)^p. This maps the independent lower/top chart B_(a−1)×O_(E_a) into the pullback B_a itself: the lower Ψ_p and substituted top values agree on D_a because they are both given by replacing X by X^p on the lower polynomial. Thus the Ψ_p map on the additive overlap defect is zero. For q≠p, Ψ_q on D_a sends ε to (1+ε)^q−1, so filtration by t^h has graded eigenvalues q^(hj) modp on levels j=0,...,L_a−1. Here the *ring* Frobenius on D_a is not generally identity: it raises the nilpotent coordinate to its p-th power. Its zero action on the additive defect is different.

In particular the normalization index of B_a has p-length Σ_{j=1}^a L_j = a+( (p^a−1)/(p−1)−a )/h. This follows recursively from the surjective difference map to D_j. No scalar discriminant replaces the individual nilpotent layers.

## 3. Universal deeper unit obstruction at the first wild rung

Take a=2 and h=p−1, so the top branch E_2 has degree p, B_1=Z×_(F_p)Z, and D_2=F_p[T]/T² with T=(X−1)^(p−1)=1+X+...+X^(p−1). All units of B_1 are ±(1,1), since p is odd.

For an ordinary positive c coprime to p form the genuine algebraic unit
```
u_c=Norm_(Q(ζ_(p²))/E_2) ((1−ζ_(p²)^c)/(1−ζ_(p²))).
```
Each ratio is a unit by the cyclotomic norm identity. Its reduction in D_2 is the product over r=1,...,p−1 of (1+X^r+...+X^((c−1)r)). In Z[C_p] that product evaluates to 1 at every primitive p-th root (permute nonzero exponents by c), and to c^(p−1) at X=1. Therefore it is exactly
```
1 + ((c^(p−1)−1)/p) (1+X+...+X^(p−1)).
```
Reducing mod p yields 1+q_p(c)T, q_p(c) the Fermat quotient. Its residue at the closed point is 1, always passes the historical ancestor residue test, but the extra nilpotent digit need not vanish.

**u_c^m lifts to an integral unit of B_2 iff m q_p(c)≡0 modp.** Indeed the only matching lower unit with residue1 is +1, and (1+qT)^m=1+mqT. This also characterizes the minimal direct two-branch order A_2 for E_2. Choosing c=p+1 gives q_p(c)≡−1 for EVERY odd p, so a genuine top unit with good residue but no global unit lift in these carriers exists at every first wild rung; exactly its p-th powers pass. In particular c=2 passes already at exponent one precisely at a base-2 Wieferich prime. At p=3 the real ninth-root unit 2+ζ_9+ζ_9^-1 has this defect, whereas its cube lifts. The assertion is specific to the stated group-ring and direct-thickening carriers, not a universal obstruction on all possible finite extra-branch models.

## 4. Finite literal product replay

At all odd p≤101 and c=2,...,p+1 coprime to p, multiply the factors in F_p[C_p] by cyclic convolution. Compare coefficients to [1+q,q,...,q], q=(c^(p−1) mod p²−1)/p modp. All 1134 cases pass; 1124 have nonzero Fermat-quotient digit. The p+1 choice uniformly has q=−1, no prime-distribution assumption.

The wild overlap conjecturally needed for global shtuka is not solved here. The exact new local model upgrades ancestry from a reduced shared residue to a measured nilpotent overlap, and provides a specific repaired unit power or specific missing digit rather than merely reporting the failure. Next: apply the same shared-frame principle to Mazur's two Frobenius comparisons.
