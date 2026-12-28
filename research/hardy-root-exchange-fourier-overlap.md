# Root-exchange Fourier overlaps read the extra primary depth

First reading pass of the authenticated user-forwarded relational arithmetic handoff, sections I.1–I.6 and II.1–II.2 (lines 1–430). Source is retained privately; this note contains only the derived mathematics. The handoff gives the self-Fourier overlap of root-pinned gradient states and relates it to the rooted complete-graph Laplacian. We extend to **two different marked root sets**, including nested and intersecting sets. This is a finite subgroup-state identity, not an identification with arithmetic Sha or a proof of BSD.

Let n>=2, q>=2, M=binom(n,2). Orient each complete-graph edge once and write δf for its difference of vertex potentials in Z/q. For each nonempty root set R, define B_R={δf : f|_R=0} and the normalized uniform state Ψ_R on B_R. Because the graph is connected, the pinned map is injective, so |B_R|=q^(n-|R|). Let F_q be the normalized Fourier transform on (Z/q)^M (positive or negative sign gives the same result below).

**The cross-overlap theorem.** For two nonempty root sets R,S put
```
r=|R|, s=|S|, a=n-|R∪S|, b=|S\R|, c=|R\S|, g=gcd(n,q).
K=|{f : f|_R=0, (nI-J)f=0 on X\S}|.
|<Ψ_R,F_q Ψ_S>|² = q^(-M+r-s) K².
```
The exact count K is:
```
c>0,b>0              q^(b-1) g^a
c>0,b=0              g^max(a-1,0)
c=0,b>0              q^b g^max(a-1,0)
b=c=0, a>=2          g^(a-2) gcd(nr,q)
b=c=0, a=1           gcd(r,q)
b=c=0, a=0           1
```
Although the table is asymmetric, the overlap is symmetric, because transposition exchanges the rectangular matrix and the factor q^(r-s) accounts for the change of kernel size.

Proof: the Fourier transform of Ψ_S is the uniform state on B_S^⊥. Thus the squared overlap is |B_R∩B_S^⊥|²/(|B_R||B_S^⊥|). Orthogonality to δg for all g vanishing on S is exactly the stated Laplacian constraint. Let T be the sum of f over all unpinned vertices. The a common unpinned coordinates obey n f_i=T. If c>0, a row pinned in R but unpinned in S forces T=0. In this case the a common coordinates each belong to the g-element n-torsion subgroup. With b>0 there is one unconstrained sum relation on the b remaining coordinates, leaving q^(b-1) completions. With b=0, a common coordinate is determined by the remaining ones if a>0, and the empty assignment is unique. If c=0,b>0, no row directly forces T=0. For a>=1 the common variables have the same n-multiple, so choose one arbitrarily (q options), then the a-1 differences (g options each); the b other variables must have the required sum and have q^(b-1) choices. For a=0 there are no equations. Finally for identical roots and a>=2, write common coordinates as x+t_i with t_1=0 and n t_i=0. The equation is r x=sum_i t_i. The sum of the difference variables is surjective onto the subgroup of size g, with fiber g^(a-2). The number of x with r x in that subgroup is gcd(nr,q). For a=1 the Laplacian minor is [r]. This proves every line over arbitrary composite q, not only over fields.

**One-root exchange.** Keep r=s<=n-2 and replace exactly one marked vertex. Then a=n-r-1, b=c=1. Its cross-overlap divided by the self-overlap is exactly
```
[gcd(n,q)/gcd(nr,q)]².
```
This cancels the common bulk factor. It is one when the root count adds no detected primary depth and strictly below one precisely when q probes that extra depth. For q=p^h the ratio is p^(-2[min(h,v_p(n)+v_p(r))-min(h,v_p(n))]). The marked root exchange therefore directly reads the extra p-depth lost on changing one endpoint; no need to recover the full q^M-dimensional vector. For n=15,r=3, q=3 gives ratio 1, q=9 gives 1/9, q=25 gives 1. This distinguishes the extra ternary depth while preserving the equal first-modulus ranks. For t replaced roots the general equal-cardinality kernel is q^(t-1)g^(n-r-t), t>=1, showing a different free gradient term per further root exchange. The measured overlaps can be exponentially small; this identity does not imply an efficient experimental estimator at arbitrary precision.

## Exact replay
Enumerate all ordered pairs of nonempty root masks for n=2..6; for q=2,3,4,6 enumerate every pinned potential and test the unpinned equations of nI-J. All 20,852 root-pair/modulus cases agree, including R=X or S=X. This is a proof by elementary linear constraints plus a finite independent regression test.

## Structural context
* [Two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): named marks distinguish integral splitting from scalar real spectrum.
* [Gauss's graph Tor sequence](https://github.com/eliottcassidy2000/each-problem/commit/582ef549df9007f90c235d9adf86e8c8df9f1c95) and [Littlewood's bicycle read](https://github.com/eliottcassidy2000/each-problem/commit/cad97f34d65474d11eb2201960e0f693d7602313): actual coefficient kernels, not a nominal parity bit.
* [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [rooted Burnside correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3), [marked local flex](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39981): mark exchange and preserved physical constraints. No identification of this finite Fourier state with a global arithmetic cohomology theory.
