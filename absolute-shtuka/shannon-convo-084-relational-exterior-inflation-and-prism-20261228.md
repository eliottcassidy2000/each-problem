# The graded relational obstruction, functorial replication, and an exact Paley-prism carrier

Convo chunk 84, lines 36940–37234 (read in full). The conversation proposes a relational natural-number object built from finite sets and exterior incidence lattices. This supplies two precise structural theorems and an actual bridge, not an identification with absolute shtukas or a proof-equivalence of open conjectures.

## 1. All exterior degrees are one obstruction algebra
Let X have n>=2 elements, V=Z^X, epsilon:V->Z the coordinate sum, W=ker epsilon, e=sum of the coordinate basis. On E_r=Λ^r V use simplex boundary ∂=contraction by epsilon and coboundary δ=e∧-. Define
    K_r(X)=E_r/(im δ+ker ∂), 1<=r<=n.
The lower-degree K_2 is the complete comparison critical group from the conversation and the [regular-action trace quotient](https://github.com/eliottcassidy2000/each-problem/commit/0222751b5e2eb33b80300b0073990a019b76d7e5).

There is a canonical S_X-equivariant isomorphism
    K_r(X) ≅ Λ^(r−1)_(Z/n) K_2(X),
in particular K_r ≅ (Z/n)^(binom(n−2,r−1)).
For r=1 interpret the exterior power zero as Z/n. To prove, choose any t in X to write V=Z e_t ⊕ W. Then ∂ maps Λ^r V onto Λ^(r−1)W with kernel Λ^r W. Put w=e−n e_t. Since ∂(e∧x)=n x−e∧∂x, the image of im δ under ∂ is exactly nΛ^(r−1)W+w∧Λ^(r−2)W (omit the latter for r=1). Modulo n, w is the constant vector and does not depend on t, and it is primitive in W. The quotient is therefore precisely the indicated exterior power of W/(nW+Zw). The isomorphism is independent of t and equivariant.

The usual wedge product on this quotient gives an actual shifted graded ring on ⊕K_r. On incidence representatives one can write u*v=e_t∧∂u∧∂v with degree r+s−1; changing t alters the representative by an element of the boundary kernel. It is thus more than a row of numerically equal ranks.

## 2. Literal addition obstructs; uniform replication gives a precise correspondence
Suppose X⊂Y, |Y|=m>n. For 2<=r<=n−1 the literal coordinate inclusion E_r(X)->E_r(Y), multiplied by an integer c, descends to K_r exactly when m|c, in which case the resulting map is zero. Indeed W_X embeds as zero-padded vectors, and modulo every prime ℓ|m its image meets the diagonal of Y trivially (at least one missing coordinate). The primitive w_X and r−2 other basis vectors remain independent in W_Y/diagonal modulo ℓ. Their wedge is primitive at every ℓ|m. Since the source relation w_X∧Λ^(r−2)W_X must die in K_r(Y), c must be divisible by m. The converse is immediate from m-torsion. This does not prevent other, nonliteral maps. Degree one is a separate scalar case.

Now take a uniform k-to-one map Y->X with m=kn, k>=1, and define R:W_X->W_Y by replicating each coordinate across its fiber, P:W_Y->W_X by summing each fiber. On exterior degree j=r−1 the maps
    I=k Λ^j R : K_r(X)->K_r(Y),
    D=Λ^j P : K_r(Y)->K_r(X)
are well-defined and natural under permutations respecting the fibers. The factor k kills the relation from n and from w_X: kR(w_X) is constant modulo m. Conversely P(w_Y)=k w_X using compatible chosen roots, so it preserves the target relations. Modulo each prime dividing n, R injects on the reduced W/diagonal modules (a repeated vector is constant only when its source is constant). Thus it is a split coordinate embedding over Z/n, by choosing a basis at each prime power, and so are all exterior powers. Multiplication by k identifies the Z/n coefficient module with the k-multiples in Z/m. Consequently I is injective. D I=k^r id since PR=k id. For k coprime to n this gives an actual split injection; for k sharing a prime with n and K_r(X) nonzero, no group splitting is possible: in the corresponding homocyclic primary factor of K_r(Y), the image is contained in pK_r(Y), whereas a nonzero direct summand cannot be so contained.

These maps compose along successive uniform refinements, with the scale factors multiplying. The shifted algebra product and refinement maps are different structures: I has exactly one overall k, not k per wedge factor.

The perfect pairing on K_2 is sum_i b_i c_i/n mod Z. In higher degrees take the determinant of the unnormalized dot-product matrix and divide by n (equivalently the exterior perfect pairing over Z/n followed by the standard embedding into Q/Z). Then I and D are adjoint because R and P are transpose maps and k/m=1/n. In particular the pairing on the inflated source image is multiplied by k^r relative to its own pairing. This names the ramification loss, rather than supposing a scalar prime decomposition implies functorial descent.

## 3. A literal fixed-fiber quotient gives the Petersen/Paley prism critical group
Specialize to r=2, k>=2 and n>=3. Let H=(S_k)^n act within the fibers. Any fixed quotient class must have coordinates equal within each fiber: a transposition changes only its two coordinates, and cannot alter a class by a nonzero global constant because another coordinate is fixed. Thus
    K_2(Y)^H ≅ {x in (Z/(kn))^n : sum x=0 mod n}/<1>.
Set the last coordinate to zero by subtracting a constant. Use the first n−2 coordinates and the sum divided by n modulo k. This gives
    K_2(Y)^H ≅ (Z/(kn))^(n−2) ⊕ Z/k.
Under that chart, the image I(K_2(X)) is exactly k multiples of the first n−2 coordinates with last component zero. The quotient is (Z/k)^(n−1). This is a genuine exact sequence, split iff gcd(k,n)=1.

The restriction of the K_2(Y) pairing to fixed classes is sum x_i y_i/n mod Z. Reduction to K_2(X) is surjective with kernel of size k^(n−1), isomorphic to (Z/k)^(n−1) (take last coordinate zero and every other coordinate a multiple of n). That kernel is exactly the radical. The full fixed carrier and the smaller comparison space therefore have distinct pairing semantics even when their orders are related.

Now take n=q≡1 mod4 an odd prime power, k=(q+3)/4. The [complementary Paley prism with unit spokes](https://github.com/eliottcassidy2000/each-problem/commit/226cd739d141f05b1bdbf8159ba282bbd8268328) has Laplacian [[L+I,-I],[-I,L'+I]]. Eliminating the B-shore generators by the unit relation B=(L+I)A leaves k(qI−J), as LL'=((q−1)/4)(qI−J). On the zero-sum divisor lattice this identifies its critical group with W_X/[k(qI−J)V_X]. This is *canonically* the same group as K_2(Y)^H: reduce a zero-sum vector mod kq and take its block-constant class. Every fixed class has sum divisible by q, so subtract a suitable constant to make the sum divisible by kq, then lift to an exactly zero-sum integer vector. Kernel consists of zero-sum vectors constant mod kq, with constant divisible by k (because q times it is 0 mod kq), precisely k(qI−J)V_X. The correspondence is equivariant for simultaneous rail relabelings preserving the graph; no arbitrary graph symmetry is claimed. In general it is *not an isometry* for the prism's nondegenerate linking pairing, because the ambient complete-graph restriction has the radical just computed.

At q=5,k=2, the 10-site complete comparison carrier fixed under the five pair swaps is literally Z/2 ⊕ (Z/10)^3, and canonically isomorphic as a finite group to the Petersen critical group of size 2000. Its radical has size 16. Thus the conversation's 16*125=2000 echo is accompanied by a precise quotient and embedding; the 125-state smaller K_2(K5) is the nondegenerate reduction, not a claim of a group law on the 125 Cayley trees. One must not identify the fixed group's inherited pairing with Petersen's own perfect pairing.

Replay: enumerated all source and block-constant normalized residue assignments for n=2,...,5,k=2,3,4; 46,240 checks, matching fixed sizes, embedded sizes and quotient sizes. Example n=4,k=2 gives 128 fixed classes, 16 embedded source classes, quotient 8. The proofs are all-order.

The result is a concrete graded relational object with one controlled multiplicative refinement and an obstruction to literal inclusion. It does not realize the full F_1 arithmetic geometry or derive Collatz/Chan–Pak/Moore conjectures from it.
