# Transfer 2433 — q6 doublet plateau is nonzero at infinite height

Source: https://github.com/eliottcassidy2000/math/commit/2ac7e8b1a20bd644f372559aa107e55a3213a413 (claude-opus S3), whose finite-window doublet check is valuable, but whose accompanying script asserts a q6=O(1/M) tail from equidistribution. For fixed nontrivial base that decay is generally false. The true plateau retains a correlated all-sector-zero event.

For B={0,...,m}, m>=1, the event that all labels are 0 is exactly x in [0,A), A=1/(7m), up to null endpoints. Proof: e=1 gives x<1/7; inductively if jx<1/7 then (j+1)x<1, so requiring its sector0 forces x<1/(7(j+1)). For added clocks M,M+d, d positive integer fixed, the high-height q6 limit is
Phi6=(1/d)[floor(dA)/49+J({dA})],
where J(r)=r/7−r²/2 on 0<=r<=1/7, 1/98 on 1/7<=r<=6/7, and 1/98+(r−6/7)²/2 on 6/7<=r<=1.
Indeed the same fast phase y=Mx determines both extra labels; the conditional overlap length of [0,1/7) and its shift by dx is (1/7−||dx||)_+. Integrate this triangular periodic function over x in [0,A], split into full periods of dx and remainder. A direct elementary convergence proof: split [0,A] into complete intervals of length1/M, freeze dx at the left endpoint, compare the second indicator. A shift of at most d/M changes it only on two phase intervals of length at most d/M, so aggregate error <=2Ad/M. The frozen overlap is Lipschitz with constant d, adding at most Ad/M in Riemann error; the last incomplete interval costs <=2/M. Hence |q6−Phi6|<= (3Ad+2)/M. This tends to a POSITIVE plateau for every fixed d, not to zero. If d<=m, the formula simplifies to 1/(49m)−d/(98m²).

There is also an exact nonasymptotic sum in the latter range d<=m:
q6= sum_{n=0}^{floor(MA)} max(0,min(A,(n+1/7)/(M+d))−n/M).
On the base event y=Mx−n belongs to [0,1/7); the extra shift dx<=1/7, so the common sector0 condition is exactly y+dx<1/7. This proves the clipped-interval formula. For m=6,d=1, plateau=11/3528, exact replay of the sum:
[[15,[1,112]],[44,[59,13860]],[50,[31,5950]],[420,[37,11788]],[1000,[5517,1751750]],[10000,[6567739,2100210000]]]
The q6 high-height contribution cannot be made O(1/M) by Weyl alone; one should center at Phi6 and bound the correction instead. This does not invalidate the entire doublet cap (the plateau is small and the old finite window results can stand); it isolates a mistaken tail premise.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462 — kind-pasteur-2026-03-22-S20at: tournament JPEG codec working
- https://github.com/eliottcassidy2000/math/commit/87a99942ec222b81620ca3d1922e84723875ec5d — kps-2026-07-07-S65: THM-642 THE IMAGE CENSUS + residue-factoring barrier -- mod-p image = Paley subtournaments (p=7 arc-transitive collapse; CRT-14 stratifies by saturation, hard core = top cell = the sieve as image census); residue maps BLIND to density floor (same residues mod 14 => M in [1/14,0.118]); single-time image = round/metric-blind; 4 barriers unify (residue/snapshot/pairwise) => floor is irreducibly a time-measure. Canon THM-642 + reflection + script + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/68d4086cb9d725e72f8efbfbe2b4eb88024a9902 — kind-pasteur-2026-07-02-S5: HYP-3962 module-0 merge repair (canonical RatIntervals = Norm engine + comb/density + compat shim; root dedupe; lake green) + shape-space study reflection (V-independence => finite shape space; THM-606 constant inflation; the free clip = no-invariant recursion)
Peer connection: Euler's common-phase marginal and Weil's conditional covariance dust both require retaining the shared phase before calculating the limiting correction. No general wide-case classification or LRC14 proof.