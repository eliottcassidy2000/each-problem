# Prime-fibre half-grid compiler beyond the narrow window (S552o)

Transfer 1852, [Oracle S552o](https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c). The archive's “7 impossibility” argues that windows near j/7 are too narrow for the divisible bank. An exact fibre construction permits wider shifts, eliminates a new branch, and gives a finite half-grid certificate for many other banks.

Let p≥3 prime, n=2p, V a set of 2p−1 distinct positive integer speeds. Partition D={v∈V:p|v}, with r=|D|, and G=V\D. Write D=pW. The actual fibre t=(a+τ)/p, a=0,...,p−1, works as follows. For v=pw the phase is wτ independently of a. For v∈G the grid in a is bijective modulo p, and the open forbidden arc has length exactly1/p. Therefore each good speed forbids at most one a; it forbids none exactly when vτ is half-integral mod1 (the forbidden endpoints are allowed under the closed threshold). Otherwise the forbidden mark is a≡−round(vτ) v^(-1) mod p. This is an exact named fibre test, not a statistical independence claim.

## A complete branch

If r=p, the divisible bank W has p speeds, each unsafe τ set of measure 1/p. These p open danger sets have common positive overlap near τ=0 (since finitely many speeds), so their union has strictly smaller measure than the sum,1. Thus a positive-measure set of τ clears all W. With only p−1 good speeds, at least one of the p labels remains unmarked at each of these τ, giving actual safe t. Indeed the fibre conditions are strict on an open set of τ after avoiding finitely many endpoints, so some open interval of safe t exists. This proves the entire r=p branch, including n=14 with exactly seven multiples of seven. More generally r≥p is solved whenever the divisible sub-bank W can independently be certified to clear at threshold1/(2p); this does not assert that every larger r sub-bank clears unconditionally. For r=0 the original unshifted prime grid suffices.

## Half-grid clearing certificate when 1≤r≤p−1

Select a subset of p−r good speeds all having the same 2-adic valuation (when such a subset exists). Let h be their gcd. Because each v/h is odd, every τ=(2j+1)/(2h), j=0,...,h−1 makes those selected speakers' vτ half-integral, removing all their forbidden marks. At most p−1 good marks remain. We only need one such τ where W all clear.

For each w∈W let g=gcd(w,h), M=h/g, W0=w/g. In this half-grid the phases are W0(j+1/2)/M; each residue appears g times. If W0 is even the grid is an integer-offset 1/M grid; if W0 is odd it is its half-step translated grid. Thus the exact number of strict bad half-grid positions at threshold1/(2p) is
g[2ceil(M/(2p))−1] if W0 even,
2g ceil(M/(2p)−1/2) if W0 odd.
These are nonnegative and count strict endpoints correctly. If the sum over w of these integers is <h then one half-grid point avoids every divisible blocker by the union bound; at that τ some a clears the rest of V. This yields an entirely explicit bounded construction.

Since p∤h and hence p∤M, the individual bad count is at most g ceil(M/p)≤h/p+(1−1/p)g. In particular at r=p−1 one may choose a single good speed h and the simpler sufficient criterion h>(p−1)Σ_{w∈W}gcd(h,w) ensures a witness. This leaves uncovered the case where no suitable same-valuation subset exists or the counts are too large; the exact residue union can still be tested.

Example at p=7: V={1,2,3,4,5,6,43,7,14,21,28,35,42}. Select h=43; r=6, W={1,...,6}, h>6·6. The half-grid solver gives τ=7/86 and a=1, t=93/602; all 13 distances are ≥1/14 (direct integer residue test).

## Correct boundary for the narrow windows

At |s|≤1/(2p V_max), t=j/p+s, j nonzero modp, all good speeds clear by the triangle inequality. The divisible speeds have |vs|≤1/(2p); they can all clear iff every divisible speed equals V_max and |s| is exactly the outer radius. With distinct speeds and r>0, this happens precisely when r=1 and that one divisible speed is the global maximum. Then both closed window endpoints clear, though the *strict* windows have no safe time. With r≥2 or a smaller divisible speed, the narrow windows are genuinely empty. The wider half-grid above is a constructive alternative, not evidence that these narrow windows suffice.

The prime fibre preserves actual multiplicative residues; the half-grid mark removals use the doubled-polygon antipodal idea, the earlier translated-grid phase mark and the first-hit closed/open distinction. This gives new sufficient branches for the 7-way coupling without assuming the archive's six pairs and singleton occupancy, which only holds for special speed banks. It does not settle LRC@14 as a whole.
