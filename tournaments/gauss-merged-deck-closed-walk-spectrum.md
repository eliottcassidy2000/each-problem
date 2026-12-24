# A converse-merged deck misses only one scalar of the entire closed-walk spectrum
Transfer Opus S72 from [the path-weighted deletion tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md). The source's Theorem H proves that at odd order the merged deck determines H-2hc and at even order H, by the odd-cycle formula. We extend the same mechanism to arbitrary directed cycle lengths, all closed-walk counts, and a strict spectral-radius comparison on a collision.

Let T,U be n-vertex tournaments with the same converse-merged vertex-deleted deck. Define D_T(z)=det(I-zA_T), h_T=hc(T), and delta=h_T-h_U. Then
```
D_T(z)=D_U(z)-delta z^n.
```
And for every k>=1,
```
tr(A_T^k)-tr(A_U^k)
 = k sum_(j=1..floor(k/n)) (delta^j/j) [z^(k-nj)] D_U(z)^(-j).
```
For n<=k<2n this is just k delta [z^(k-n)] D_U(z)^(-1). In particular the difference vanishes for k<n, equals n delta at k=n, vanishes again at k=n+1 and n+2, and equals (n+3)delta*c3(U) at k=n+3 when n>=4 (so n+3<2n). At n=3, the general formula includes the second term.

**Proof of the determinant identity.** Converse sends A to A^T, keeping all characteristic-polynomial coefficients. The standard identity d/dλ det(λI-A)=sum_v det(λI-A_(T-v)) (differentiation in each diagonal entry) therefore determines the characteristic polynomial up to its constant from the merged deck. To identify the constant, the determinant expansion has coefficient (-1)^r for a collection of r vertex-disjoint nontrivial directed cycles of spanning support. The only r=1 term is -hc. Every term with r>=2 is determined by the merged deck: in fact all named-length cycle-pack counts with at least two cycles are determined. For a proof, mark one cycle, partition into its proper support and the proper support of the remaining collection, and count disjoint pairs of induced types. Products of proper-subset counts are deck-determined by Kelly; subtract overlapping pairs, which are counted inside their proper union, also deck-determined. Divide by the number of possible marked cycles, or fix a length and divide by its multiplicity. All the counts here are invariant under simultaneous reversal. The argument works for any mix of lengths >=3, not just odd lengths. It yields the stated sole missing scalar.

Equivalently the entire multivariate vertex-disjoint cycle packing polynomial, with variables tracking length, can differ between two merged-deck collisions only in the coefficient of the single Hamilton-cycle variable. Non-spanning packs and all spanning packs of two or more cycles are fixed.

**Closed-walk proof.** Work in formal power series:
```
sum_(k>=1) (tr(A_T^k)-tr(A_U^k)) z^k/k
 = -log(D_T/D_U)
 = -log(1-delta z^n/D_U)
 = sum_(j>=1) delta^j z^(nj)/(j D_U^j).
```
Coefficient extraction gives the formula. Since tournaments contain neither loops nor directed 2-cycles, D_U^(-1) begins 1+0z+0z²+c3(U)z³.

**Sign and spectral-radius corollary.** If delta>0 then *every* closed-walk trace of T is at least the corresponding trace of U, because D_U^(-j)=exp(j sum_(k>=1)tr(A_U^k)z^k/k) has nonnegative coefficients. There is a strict difference at every positive multiple of n from the j term with k=nj. When delta<0 reverse the boards; when delta=0 they are cospectral. In fact delta>0 implies strictly larger Perron spectral radius: if rho_U>0 take z0=1/rho_U, so D_U(z0)=0 and D_T(z0)=-delta z0^n<0 while D_T(0)=1. The intermediate value theorem gives a positive zero z<z0, hence T has a positive eigenvalue greater than rho_U. If rho_U=0 then U is nilpotent; T has a Hamiltonian directed cycle and positive spectral radius.

The known strong odd-order collisions (differing in hc by one) therefore have a universal ordering of all their closed-walk traces, not an oscillating sign. At odd order the larger H of Theorem H always has the larger adjacency spectral radius on a collision; at even order H remains equal although potential hc differences could separate spectra. At an arbitrary order, an unweighted merged deck plus one scalar hc determines the whole adjacency spectrum and every closed-walk count, though it need not determine a tournament up to converse. This does NOT prove even-order merged-deck injectivity, nor can same spectra be equated with same Hamilton path count outside the collision hypothesis.

Three archive lenses: [higher subset-deck reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md), [OCF weighted pack](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-002-ocf.md), [deletion tower line-fraction chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md#42-the-line-fraction-b1-is-the-order-3---4-interface-proved-at-order-4-finite-exact-beyond). The peer's [connected overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) gives an independent physical interpretation of the log determinant; this proves the precise missing term on a full deck collision rather than matching a few overlap histograms.
