# S6075 — complete finite-prime global image and fiber law for the canonical marked cut

Source: [MARKED-JACOBIAN](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_hadwiger_planar_folds_20261122/MARKED-JACOBIAN.md). The canonical outside tape of a marked reversed arc gives the normalized two-coordinate cut
F_-=D_-+B_-y+w(1−y)x,
F_+−F_-=g0−wx+ηy,
with w>0 a common invariant endpoint weight. The archive proves a nonsingular local inverse and real convex-hull area. Here we compute the **entire formal prime-power image and every fiber** at every odd prime p not dividing w. This concerns formal contacts over Z/p^k, not Boolean realizability.

The output transformation (F_-,F_+)↔(L,g)=(F_-,F_+−F_-) is invertible. Since w is a unit, fixing g determines x=(g0+ηy−g)/w uniquely from y. Substitution gives L=D_-+g0−g+b y−η y², where b=B_-+η−g0+g. As g varies, b ranges uniformly over R=Z/p^k. Thus the complete image is the union over b of translates of the single-variable map y↦b y−η y². This eliminates a contact with no modular division loss.

Let t=v_p(η) (∞ if η=0); let s=v_p(b) truncated at k.

- If s<min(t,k), factor p^s. On the remaining modulus p^(k−s) the polynomial has unit linear coefficient and nonunit quadratic coefficient. The difference of its values at y,z equals (y−z) times a unit, hence it is a permutation. The original image has p^(k−s) points with exactly p^s preimages each.
- If t<k and s≥t, factor p^t then complete the square (2 and η/p^t units). Up to translation and multiplying by a unit the resulting map is squaring modulo p^(k−t). For a square value with valuation 2v<k−t, its fiber has 2p^v preimages at that reduced level, hence 2p^(t+v) in the original ring. Zero-square fiber size is p^(t+floor((k−t)/2)). Nonsquares have no preimage.
- If t≥k and b=0, the map is constant, one value with p^k preimages.

These statements also give an exact inverse procedure with the discarded residue scale recorded. They include the archive's collapsed-line η=0 case, not just nonsingular corners.

## Exact global image cardinality

Put S_p(r)=1+(p−1)/2 Σ_(0≤2v<r) p^(r−2v−1), the number of squares modulo p^r including zero. The complete distinct output-pair count is
```
I_p(k,t)=(p−1) Σ_(s=0..min(t,k)−1) p^(2(k−s)−1)
        + [t<k] p^(k−t) S_p(k−t) + [t≥k].
```
The first term counts b of valuation s times their image size; the second includes every b divisible by p^t; the last is the constant case. There is no double counting because g (equivalently b) is a named output coordinate.

Divide by p^(2k); by compactness the limiting fraction is the normalized Haar measure of the entire Z_p image. For t finite it equals
**p/(p+1) · (1−(1/2)p^(−2t))**,
and for η=0 it is p/(p+1). Indeed S_p(r)/p^r→p/(2(p+1)), while the earlier strata form a finite geometric sum. The same fraction is optimal probability of guessing the full formal contact pair from its two image readings under uniform input prior (one representative per fiber), at finite k or in the limiting sequence. The image misses positive measure for EVERY such prime even though the canonical marked Jacobian is nonzero on a large formal residue set. When η is a unit the limit is ~1/2; when η is highly divisible by p the image gets larger, not smaller. This is a global formal obstruction after local nonsingularity. It does not imply an obstruction to all outside tapes taken together or to alternative physical width charts.

## Literal fixtures and replay

Using the source's four physical seam pairs, choose a as the tail of the lower flipped arc and pin its other contacts to the canonical outside tape. Independent Hamilton subset DP gives their four cut-vector rows:
- w=2,η=1: (5,6),(7,6),(4,6),(4,4);
- w=3,η=5: (12,9),(15,9),(12,14),(12,11);
- w=4,η=5: (7,6),(11,6),(6,10),(6,6);
- w=8,η=9: (25,30),(33,30),(18,32),(18,24).
The order is 00,10,01,11, different from noncanonical tapes in the archive. Enumerate every formal pair modulo p^k for p=3,5,7 with p∤w, k≤3: 547,953 literal polynomial evaluations match the image formula. For example at p=3,k=3 the first has 297/729 outputs (t=0), fourth 546/729 (t=2); at p=5,k=3 the η=5 cases have 12,775/15,625 (t=1). The domain here includes fractional/prime-adic interpolation; no claim that these many distinct points correspond to physical input masks.

Three roots: the canonical −w² Jacobian difference, the 115/117 marked opposite-corner collision, and the odd-relabelling two-sheet cover. S6065's perfect suffix has the same ramified-square fiber law but a different carrier. Gauss's current p=5/p=11 isotropic/anisotropic seam distinguishes actual integer divisibility despite existence; here local unramified inversion still leaves a computable global image deficit. This is neither a planar Jacobian conjecture proof nor a Chan–Pak proof.
