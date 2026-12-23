# S288: unique singleton-SCC completion of a physical Farey interface

Source: [S288 physical gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md). This extends the archived no-padding-after-success result to a canonical inverse and enumerative statement. Chan–Pak remains open.

For a tournament T put h=H(T), q=C2(T)+2h, with q including empty slots. For the empty ordered sum set h=q=1. Both h and q multiply under ordinal sum, as each of the two ordered paths restricts to a possibly empty path on every SCC. A singleton contributes (1,2). Delete every singleton SCC, not just end collars, to obtain the ordered sequence of nontrivial strong SCCs, called the skeleton. For two fixed skeletons A0,B0 with h,g and qA,qB, let a,b be the total singleton SCCs inserted into each (any gaps). S288 gives delta=hg+g qA 2^a-h qB 2^b. Thus the unit equation is

    y 2^b - x 2^a = K, x=g qA, y=h qB, K=hg-1.

If hg>1, there is at most one nonnegative solution (a,b) for the skeleton pair, respecting nonempty resulting modules. Indeed any distinct solutions must have both coordinates strictly increase, since the LHS increases in b and decreases in a. At the smaller solution put X=x2^a, Y=X+K; completed nonempty modules give X>=2hg>K. The increment equation Y2^j-X2^i=K, i,j>0, is impossible: i<=j gives at least K2^j, and i>j gives at most 2^j(K-X)<0. This proves uniqueness even for arbitrary interior singleton insertions.

Exact inverse: write x=2^u X,y=2^v Y,K=2^w Z with X,Y,Z odd. For A=a+u, B=b+v, the only possible branches are:
* A<B: A=w and (X+Z)/Y is a power 2^d, d>=1, B=w+d.
* B<A: B=w and (Y-Z)/X is a power 2^d, d>=1, A=w+d.
* A=B: Y>X, (Y-X)/Z=2^d for integer d>=0, A=B=w-d.
Discard negative a,b and empty completed modules. These are necessary and sufficient by division, no search over collar lengths. In the last branch d is in fact positive. Uniqueness follows above. If both skeletons are empty, nonempty completions require a=b>=1; exactly the inherited synchronized family.

If A0 has k and B0 has l nontrivial SCCs, each unique feasible pair gives exactly binom(a+k,k)binom(b+l,l) ordered pairs of unlabelled physical modules: the singleton runs are weak compositions into k+1 and l+1 gaps. SCCs are canonically ordered, so even repeated strong components cannot identify different gap vectors. Every pair has precisely the same h,q and unit defect; higher path-cover counts are also invariant under rearranging singleton components, since every Q_r multiplies and a singleton contributes r. The count concerns ordered module pairs, not necessarily distinct unmarked substituted seeds.

Example: archived h=5,c=54 module is a singleton followed by the strong 4-tournament (original rows (30,4,8,18,6), restrict to vertices 1..4). Its stripped q=32, h=5. Partner strong order8 h=589,c=6950 has q=8128. x=18848,y=40640,K=2944. Valuations u=5,v=6,w=7. x=32*589; y=64*635; K=128*23. A=B=6 since Y-X=46=2*23; a=1,b=0. Hence exactly two physical pairs, with singleton before OR after the order4 SCC. This is a precise inverse to the archived witness. For the strong order7 h=65,c=846 and empty partner skeleton, x=976,y=65,K=64; u=4,v=0,w=6, X=61,Y=65,Z=1. A=B=4, a=0,b=4 (Y-X=4). Unique transitive partner TT4.

Checks: exhaustive subset DP over labeled tournaments through order6 gives 39 distinct (h,q) profiles; all 1,485 pairs with hg>1 matched the valuation classifier against a,b<=15 (no successes in that small profile range). The two larger inherited witnesses above are exact arithmetic positive controls. The general proofs do not depend on these finite samples.

Crosswalk: S197 return matching bounds a port's visit budget, whereas this repair consumes an exact dyadic singleton budget; S282 receiver parity classifies a marked address, here the three valuation branches classify an exact integer equality; S279 Burnside collision thresholds remind us to preserve canonical SCC order before counting fibers. Kaczynski's S211 gate fiber likewise retains feasible named ports rather than just a score change: here the physical ports are the ordered nontrivial SCC skeletons and the weak compositions are the exact completion multiplicity. The next genuinely new issue is whether strong SCC skeleton pairs can themselves be generated in abundance, not moving singleton mass around them.
