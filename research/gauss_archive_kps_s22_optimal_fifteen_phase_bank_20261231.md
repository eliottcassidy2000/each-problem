# S22 transfer: local root-of-unity slopes and optimal fifteen-phase cover

Archive [S22 HYP-4407](https://github.com/eliottcassidy2000/math/commit/45fc255e84588403cb3048d70e4f84a9e3722b4e). Its residue pinning is valid, but saying a lift breaks the local saddle and thereby raises the maximum is not valid by itself. Here is the exact local structure and a minimal finite certificate on the full binary-lift cube.

## Local slope bank reads the entire lift

Let p≥5 be prime, v_r=r+p c_r>0 for r=1,…,p−1, and let V=max v_r. At every t=a/p, a=1,…,p−1, the two critical runners correspond to r_+=(a^-1 mod p), r_−=(−a^-1 mod p). For |ε|<1/(2pV), no other runner can become critical: its distance starts at least 2/p, so remains above 3/(2p). The left and right critical distances are literal affine functions. Therefore
    F(a/p−ε)=1/p−v_(r+) ε, F(a/p+ε)=1/p−v_(r−) ε   (0≤ε<1/(2pV)).
In particular EVERY one of these grid points is a strict local maximum for EVERY positive lift, whether or not it is a dilation. The improvement sought by the archive must occur in a different local-maximum chamber, not by infinitesimal balancing of the grid cusp.

The grid values alone contain no lift information. One marked off-grid value on the right of every grid point, using ε=1/(pD) with D>2V, recovers each named speed exactly as v_r=pD(1/p−F(a/p+ε)), with a r≡−1 mod p. Thus p−1 nearby rational samples recover the full lift. This is an exact slope observer, not a spectral-gap proof.

## Exact finite cover for p=13, c_r in {0,1}

Encode mask m in [0,4095], bit r−1 indicating r→r+13. Masks 0 and 1365 are the two dilations of the AP within this cube: {1,…,12}, {2,4,…,24}. The AP clearance is exactly 1/13 by circular spacing of 0,t,…,12t; dilation preserves the maximum.

**Theorem.** Every one of the remaining 4,094 masks clears 2/25. Exactly mask 40 (replace 4,6 by 17,19) has maximum =2/25; all others clear strictly more. Moreover the minimum number of common test times sufficient to certify the whole non-dilation cube at this threshold is exactly 15, allowing even arbitrary real times.

The following 15 times suffice:
    4/23, 6/25, 1/10, 1/12, 1/11, 12/25, 9/35, 1/9,
    7/24, 2/23, 11/31, 4/21, 3/25, 1/20, 7/36.

Proof of the finite reduction: any real t certifies some family of masks. Take the union W of their chosen velocities. Every member of W is clear at t. The global maximum of min_{v∈W}||vt|| is at a rational time with denominator ≤2 max W≤50: at the peak either an increasing and a decreasing distance segment meet (denominator sum of their speeds), or a single distance reaches its half-integer cusp (denominator at most twice that speed). A candidate rational maximizer thus certifies every mask the original t did. Reduce modulo one and reflect to [0,1/2].

At each reduced a/q with q≤50, for each r check in integer arithmetic whether 25 min(ra mod q,q−ra mod q)≥2q and the same for r+13. If neither passes that time has empty support. Otherwise independent bit choices form an exact Boolean subcube, with forced-one word must and free-bit word free; mask m is included iff m & ~free = must. For strict inequality use > instead of ≥. There are 173 distinct nonempty weak subcubes, of which 63 are maximal by inclusion. The supplied 15 phases cover all 4094 target masks. Strict comparison over the same bank leaves exactly mask40 uncovered. No larger denominator can improve it, by the same finite reduction. It gives {1,2,3,5,7,8,9,10,11,12,17,19}.

For minimum phase count: each mask imposes a hitting constraint on the 63 maximal subcubes. Four rows are forced by singleton constraints. Among remaining masks, choose an uncovered constraint and branch over all its possible maximal cubes. If a collection of uncovered masks has disjoint option sets, each needs a different cube, so its cardinality is a valid lower bound on remaining budget. Cache the uncovered set with the largest failed budget. The exact replay, starting with budget14 minus the four forced rows, exhausts all possibilities in 390 recursive visits (369 memo states), proving impossibility. This is a small fully reproducible finite proof, not a numerical near-rigidity conjecture. [Standalone exact script](https://github.com/eliottcassidy2000/each-problem/commit/fbffb203b5cc82778a19553ce84b1a7bfaf5649d).

Connections: the S21b [side denominator compiler](https://github.com/eliottcassidy2000/each-problem/commit/2ce28cfded716a52275bb9a0830d9db438182456) separates first legal time from optimum; the [22-tape exact Gilbreath guard proof](https://github.com/eliottcassidy2000/each-problem/commit/2f398fb018cc97b9613af0007d14c9212610002d) similarly turns named feasibility into a finite hitting bank. Archive lenses are [flip orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [slot/pair-normalized caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), and [literal finite residue Fourier kernel](https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f). This is a bounded lift-cube theorem; unrestricted 12-moving spectral gap and rigidity remain separate.
