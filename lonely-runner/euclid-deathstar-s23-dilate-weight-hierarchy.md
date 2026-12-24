# Death-star S23: exact dilated palette weight enumerator and read hierarchy

Source [THM-901](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-901-dilate-rate-law-palette-code.md). Pass151, final index3862. The c-fold traversal repeats every base movie edge c times. This proves the stated dimension, but the abstract direct-sum decomposition into doublets and a base lift is not a Hamming-isometric direct sum: lifts overlap the physical bundles. In particular there are C(c,2) weight-two pair words per base edge (c−1 independent), not literally one pair. The following identifies the entire weight structure.

For a base multigraph G with m edges, C(G) its binary even-edge code, put A_c(z)=((1+z)^c+(1−z)^c)/2 and B_c(z)=((1+z)^c−(1−z)^c)/2. The total weight enumerator is exactly
    W_{cG}(z)=sum_{x in C(G)} A_c(z)^(m−wt x) B_c(z)^wt x.
Indeed the parity of selected copies in each bundle is the base incidence bit. Conditional on that bit, choices within distinct bundles are independent at the level of this counting polynomial (not independent event histories). The zero-parity subcode is the direct product of m even-weight length-c codes; each is dimension c−1, but not a Hamming direct sum of length-two codes except c=2. For loopless base, weight-two words number m*C(c,2)+c²*[z²]W_G; the latter term counts base parallel pairs. If the base has loops then minimum distance is 1; otherwise c>=2 gives d=2.

## Generalized Hamming weights
For r between 1 and k(cG), the r-th generalized support weight is the minimum support size of an r-dimensional subcode. For any set T of base edges let rho(T)=rank of its binary incidence columns. Then the exact formula is
    d_r(cG)=min_{T: c|T| >= max(|T|,r+rho(T))} max(|T|,r+rho(T)).
Proof: a support of copies projecting to T has t between |T| and c|T|; every integer in that interval is realizable. Its incidence rank is exactly rho(T), so its shortened subcode dimension equals t−rho(T). Minimize over t. This formula is valid for loops and parallel base edges, unlike a minimum-distance formula that assumes looplessness.

For a Hamiltonian base cycle of n>=2 edges, every proper subset T has rank |T|, while full T has rank n−1. Consequently
    k=(c−1)n+1,
    d_r = r+min(ceil(r/(c−1)),n−1), 1<=r<=k.
For proper T one needs |T|>=ceil(r/(c−1)); its exact best support has r+|T| copies. Full T has optimum max(n,r+n−1), which equals r+n−1 at r>=1. If the proper T is feasible it is no worse, and otherwise full T gives the formula. In particular the entire support hierarchy, not just d=2, is determined at all dilation factors. Example c=3,n=5 yields k=11 and weights 2,3,5,6,8,9,11,12,13,14,15. The weight enumerator also simplifies to A_c^n+B_c^n.

## Physical read consequence
By S22's forest contraction theorem, direct physical edge reads can detect any single erasure only if they include *every* dilated edge. Omitting one physical copy (whether any others also omitted) either loses a weight-two word or contracts endpoints of a remaining copy into a loop, producing punctured distance1. Reading all cm copies achieves distance2 for loopless base; no direct subset of reads corrects one arbitrary bit error. The nominal high rate under dilation is therefore coupled to poor noise robustness, even before considering the true relation spectrum. This addresses an actual named read bank; coded parity queries can have other tradeoffs.

## Cross archive
THM-901 rate, HYP-7036 distance counterexample, S22 graphic code and S21 independent-generator degree budget. Peer S6098's actual full-cube noise distance and span distance are different objects; our exact enumerator prevents an abstract rank decomposition from being mistaken for physical bit distance. Peer S173's anonymous vertex-erasure code likewise requires real marked addresses, not merely dimension.
