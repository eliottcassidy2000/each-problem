# The Cayley telescope has an exact odd-prime clock and a dyadic no-finite-register theorem

Transfer 675, [S116n25](https://github.com/eliottcassidy2000/math/commit/32619a6540e4136b32d1a0aee291a76228c314bf). Disambiguate the archive's two operations: Q(x)=(1+x)/(1−x) is order four on the rational projective line, and the ordinary successor U(x)=x+1 has infinite order. The addresses x_n=(n−1)/(n+1) obey Q(x_n)=n, so their successor is T=Q^−1 U Q=(x+1)/(3−x), not Q itself. The multiplicative formal group law is a different operation: Q((x+y)/(1+xy))=Q(x)Q(y) wherever defined.

## Odd prime-power chart

For odd p and e≥1, reduce on P1(Z/p^e), the disjoint charts [x:1] with x arbitrary and [1:y] with y∈pR. Matrices for Q and U have determinants 2 and 1, both units. Q^2(x)=−1/x and Q^4=id. Its only shorter orbits are fixed roots x²=−1, two if p≡1 mod4 and none if p≡3 mod4; Hensel lifts them uniquely. Thus on p^e+p^(e−1) points there are f fixed points and (p^e+p^(e−1)−f)/4 four-cycles.

U^k sends [x:1] to [x+k:1], and [1:y] to [1+ky:y]. The latter returns precisely when ky²=0 mod p^e. All the affine chart is one period-p^e cycle. For each j=1,...,e−1 with v_p(y)=j there are (p−1)p^(e−j−1) points of exact period p^max(e−2j,0); infinity is fixed. This also gives T's entire period histogram since Q conjugates it to U. The Cayley integer addresses traverse only the one length-p^e cycle, **not all projective points**. This is a literal square-valuation staircase different from the order-four symmetry. Verified 4,852 individual projective points, p=3,5,7,11,13 and e=1,2,3.

## Dyadic adaptive Q chart

At p=2 the determinant of Q is not a unit, but as a Q_2 projective map it is a homeomorphism of order four. Use primitive 2-adic integral projective coordinates P=[a:b]. If both are odd, Q raw coordinates (a+b,b−a) have common factor exactly 2; otherwise they are both odd and no common factor. Write ε(P)=1 in the first sector and 0 in the other two residue sectors (even affine and even reciprocal). If ν(P,P')=v_2(det(P,P')) using primitive representatives, then
```
ν(QP,QP') = ν(P,P')+1−ε(P)−ε(P').
```
This follows from det Q=2 and the exact primitive rescaling. Thus inside same-residue sectors, Q increases precision by one on the even/reciprocal side, decreases precision by one on the odd side. For any h≥1 use h bits in the even affine and even reciprocal charts, h+1 bits in the odd affine chart. This adaptive partition is Q-invariant with exactly 2^(h+1) cells, all cycles length four. Indeed Q swaps sectors ε, and Q² swaps the two nonodd residue sectors; hence Q² fixes no cell. Explicitly checked all 4,092 cells at h=1..10. This is the precise extra-bit tariff for the archived Q⁴ claim.

## No finite joint register for Q and successor, even on rational inputs

**Theorem.** There is no finite deterministic state encoding of P1(Q) refining its three mod-2 residue sectors on which both Q and U act as state transitions. The same is true over Q_2. No continuity assumption on the encoding is needed.

Proof. The composition F=U∘Q is F(x)=2/(1−x). Its fixed point equation is x²−x+2=0. By simple-root Hensel there is a unique odd 2-adic root α, and α≡3 mod4. For any x≡α mod4 unequal to α,
```
F(x)−α = 2(x−α)/((1−x)(1−α)),
v_2(F(x)−α)=v_2(x−α)−1.
```
Both denominator valuations are exactly one. Hence if v_2(x−α)=k≥2, the first k−1 iterates stay odd, the (k−1)-st has residue 1 mod4 (distance valuation one), and the kth is nonaffine mod2 (valuation negative or infinity). At step zero x is odd. For every k choose a positive integer x with v_2(x−α)=k by selecting the opposite next binary digit to the root. These rational starting points have mutually distinct first-exit times from the odd residue sector under iterations of the same F. If two shared a state in a finite encoding respecting residues and both Q and U transitions, their entire F-residue itineraries would coincide. Contradiction.

This is an unbounded *joint* register obstruction even though Q alone admits the preceding exact finite adaptive cyclic tiling at every depth. It concerns the literal Möbius maps, not arbitrary chaotic dynamics, computational universality, or ordinary Collatz. The expanding fixed point lies in Q_2, but the separating family consists of actual positive integer inputs and their exact rational iterates. Individual return symmetry and a jointly closed arithmetic clock are not interchangeable.

## Replay outline

Exact homogeneous normalization at odd modulus: for [a:b], divide by b if b is a unit, else by a. Exhaust the p^e+p^(e−1) chart points; compute Q^4, Q and Q² shorter periods and count U's orbit steps. At dyadic adaptive precision, take x even modulo 2^h, y even reciprocal modulo 2^h, x odd modulo 2^(h+1). Apply (a+b,b−a), divide both by 2 iff a,b odd, normalize by a unit and reduce to the output sector's depth. These computations use only integer modular inverses. The determinant identity proves that every chosen representative gives the same output cell.

Three cross-field roots: [S116n22 signed Lucas Smith clocks](https://github.com/eliottcassidy2000/each-problem/commit/8a05ad54fda43845a61d609d786d4f63158d2bab), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [dyadic marked wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md). The recent [mixed-depth root lattice theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7fac5b1f5eaace13ddf1bd1f29aef123b774f91) similarly keeps physical precision at each transition rather than only the scalar return order. The actual open question here is what additional nonfinite register is sufficient to control jointly defined arithmetic dynamics; this obstruction is no claim of a solution of Collatz.
