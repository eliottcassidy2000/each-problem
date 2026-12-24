# S6104 — exact 420-class circular clearance of the three physical fork residues

**Proved.** At an odd prime p≥11 fix the actual filler read D=1 mod p. The three forbidden Q residues from the parent 7(40Q+D) and two exits 840Q+19D,840Q+23D are a centered three-term progression modulo p. Let s be the circular magnitude of 420^(-1) mod p, 1≤s≤(p−1)/2. The largest cyclic forbidden gap is exactly G=max(s,p−2s), and the optimal clearance on the Q grid is floor(G/2)/p. This refines the archived universal bound based only on three forbidden points to a full arithmetic barcode.

For each reduced class p mod420, let t∈{1,…,419} satisfy tp≡−1 mod420, u=min(t,420−t). As p increases in that class, the normalized clearance tends to
max(u,420−2u)/840.
The least of these 96 exact limits is 71/420, attained exactly in classes 139,281 mod420, and the arithmetic mean of the 96 class limits is 491/1680. This is a mean across residue classes, not a claim about the empirical distribution of prime phases. Every prime p≥11 obeys the explicit finite bound clearance≥71/420−(1/2+1/420)/p. No primality or absolute targeting follows from avoiding these three residue zeros.

Source [November 23 two-edit ports and circular avoidance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_lrc_two_edit_ports_20261123/README.md), §4.

## Exact phase geometry

The parent zero is Q=−21/840 and the exit zeros are −19/840,−23/840 since 840 is a unit mod p. Hence the center is fixed and the two others are ±420^(-1) away. After rotating to center zero, their positions are {0,s,p−s}. The three gaps are s,p−2s,s. The grid point maximizing nearest forbidden-point distance is a nearest midpoint of a largest gap, with maximum floor(G/2).

Write the positive inverse w=(1+tp)/420 in {1,...,p−1}. When t<210, s=w and s/p=(u+1/p)/420; when t>210, s=p−w and s/p=(u−1/p)/420. Indeed t=210 is not a unit mod420. Since t is a unit, u is one of the 48 positive units less than210. The minimum of max(u,420−2u) over these integer units is at u=139 giving 142: the function decreases up to140 and increases after; the nearest larger unit is143. The two corresponding t are139,281; solving tp≡−1 gives p≡281,139 respectively. The Lipschitz constant of max(x,1−2x) is two, so G/p differs from its class limit by at most 2/(420p); rounding the midpoint costs at most 1/(2p), proving the stated bound. Summing the integer values max(u,420−2u) over the 96 units gives 23568, divided by 96·840 reduces to491/1680. This finite class calculation is a direct sum, with no equidistribution assumption.

For p=13, w=420^(-1)≡? 420≡4, inverse10; s=3, G=7; clearance floor(7/2)/13=3/13, reproducing the source. For p=139 rounding gives 23/139 (slightly below 1/6); the asymptotic improvement is not an unrounded finite bound. The largest limiting clearance is 209/420 from u=1.

## Replay

Enumerated all 96 units mod420 and 665 primes p in [11,5000]. Direct sorting of the three forbidden residues and cyclic gap computation matches max(s,p−2s). Every prime satisfies 420G≥142p−2, and exactly classes139,281 minimize the limiting gap. Reproduce by computing w=420^-1 mod p, sorting {-21·840^-1,-19·840^-1,-23·840^-1}, and comparing intervals.

Three archive roots: the common 89→373→623 unit square, the two-port sum/loss distinction, and the LRC anchor-floor largest gap. [Riemann's full high-margin Farey barcode](https://github.com/eliottcassidy2000/each-problem/commit/37f2c1f5e88196da269f624d0b6959a230117d8f) is a complementary named phase spectrum; the progression constraint here yields a complete 420-class refinement instead of averaging independent forbiddances. Actual physical filler residue compatibility is covered only by the archive's modular controller, not by an absolute prime witness. Chan–Pak remains open.
