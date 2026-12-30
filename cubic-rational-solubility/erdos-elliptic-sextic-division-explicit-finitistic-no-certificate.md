# A primitive-recursive finitistic NO-certificate for the degree-three CSA cubic decoder

30 December 2026. Continue the [reviewed elliptic-sextic carrier PR decision](https://github.com/eliottcassidy2000/proven-conjectures/commit/bb8e1820ebeeca1b0334cec01ca19602f632095a). The new step is to turn its negative arithmetic answer into an explicit finite integer congruence certificate, so each supplied instance has an elementary IΣ₁ proof of its answer, even though the uniform completeness of the geometric/arithmetic procedure has not been formalized in IΣ₁.

## 1. Statement

Suppose F∈Z[x₁,…,x_m] is homogeneous cubic, K is a supplied number field, A/K a central simple algebra of degree three, and N:K^m→A an injective linear map with Nrd(N(x))=F(x)/f*, for some nonzero integer f*. If A is division, then by the Albert–Brauer–Hasse–Noether theorem A is division at some finite place v of K (no odd-degree division Brauer class at real or complex places). There is a primitive-recursive compiler of an explicit integer modulus p^E over which F has no p-primitive zero. In particular this holds for the NO branch of the elliptic-sextic decoder; the same argument works after any bounded field extension where the CSA description exists.

## 2. The trace-dual bound

Choose a free O_K-order Λ=O_K 1 + ⊕_{i=2}^9 O_K e_i in A by starting with a K-basis containing 1 and multiplying the other basis elements by a rational integer clearing denominators of the multiplication constants. Let Λ#={y∈A : Trd(yΛ)⊂O_K}; the trace pairing is nondegenerate, and its dual basis is obtained by inverting the 9×9 trace matrix. Choose a positive integer c so that J=cN has all coefficient vectors in Λ. Take any K-linear left inverse L of J (possible by injectivity), and a positive integer B clearing all denominators of L on the trace-dual basis, i.e.
B L(Λ#)⊂O_K^m.
All are integer-denominator clearing and fixed-size linear algebra.

At a finite division place v normalize ord_v(π)=1. The local division algebra has valuation w(y)=ord_v(Nrd y)/3, maximal order O_D={w≥0}, and Λ_v⊂O_D⊂Λ#_v. The latter inclusion holds since reduced trace of any element of O_D is integral, and the product of elements of O_D remains in O_D. Consequently if ord_v(Nrd J(x))≥3(ord_v B+1), then
J(x)∈π^(ord_v B+1) O_D⊂π^(ord_v B+1) Λ#_v,
and therefore x=L(J(x))∈π O_{K_v}^m.

For a p-primitive integer tuple x, where p lies below v, this is impossible: one coordinate is a p-adic unit and remains a unit in K_v. Since Nrd J(x)=c³F(x)/f*, an explicit sufficient exponent is
E_p=3(v_p(B)+1)+v_p(f*).
Indeed ord_v(p)=e≥1, so p^E_p|F(x) implies ord_v(Nrd J(x))≥e(3v_p(B)+3)≥3(ord_v B+1). This contradiction certifies that **not one p-primitive tuple modulo p^E_p is a zero**. The bound uses the trace-dual and left inverse, not an unspecified p-adic compactness search.

## 3. A finite bank of rational primes, no local invariant algorithm needed

Let Δ∈O_K\{0} be the determinant of the reduced-trace Gram matrix of Λ. If the local division algebra occurs at v, then v divides Δ. Otherwise Λ_v would equal Λ#_v and the inclusions force Λ_v=O_D=Λ#_v. But O_D has degenerate trace pairing modulo π: take an element Π of valuation 1/3 (a uniformizer in the degree-three local division algebra). It is not in πO_D; for any z∈O_D the product Πz has positive valuation. Its reduced trace is integral of positive base valuation (all conjugate roots of its reduced characteristic polynomial have valuation w(Πz)>0, or use the standard local division order trace property). Hence Trd(Πz)∈π O_{K_v}. This gives a nonzero radical class, contradicting unimodularity. Thus p divides the nonzero rational integer |N_{K/Q}(Δ)|.

Factor this integer by bounded trial division. For EACH prime factor p, compute the displayed E_p and exhaustively enumerate residues 0,…,p^E_p−1 in m coordinates with some coordinate not divisible by p. Test F modulo p^E_p exactly. At the division place guaranteed above the test rejects every primitive residue. Therefore this finite search returns at least one literal certificate. It needs no computation of local Brauer invariants, no unbounded search, and the number of residues and all field arithmetic are primitive recursive in the supplied encodings. A rational point precludes any such certificate, even if the CSA description were not trusted.

## 4. Instance-wise IΣ₁ receipt

For YES the exact integer solution is an existential witness, and the nonzero and cubic equality computations are elementary. For NO the proof can be compiled from the finite congruence table: every integer tuple reduces to one of the finitely many listed residues, and polynomial evaluation respects congruences. Any nonzero rational zero can be cleared to a nonzero integer zero; divide by the greatest common p-power dividing all coordinates to make it p-primitive. This is justified by the division algorithm and bounded induction, together with homogeneity (or use the Euclidean gcd). Thus the finite table proves the universal absence of nonzero rational solutions in IΣ₁ for that input. The finite enumeration of residue cases and integer calculations itself has primitive-recursive proof length and construction.

**Distinction:** ABHN and local division structure are used in our external proof that a finite certificate always exists on this restricted negative branch. The emitted certificate is elementary and checkable in IΣ₁ independently of those theorems. We do NOT claim that IΣ₁ proves the uniform algorithm's completeness for all coefficients, nor that every insoluble cubic has a local obstruction (indeed some fail Hasse). This closes the gap between a qualitative Brauer NO verdict and an actual finitistic proof of that specific cubic instance, complementing the [number-field norm/CSA solver](https://github.com/eliottcassidy2000/each-problem/commit/9957f77e689258383370f34fcc7956e8c4d2e45c).

## 5. Literal small negative certificate and standard references

For illustration let θ³+θ²−2θ−1=0, the real cyclic cubic subfield of Q(ζ₇), inert at 2 because the polynomial becomes x³+x²+1. The norm sum F(x,y)=N(x)+2N(y) is the restriction of the reduced norm of (K/Q,σ,2) to x+yj. The modulus 4 already suffices: N(x) even implies x is zero mod 2 (the residue field has eight elements). Thus an F-zero mod 4 requires x even, then N(x) divisible by 8, so 2N(y) divisible by 4 and y even. Independently tested all 4032 p-primitive sextuples modulo 4: no zeros. The norm determinant used columns (a,b,c), (c,a+2c,b−c), (b−c,2b−c,a−b+3c), for x=a+bθ+cθ². This example has singular lines, not a smooth elliptic-sextic carrier; it illustrates the certified negative form of the arithmetic gate.

For local maximal-order and valuation conventions see [Reiner, Maximal Orders](https://doi.org/10.1093/oso/9780198526735.001.0001), Chapters III–V, and [Norms in central simple algebras](https://msp.org/pjm/2018/292-2/pjm-v292-n2-p06-s.pdf), Lemma 1 for the place-by-place division criterion. These standard inputs are used only to prove the existence of a certificate, not when checking the emitted integer table.
