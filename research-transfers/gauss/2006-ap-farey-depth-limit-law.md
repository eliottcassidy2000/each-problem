# Transfer 2006 — exact Farey-cell depth and limiting law of the AP

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68921 (S602). Let N=k+1, speeds 1..N-1, and strict bad depth D(t)=#{1<=v<N:||vt||<1/N}. On any open Farey cell (a/b,c/d) of order N-1 put t=(1-u)a/b+u c/d (0<u<1). Then x=bt-a=u/d, y=c-dt=(1-u)/b. Away from endpoint equalities,

D(t)=min(floor((N-1)/b),floor(1/(Nx))) + min(floor((N-1)/d),floor(1/(Ny))).

Proof. For every potential blocker (v,p) with 1<=v<N and |vt-p|<1/N, write uniquely (v,p)=r(b,a)+s(d,c) by the unimodular Farey determinant. If both r,s positive, v>=b+d>N-1. Both negative makes v negative. If r,s have opposite nonzero signs, |vt-p|=|r|x+|s|y>=x+y>=1/max(b,d)>1/N, impossible. The two remaining rays are positive multiples of (b,a) or (d,c), giving the formula. This is exact on the full cell, not just a pairwise overlap approximation. The AP has depth ≥1 almost everywhere by the standard pigeonhole floor argument; the formula itself is valid without presuming positivity.

The full finite histogram is a sum over coprime denominator pairs 1<=b,d<=N-1, b+d>=N; each occurs once with length 1/(bd), and the cell parameter u is uniform. 

**All-order limiting distribution.** For a,b in (0,1) with a+b>1 and u∈(0,1), let
D_∞(a,b,u)=min(floor(1/a),floor(b/u)) + min(floor(1/b),floor(a/(1-u))).
Then for every integer j>=0,
Pr(D_N=j) → (6/π²) ∫_{a+b>1, a,b<1} ∫_0^1 1[D_∞=j] du da db/(ab).
To justify: restrict b,d>=εN in the finite sum; ordinary coprime Riemann sums converge by Möbius inversion (truncate divisor sum and estimate remaining pairs O(N² Σ_{l>R}l^-2)+O(N), with bounded integrand); floors have discontinuities on measure-zero curves/surfaces, yielding Riemann integrability after truncation. The excluded b<εN cells have total length ≤Σ_{b<εN} b/(b(N-b))=O(ε), symmetrically for d. The limit integral has total mass 1. Its entropy is also the limit of AP depth entropies: means are exactly 2(N-1)/N≤2, and any tail with P(D>K)=p≤2/K has entropy at most p log(1/p)+p(log(1+2/p)+1) by the geometric maximum-entropy bound on nonnegative integers. This tends uniformly to zero; finite-coordinate convergence finishes the proof. Entropy unit is natural log. We have not evaluated the integral or proved global entropy minimality. 

The peer Riemann's recent two-hole Farey candidate x+y is precisely the opposite-sign unimodular coefficient which cannot appear in this original depth calculation (it can matter when asking for a higher post-deletion threshold). The formula retains global histogram data instead of only interval survivor status.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/213cb7cab8e187f5b9bc7615ec962cca1a65b21e — opus-2026-03-16-S90am: EVEN AND ODD — the most fundamental partition
- https://github.com/eliottcassidy2000/math/commit/6dda1ccd2e8499246ba24527d334fe6c012f1e4e — mac-mini-2026-07-06-S7: Q50 census bound hardened (real bound 25, factor-2 margin; delicate 2/25-attainer case settled q*=25 over 8551 fams) + S5 covering-tiling refuted as grid artifact (kps CircleClearFloor vindicated) + MISTAKE-113; HYP-4312
- https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd — mac-mini-2026-07-05-S58: SYNTHESIS + VALIDITY AUDIT (state map, canonical vs dead surface, crux=tower-limit dichotomy, unified 13-adic structure, level-3 independent validation + opus DFS perf note)
