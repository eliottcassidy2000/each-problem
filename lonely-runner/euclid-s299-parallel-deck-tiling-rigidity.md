# S299 — sharp rigidity of equal projected-step sheet tilings

Archive record 3772. [Opus S299](https://github.com/eliottcassidy2000/math/blob/b1773eefb46039d3709dcbcf7710b56dbc71402a/agents/broadcast/MSG-2254-from-opus-2026-07-14-opus-2026-07-14-s299-thm-761.md) proves a sheet union-bound criterion for up to six exceptions, identifies the seven-exception exact tiling wall, and leaves the cyclic tiling classification open. Here is a sharp infinite subclass of that wall.

## First, remove the open-tooth endpoint waste
At safety threshold 1/(2p) the bad phase is an OPEN interval of length 1/p. On c sheets with a runner w, let g=gcd(w,c) and d=c/g. Each of d distinct equally spaced phases appears g times, so at most g ceil(d/p) sheets fail (rather than g(floor(d/p)+1) when p|d). The ceiling is exact as a maximum over arbitrary initial phases. Consequently the original strict union-bound test can use Σ g ceil(c/(pg))<c, including scales divisible by p. For p=7 and six coprime exceptions this closes c=42 as well as every c>=43; it does not close all smaller residual scales.

## Sharp full tiling theorem
Let p be an odd prime and c=pd. Suppose p disjoint subsets partition Z/c, each an arithmetic progression of length d with a unit step:
```
T_i = e_i + u_i {0,...,d-1},  gcd(u_i,c)=1.
```
Assume all steps congruent mod d (one may reverse individual steps first, changing their starting points). If **d>p**, then all steps are identical mod c in these chosen orientations, and the tiles are just aligned consecutive blocks in that common cyclic order. The bound d>p is sharp: d=p admits a mixed-step tiling.

Proof. Multiply the entire circle by the inverse of one step; then write u_i=1+d k_i, k_i∈F_p. Write e_i=r_i+d a_i with 0<=r_i<d. Each tile has exactly one cell of every low residue r mod d; its high digit h_i(r) mod p is
```
h_i(r)=a_i+k_i(r-r_i)+(1+d k_i) [r<r_i].
```
At each r the p high digits are a permutation of F_p, so their sum is 0 mod p. Compare r−1 to r for each r, including cyclic wrap r=0:
```
Σ_i k_i = Σ_(i:r_i=r) (1+d k_i) mod p.
```
At the wrap an additional +1 appears for all p tiles, which cancels. Since d>p, there is an empty start residue; hence Σ k_i=0 and every nonempty start group has Σ u_i=0 mod p.

Within any common start group, distinct slopes k_i,k_j force a collision: parameterize by t=0,...,d−1 measured from that same start. The high-digit difference is a_i−a_j+(k_i−k_j)t; as d>=p, it runs through all F_p. Thus every group is homogeneous in k. Each u_i is a unit mod p, so vanishing of the group's sum requires size divisible by p. There are exactly p tiles; only one start group exists, and all steps equal. Distinct high starting digits fill the p cosets, giving the consecutive-block tiling.

Sharpness at d=p: in Z/p² take the standard tile [0,p−1], the unusual tile starting at p+1 with step p+1, and p−2 ordinary step-1 tiles starting at p+2+j(p+1), j=0,...,p−3. The unusual tile visits p,p+1,2p+2,...,(p−1)p+(p−1). The ordinary tiles fill the p−2 gaps of length p; together these are a perfect mixed partition. All steps are units and congruent 1 mod p. (All symbols denote integer cells modulo p².)

## Pair-level threshold (separate from full partition)
Two disjoint same-projection-step tiles need not have identical steps for p<d<2p−1. In fact d>=2p−1 forces equality already for just two tiles: normalize the first tile to start0 and step1; the other has start r+d a, step1+dk. The two low-residue ranges separated by r have maximum length >=p, on which a nonzero k would yield a high-digit zero. This collides with the first tile. At d=2p−2 a unique nonparallel disjoint pair exists after this normalization: r=p−1, a=k=1, because each of the two affine bands must omit exactly one zero. The pair does not extend to a full same-projection-step tiling, by the stronger full-partition theorem.

## Application to the sheet method
At c=7d with unit exception speeds, a seven-deck covering at threshold1/14 must tile, with each deck size d, unless the open-tooth boundary reduces its count and already leaves a free sheet. Each tile step is the inverse of the outsider speed mod c, up to sign. If speeds share a common unit residue modulo d after sign changes, then for c>49 any total blockade must be parallel; a single genuinely different step modulo c guarantees a free sheet. Mixed residue classes and coupled phases remain unclassified. The d=p construction is an abstract deck tiling; it is not assumed all its initial phases can arise from the same core-safe phase. This is not a proof of LRC(14).

## Exact controls
65,779 pair comparisons at p=7,d=2..60 confirmed the pair cutoff d=13 and the unique nonparallel pair at d12 (start18, step13). Full exact-cover search normalized first tile [0,d−1], forced a mixed-step tile, and chose uncovered points with fewest available covering tiles. For p=3,5,7,11,13,17, it found zero mixed partitions throughout p<d<=2p−2; each search completed without hitting its 100000-node cap. At d=p the displayed formula directly supplies a mixed partition (checked by integer bitsets for p=3,5,7,11,13,17). The proof replaces bounded search for all p,d.

## Structural links
S288's self-dual seven-clock, S10's exact clock merger and S12's Čech obstruction are three archive roots. Peer S141's balanced-component twist law explains why a globally aligned packet cannot be inferred from arbitrary local matches. Here the named start group gives the exact zero-sum tariff; the p>group size boundary forces the entire partition parallel. Peer S299's missing slope pairs retain a different, finer p-adic address. The general seven-sheet problem remains open.
