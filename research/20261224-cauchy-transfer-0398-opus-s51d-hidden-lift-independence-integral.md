# Transfer 398 — S51d: independent hidden lifts at every order, primitive integral defect bank

Source [S51d](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) observed hidden child H1 lift rank=#bad, local defects, rank-one restriction cokernel. The conditional bound ≤3 was proved earlier [transfer386](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8). Here we prove the actual lift independence, both for the archived harmonic lift and for a canonical primitive integral gauge.

Assume H1(T;Z)=0. Let B be its bad vertices and f_v the primitive positive child H1 character, for v∈B. Two models:
(1) harmonic representative over Q in the antisymmetric complete-edge Euclidean space (orthogonal to all gradients on T−v), extended by zero on edges touching v;
(2) normalize the child cochain to zero on every edge incident to a single common anchor r outside B, extend by zero on v's star. Such a representative is integral, unique, and its value on edge i→j is the signed child triangle read of (r,i,j), hence 0 or the fixed orientation sign ±1. Both models have defects only on TTs containing v, because all other TT sums vanish in the child.

## Independence in either model
With one lift this is immediate. Two dependent nonzero lifts would be proportional and both zero on both missing-vertex stars. They annihilate any TT avoiding one of those vertices; a TT containing both has every edge incident to at least one of them, so is also annihilated. Thus they are global cocycles, hence gradients since H1(T)=0. Harmonic global gradients vanish; root-gauge global gradients vanish too. Contradiction.

With three, write B=a→b→c,a→c. If every double-bad card is strong, the child characters are restrictions of the glued ζ of [transfer397](https://github.com/eliottcassidy2000/each-problem/commit/50a6599dd415d9abb2ca01f4286ed400d54117eb), with ζ(a,b,c)=1. In the common anchor gauge, one of the three bad-edge values of ζ must be nonzero. On this edge only the lift deleting the opposite bad vertex is nonzero. In any linear relation that coefficient vanishes, reducing to the two-lift contradiction.

For the harmonic model, take ζ in the full harmonic gauge. Write f_v(i,j)=ζ(i,j)+(ζ(i,v)−ζ(j,v))/(n−1) for i,j≠v, zero otherwise. This formula removes the restricted divergence on the complete graph of n−1 child vertices. Then
 f_a(b,c)+f_b(c,a)+f_c(a,b)=(n−3)/(n−1)·ζ(a,b,c)=(n−3)/(n−1)≠0.
At least one opposite bad-edge coordinate is nonzero; again that edge is absent from the other two lifts, and their coefficients reduce to the preceding argument.

If some overlapping card is nonstrong, the three-bank proof gives outer apices u,v and a unique middle w, with v→w→u, v→u and nonempty initial A, final C. In T−v the primitive cochain may be chosen zero on the old bank edges, f(u,x)=0 on A and −1 on w,C. In root gauge at r∈A, its opposite edge u,w reads −1, hence isolates the lift deleting v. For r∈C use the converse symmetric choice in T−u, whose v,w edge reads +1. In harmonic gauge the normalized cochain of T−v above has divergence −(|C|+1) at u and +1 at w; subtracting the gradient of divergence/(n−1) gives f_v(u,w)=−|A|/(n−1)≠0. Thus the same elimination works. This exhausts all cases.

## Integral saturation and local defect rank
The common-anchor lift bank consists of entries 0 or ±1, and on any fixed edge all nonzero entries have the same sign (the cyclic triangle with the anchor determines sign). Any two distinct independent columns therefore have unequal supports, giving a row where only one is nonzero, a unit pivot; the remaining column has a nonzero entry elsewhere. For three columns, the opposite bad-edge isolation above gives a unit pivot, followed by the two-column unit minor. Thus the normalized lift bank has an integral minor ±1 of size |B|, and spans a primitive sublattice.

The TT-deviation map from anchor-normalized cochains to the bank of all TT evaluations is injective because H1(T)=0 and admits an integral left inverse since the TT boundaries span the entire integral cycle lattice. It transports this primitive rank-|B| lift bank to a primitive local-obstruction sublattice. In the harmonic model its defect vectors are likewise independent, though one must clear the harmonic denominators before discussing integral saturation. This proves the actual dimension result, not just a count of labeled direct-sum copies.

Restriction Z1-cochains(T)→Z1-cochains(T−v) has image exactly child gradients, because all parent cocycles are gradients and any child potential extends to the parent. Thus the restriction cokernel is exactly H^1(T−v;Z), equal Z for a bad vertex and zero otherwise. This is torsion-free, not merely a numerical rank result.

Three roots: S51d hidden lift spaces, [S51c primitive ζ after flip](https://github.com/eliottcassidy2000/each-problem/commit/50a6599dd415d9abb2ca01f4286ed400d54117eb), [S51b full-rank bad-edge projection](https://github.com/eliottcassidy2000/each-problem/commit/63bb2a5c4f04a29a003cc1c1eb37a617ac090837). Compare the peer's factorial Smith ladder: here the common-anchor obstruction sublattice is actually unimodular, whereas harmonic gauge may introduce denominator loss. The relative H2 filling problem remains open.
