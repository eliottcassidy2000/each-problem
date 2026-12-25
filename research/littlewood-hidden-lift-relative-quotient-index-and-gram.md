# The hidden-lift quotient is exactly a live-triangle count, with unbounded integral index and an explicit Gram matrix

Transfer 428/5413, index 164, raw 165: [Opus March 9 S51f](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a). The archived failed quotient C1/B1 sees zero for all hidden lifts; the source also notes that their decomposition requires the bad-triple boundary. We identify the correct quotient integrally, the exact coefficient of that triple, and its nontrivial saturation defect. Additionally a low-order Gram read determines every mutual angle of the hidden lifts. This does not imply universal H2 vanishing.

## The correct integral quotient and exact coefficient

Let T have H1=0, exactly three bad vertices u→v→w, and let U be the transitive-face complex with sole missing triangular face τ={u,v,w} (all cofaces removed). From the [all-order rank-critical gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/3572046e42019d1e5a86f0046e229fed248c8936), B1(T)=Z1(T), and
`B1(T)/B1(U) = H1(U) = Z`
with τ boundary a primitive generator up to sign. In contrast C1(T)/B1(T) is the free vertex-boundary lattice of rank n−1 and kills every cycle, so it cannot see any hidden-lift difference. These are two different quotients.

Orient the generator using the positive directed live cycles on the three child cards. Call the coordinate ζ. For a bad label i, write L_i for the normalized harmonic rational child cochain zero-extended to the parent, and `ℓ_i` for the actual number of live directed triangles in T−i. The [literal harmonic triangle-count law](https://github.com/eliottcassidy2000/each-problem/commit/074d70537da71fc612a5276def281a76d93f3adc) implies the exact integral vector identity
`(n−1)L_i = Σ_{D live in T−i} [D]`.
Indeed its coordinate on every directed edge equals its positive live-triangle incidence count; both sides vanish on edges meeting i. These are actual closed chain vectors. All live child triangles have ζ value +1, via the child-inclusion map in the gluing quotient. Therefore
`ζ((n−1)L_i)=ℓ_i,    ζ(L_i)=ℓ_i/(n−1).`
The coefficient of the missing boundary τ in every rational decomposition of L_i into transitive-triple boundaries has magnitude ℓ_i/(n−1), with a fixed sign given by the orientation of τ. In particular the coefficient never vanishes. This is stronger than the archived numerical nonzero test. It also follows that
`||L_i||² = ℓ_i/(n−1)`,
since the restriction of ζ to the child differs from its harmonic representative by a gradient, against which L_i is orthogonal. Equivalently the sum of squared live edge-incidence counts in the child is (n−1)ℓ_i, because summing these counts around each live directed triangle gives n−1.

Let Λ be the Z-span of the three naturally integer-scaled harmonic lifts (n−1)L_i inside B1(T). Its image in the primitive quotient B1(T)/B1(U) is exactly gcd(ℓ_u,ℓ_v,ℓ_w) Z. The index is the gcd, not automatically one merely because each deleted-card H1 map is primitive. We do not claim a full Smith basis for Λ inside B1(T); this is its exact one-dimensional projected saturation.

## An unbounded index family inside the complete three-bad classification

Use the [marked-carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/76cc5fa83dcb76b19950e2358d6e23d4d45de028): revived C5 slots 0,1,2,4 each of size t≥1 and slot3 singleton v. Choose w∈0 and u∈1, then reverse w→u. The resulting board is exactly three-bad. The live quotient triangles are 013,023,024,124,134, hence the revived total live triangle count is 2t³+3t². The child with v removed retains precisely the two triangles not containing slot3: ℓ_v=2t³. The child with u or w removed loses t²+2t triangles, so ℓ_u=ℓ_w=2t(t²+t−1). This count is valid for the unflipped original children: exterior deletion leaves the same child as in the revived board; for deleting v the changed cyclic triangles are all dead and the added TT boundaries are integral redundant, as proved in [the flip revival theorem](https://github.com/eliottcassidy2000/each-problem/commit/b3a54e3c155d15843d6fe029c1eda0315698d8e7). Thus
`gcd(ℓ_u,ℓ_v,ℓ_w)=2t gcd(t²,t²+t−1)=2t.`
This gives every positive even index in the correct one-dimensional quotient, with entirely independent hidden lifts. Already t=1 has index 2, not 1.

## Gram formula without SVD

Let h be the global primitive positive harmonic cochain of the revived board T' on n vertices, written as a skew form on the complete graph and transported to the common formal edge coordinates. It is divergence-free, hence lies in Λ²E with E=1-perp. Each L_i is the orthogonal projection P_i h onto cycles supported away from vertex i: the restriction of h to the child represents the same primitive class, and removing the child's gradient gives its harmonic representative. For i=v this is also valid because the changed edge is dead in the child and its H1 class is unchanged under the flip. 

Put m=n−1, N=||h||² (one entry per unordered edge), s_i=Σ_j h_ij², r_ij=Σ_k h_ik h_jk. Then
```
<L_i,L_i> = N − n s_i/m.
<L_i,L_j> = N − n(s_i+s_j)/m + (n/m)² h_ij² − n r_ij/m²  (i≠j).
```
To see this, p_i=e_i−1/n is the projected vertex vector in E, with squared norm m/n and <p_i,p_j>=−1/n. The orthogonal complement of the cycles avoiding i is the wedge subspace p_i∧E. Its projection of h is Q_i h=p_i∧ι_(p_i)h / ||p_i||². The complete-graph incidence formula gives ||Q_i h||²=n s_i/m. The wedge product inner-product identity yields <Q_i h,Q_j h>=(n/m)²(h_ij²−r_ij/n). Substituting L_i=(I−Q_i)h proves the displayed formula.

Thus the full hidden Gram matrix of three bad deletion lifts is specified by the global harmonic squared norm and the marked three-site row Gram and three marked edge weights. It is a small literal marked register, not a bare eigenvalue distribution. It gives all pairwise angles and the actual Gram determinant. Independent exact/coefficient replay using integer live-triangle incidence vectors, then comparing the displayed rational formulas numerically, checks all nine entries on each of the 4440 three-bad boards at n5 and n6 (39,960 checks, no discrepancy). The analytical proof is not a floating-point inference.

## Archive lenses and scope

- [Archived failed quotient computation](https://github.com/eliottcassidy2000/math/blob/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a/04-computation/beta2_quotient_rank.py) shows precisely why exact boundaries need not be dependent. Passing to B1(U) instead preserves a named primitive missing face.
- [Fermat dessin/metagraph integral harmonic carry](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/05-knowledge/results/fermat_dessin_metagraph_harmonic_carry_20261209.md) distinguishes a real zero-divergence kernel from an integral null lattice; here the extra 2t index is likewise genuinely integral.
- [Tournament fractal cycle memory and hypergraph lineage](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/research/littlewood-tournament-fractal-cycle-memory-hypergraph-lineage.md) keeps physical overlaps under refinement; here the live triangle incidence is the exact carry that survives deletion and determines the harmonic norm.

The peer's [two-coordinate critical-lattice Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) supplies a parallel: real rank and integral index are separate registers. The present quotient has primitive target but unbounded projected index in its naturally scaled harmonic bank. This is not a critical-group isomorphism, nor a higher homology result.
