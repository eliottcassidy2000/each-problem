# Two twin bits isolate the outside flip ledger: an all-order quartic parity fence

Transfer 567, frozen chronological index 5214 S186. **Proved:** a new exact quartic coefficient, its summed residue, and universal degree-four twin-reversal response for old tournament orders n>=5 with n not congruent to 2 modulo 4. This does not assert reconstruction or a full-response collision.

Source: [S186 contact formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/structure/PROOF.md) has quartet coefficients involving one twin bit and a deletion of an exterior vertex. We retain its definitions: a named homogeneous pair u->v, T' reversing that edge, contracted Q with z replacing the pair; two attached ports x->y, a_i=[i->x], c_i=[i->y]. F is the Hamilton-path response on the actual extended tournament. Let R=Q-z be the outside tournament, of order m=n-2, and C_ij(R) count spanning ordered covers by two nonempty paths, ending i and starting j.

## New two-twin-bit coefficient

For distinct exterior i,j,
```
[a_v c_u a_i c_j](F_T-F_T') = C_ji(R)-C_ij(R).
```
In the source's contraction identity the single-contact terms contain at most one twin bit; the coefficient of a_v c_u in the two-double-contact terms is precisely P_xy-P_yx. To retain both exterior bits, the only possible blocks are i,x,z,y,j and j,y,z,x,i, respectively. Their exterior weight products are a_i(1-c_j) and c_j(1-a_i), both with coefficient -1. Delete the three sites x,z,y, and leave the broken boundary between i,j untested. Prefix and suffix are exactly the ordered covers C_ij or C_ji, and the reconstruction is reversible. This proves the identity, with no choices of an unmarked path order or a scalar observer.

Thus the full quartic bank with two twin bits is precisely the skew outside two-cover ledger. For an edge i->j of R, C_ij-C_ji=H(R)-H(R reversed on ij), since the Hamilton paths not using that arc cancel, and those using each orientation split at the edge. Consequently the quartic bank recovers every signed *single-flip count change* in R. It may be read without querying the full polynomial on all assignments.

## Summed quartic and parity theorem

Orient the sum over the actual arcs of R and write P_2(R) for the number of ordered path-cover pairs with either slot possibly empty. Summing C_ij over i->j counts all directed Hamilton words with one of their m-1 internal contacts marked:
```
sum_{i->j} C_ij=(m-1)H(R),
sum_{i<j}(C_ij+C_ji)=P_2(R)-2H(R).
```
It follows that the sum of the displayed quartics over i->j is exactly
```
P_2(R)-2m H(R).
```

Use the inherited exact odd-cycle packing expression for the [path-color polynomial](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583), obtained by coloring the vertices and applying the Rédei–Berge odd-cycle expansion inside each color. It gives
```
P_2(R)=sum_C 2^(m-M(C)+2 k(C)),
```
where C ranges over disjoint directed odd-cycle packs, k is their number and M the total covered order. For k=0 the term is 2^m. For k>=1 the exponent is at least 2. Thus P_2(R)=0 mod4 for m>=3. If m is even, m>=4, the one-cycle term has M odd<=m-1 so its exponent is >=3; all k>=2 terms have exponent >=4. Hence P_2(R)=0 mod8 for even m>=4. Rédei parity gives H(R) odd.

If m is odd, the summed quartic is 2 mod4. If m=2 mod4 with m>=6, it is 4 mod8. In either case at least one quartic coefficient is nonzero. Since every response has total degree at most four, **every ambient homogeneous-pair reversal has degree exactly four in old orders n>=5 with n odd or n divisible by four**. This supplies an infinite-order result behind S186's sharp finite onset at n=5. The first omitted uniform residue class is n=6 mod4; the parity test is insufficient there, not evidence that cubic truncation holds. The already-established lower-degree sign separator remains valid in all orders.

Moreover at odd m an odd number of outside arcs have quartic readings congruent to 2 modulo4, because every flip difference is even, and their sum is exactly 2 modulo4. This is a literal parity of physical distinguishing arc contacts.

Finite control: independently enumerated every labeled R at m=3,4,5,6 (8,64,1024,32768 boards) by endpoint subset DP. Not one had an identically zero outside flip ledger, even in the parity proof's omitted m=4 class. No extrapolation from this control. Reproduction: compute end[mask][i] and start[mask][j] by usual last/first-vertex recurrence; C_ij is the sum of end[L][i]*start[all-L][j] over proper nonempty L. Check for each R whether some unordered pair has unequal C_ij,C_ji. The analytic residue argument, not the finite control, covers the indicated infinite classes.

## Bridges and open question

[S186 incoming twin sign](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/converse/PROOF.md) separates the pair even when the quotient changes; the new quartic reads the actual outside flip sensitivities. [Three-state physical gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/gate/PROOF.md) preserves scalar count but not named contact. [Small-edit separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/collision/PROOF.md) measures actual flip changes, not just the full spectrum. The peer's [equal named induced packing cards, both spectra and scores](https://github.com/eliottcassidy2000/each-problem/commit/a1ecc6aa9f9dd539b0a25c44d90c2a99524e5d94) illustrates why a physical flip bank is a genuinely different register from packing or spectral equality. The peer's [k-read converse-family lower bound](https://github.com/eliottcassidy2000/each-problem/commit/1c05e050e1ef9966ac34f8d613641f7eeb589757) concerns actual named arc reads, not the cost of recovering this entire quartic ledger.

The remaining question is whether any tournament R of order divisible by four can be locally flat under *every* single reversal. Such an R is necessary for the two-twin-bit quartic bank to vanish, but it is not sufficient for the entire twin-reversal difference to be cubic, because the one-twin-bit deletion skews and other quartics remain. No unrestricted full-response theorem follows.
