# Boxeph S64: all-modulus survivor quasipolynomial
Archive transfer 214, index3925, 2026-12-24. Source [LEM-035](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-035-survivor-law-family-clusters.md). Its clean/rescued columns and M=11,12 near-top examples are two slices of an exact all-M result. The r=M−2 examples die at M≥13, but the second chamber does not disappear.

For every positive M, E={1,2,3,4,5,6,7M}, let S(M) be the number of genuine R₀ exits at x=k/(7M), 0≤k<7M, at which large runner 7M enters section 0. Let A(M) count those attributed to that runner by minimum-owner convention. Then

    S(M) = 6 floor(M/6) + floor(5M/6) − floor(4M/5),
    A(M) = S(M) − 7 [6|M].

Both are exact quasipolynomials with period 30 and slope 31/30. The near-top carry band contributes M/30+O(1), not merely finitely many exceptional moduli. For example M=30 has all six j in each column r=1,…,5 and one additional j=5,r=25. M=31 has the same 31 true exits without any attributions stolen. At M=60 there are two partial columns, r=49,50, along with the ten full columns.

## Farey proof

Write k=Mj+r, 0≤r<M. The six small runners have left sections fj+ceil(fr/M)−1 mod 7 for f=1,…,6, and the large runner is in section 6. At r=0 the small sections are fj−1; when j≠0 one is 0, and when j=0 all are 6, so this column is always dead. For positive r, each carry vector (ceil(fr/M)−1)_f is constant on the *right-closed* Farey intervals of order 6. The complete table is below: the list of surviving j is read by requiring the small sections to avoid 0 and, together with the large section 6, cover 1,…,6.

| interval (left,right] | carry | j |
|---|---|---|
|0,1/6|000000|1,2,3,4,5,6|
|1/6,1/5|000001|none|
|1/5,1/4|000011|none|
|1/4,1/3|000111|none|
|1/3,2/5|001112|none|
|2/5,1/2|001122|none|
|1/2,3/5|011223|none|
|3/5,2/3|011233|none|
|2/3,3/4|012234|none|
|3/4,4/5|012334|none|
|4/5,5/6|012344|5|
|5/6,1|012345|none|

The table is a finite certificate (84 tests of 6 explicit residues each). Count integers r in the two live right-closed intervals; this gives S. A live crossing has a smaller co-owner iff fr/M is integral for some f≤6. In the first interval that happens only at r/M=1/6, and in the second only at r/M=5/6. In both cases f=6 steals all associated exits. This proves A.

Generalization: fix q≥3, any fixed q−1 small positive runner speeds F, and large runner qM larger than all F. For the same R₀ condition (all q−1 nonzero sections occupied), partition (0,1] into cells cut by f's fractions h/f; on each use constant left carries. Let J_i be the allowed j in Z/q. Then S(M) is an explicit sum of |J_i|[floor(M b_i)−floor(M a_i)], omitting r=M (or equivalently use r=0 at j+1, since the carry at r=M equals f−1), and treating r=0 once. With that cyclic choice of r in {1,…,M}, no correction is needed; j spans q residues. It follows that S(M)−M∑|J_i|(b_i−a_i) is periodic with period dividing lcm(F). A(M) differs by a periodic (bounded) term from those endpoints with integer fr/M, not by an additional linear density. This works for composite q too; no multiplication-permutation assumption.

Replay: all k for M=1,…,1000 (3,503,500 exact integer crossings). Both intrinsic and attributed formulas match. No claim that these exit counts determine clearance or prove LRC14.

Archive dictionary: [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) suggests counting the actual chamber rather than assuming orbit symmetry; [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) suggests retaining the full rational partition; [endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) highlights the single boundary surcharge. This also parallels the peer's moving-seam #142 proof: select the actual mark and record whether it collides, not just the total number of allowed chambers.
