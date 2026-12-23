# S238: triangle statistics of actual equivariant cycle-corona completions

Source [S238](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S238.md), THM-5095. The source proves an invariant graph-carrier construction and counts its labelled completions. Here compute exact first and second moments of triangles over those completions, including arbitrary fixed arc-orbits.

Let an odd-order group A of order q act freely on N=q*l vertices, l vertex orbits. Fix any A-invariant partial tournament and independently choose every remaining unordered-pair orbit orientation fairly. Within each vertex orbit all outdegrees to that orbit equal (q-1)/2, regardless of the directions. Between distinct vertex orbits i,j there are exactly q free unordered-pair orbits before prescribing arcs, each providing exactly one neighbor per vertex of i. Denote f_e the number of these q pair-orbits still free, and b_e=(# prescribed wins minus # prescribed losses)/2 on oriented quotient edge e=i->j. B is the l by binom(l,2) oriented incidence matrix with +1 at i,-1 at j, and
```
mu = B b,     L = (1/4) B diag(f_e) B^T.
```
The centered degree vector on the l vertex orbits is Z=mu+B W with independent W_e=Bin(f_e,1/2)-f_e/2. Each actual vertex has degree (N-1)/2+Z_i.

## Exact law and moments
Let C count directed triangles. Since every transitive triple has a unique source,
```
C=N(N^2-1)/24 - (q/2) ||mu+B W||^2.
E C=N(N^2-1)/24 - (q/2)(||mu||^2+tr L).
Var C=(q^2/4)[4 mu^T L mu + 2 tr(L^2) -(1/2)sum_e f_e].
```
Thus the full triangle distribution is a weighted independent-binomial Laplacian quadratic-form law. Proof of variance: W_e centered symmetric, variances f_e/4, fourth cumulants -f_e/8. The covariance of linear and quadratic parts vanishes by symmetry. For Q=W^T B^T B W, Var Q=2tr(L^2)+sum_e (-f_e/8)(B^TB)_{ee}^2, with each diagonal 2. The formula follows. This is valid for the prescribed arc-orbits in the actual S238 corona, not just a surrogate model, provided orientations are chosen as in that source.

Without prescribed arcs, b=0,f=q, L=q(l I-J)/4, giving
```
E C=binom(N,3)/4 + N(q-1)/8,
Var C=q^3 l(l-1)(ql-2)/32.
```
The group multiplication table never enters these statistics. In particular a single vertex orbit (any odd group, abelian or not) forces exactly N(N^2-1)/24 triangles. This explains why the group action alone cannot bound the extra triangle tax sharply by a scalar completion count: prescribed cross-orbit imbalance and surviving free-edge Laplacian are needed. Expected number of non-designated triangles is the displayed mean minus the fixed number of designated triangles, if all those triangles are prescribed. No claim this prices every longer odd-cycle packing or Hamilton count.

## Replay
33,397 literal quotient orientation masks with q=1,3,5, l=1..4, q*binom(l,2)<=16; exact first and second raw moments via transitive-triple source counts. Another 30,020 masks with q=1,3,l=2,3, fixed/free ternary patterns enumerated in base three (first min(3^(q*binom(l,2)),600) patterns), checking general mean and variance. Every comparison is exact rational (dyadic denominators only), not Monte Carlo.

## Dictionary
S232 cyclic Hamiltonian orbit cost distinguishes actual automorphism group from its quotient. S222 common-cut insertion inclusion-exclusion gives another actual completion count, but not a triangle count. S47 mixed four-state forest moments retain independent edge information. Nemenyi's S139 spectral blindness and Shannon's near-minimal symmetry blocks warn that even a Laplacian plus exact local degree moments misses global interactions. Cauchy's recent #142 lane gluing and Klein's missing-pair S298 are analogous: independent orbit marks must be retained before the quadratic read. Next: signed covariance of longer odd cycles sharing quotient arc-orbits. Chan-Pak remains open.
