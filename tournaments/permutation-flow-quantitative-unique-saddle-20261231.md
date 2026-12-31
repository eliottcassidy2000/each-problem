# Quantitative modulus-one saddle rigidity

Follow-up to [Hadamard's central permutation-flow calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798752209068629). This note deals only with the torus phase geometry, not the entire permutation Fourier integral.

Let a tournament on n>=4 vertices have phases E_uv=exp(i(theta_u-theta_v)) on its directed edges. For any unit complex z put S(z)=sum_edges |E_uv-z|^2. Every transitive triple a->b->c,a->c satisfies E_ab E_bc=E_ac. Therefore
|z-1| <= |z-E_ab|+|z-E_bc|+|z-E_ac|.
After squaring and summing over transitive triples, T |z-1|^2 <=3(n-2)S(z), where T is their number. Even without regularity T=sum binom(outdegree(v),2)>=n(n-1)(n-3)/8 by convexity. Consequently for N=n(n-1)/2,
N|z-1|^2 <=12(n-2)/(n-3) S(z).
Minkowski now gives
sum_edges |E_uv-1|^2 <= (1+sqrt(12(n-2)/(n-3)))^2 S(z).
The left side is exactly n^2 - |sum_v exp(i theta_v)|^2, independently of tournament orientation. Since S(z) minimizes at the phase of the edge sum, it equals 2(N-|sum_edges E_uv|) there. Thus the deficit of the edge phase average uniformly controls the ordinary vertex phase variance. Conversely S(1) is itself an admissible S(z), so the two are comparable with an absolute constant for every n>=4.

For a regular tournament T is the exact lower bound above. This globally quantifies the unique modulus-one saddle, not just at the central box. It would transfer any permutation-assignment cancellation estimate in the edge-average deficit into a bound on vertex phases. The missing step is such an estimate at frequencies involving the full label range; this argument by itself does not bound the off-box integral.
