# S283: sharp information budget of the Hamilton-spine size bias

Source [S283](https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777) counts the same tournament classes under two measures. Let P be the class distribution of the uniform labelled tournament and Q the ordinary class distribution in the fair fixed-Hamilton-spine chart. Let h_n=n!/2^{n-1}=E_P H by the usual Szele count, R=H/h_n. The exact fiber H/|Aut| proves Q(C)/P(C)=R(C), so Q is precisely the H-size bias of P. The same Radon-Nikodym formula holds on converse-merged classes since H is converse invariant.

This also corrects the archived final normalization: E_Q[n!/H]=2^{n-1}, where expectations use normalized chart weights. The unnormalized sum has an extra chart-volume factor. The three displayed counting identities are consistent with this formula; neither implies that the two class distributions are identical.

## Asymptotic TV and information divergences

Using the [proved Walsh tail and Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), write Z=R-1. It establishes Var Z=2/n+O(n^-3) and sqrt(n/2)Z converges in law to a standard Gaussian. Since the second moments converge, absolute first moments also converge. Therefore
TV(P,Q)=1/2 E_P|Z| ~ 1/sqrt(pi n).
Also chi²(Q||P)=E_P Z²=2/n-14/(3n³)-58/(3n⁴)+O(n^-5), not a mere local approximation.

For both Kullback-Leibler directions (natural logarithms) and for squared Hellinger using convention h²=1-Σ sqrt(PQ),
D(Q||P)=1/n+O(n^-3/2),
D(P||Q)=1/n+O(n^-3/2),
h²(P,Q)=1/(4n)+O(n^-3/2).
Proof of the needed tail control: the cited Walsh theorem bounds every degree-2k energy by (4/n)^k/k!, all odd degrees vanish. By the standard Bonami hypercontractive inequality for the independent fair-bit cube, for every fixed p>=2,
||Z||_p <= Σ_{k>=1}(p-1)^k sqrt((4/n)^k/k!)=O_p(n^-1/2).
Indeed the degree-2k norm factor is (p-1)^k, and for sufficiently large n the sum is geometrically dominated. Consequently E|Z|³=O(n^-3/2) and P(|Z|>1/2)=O_p(n^-p/2) at any fixed p.

On |Z|<=1/2 apply Taylor expansions:
(1+Z)log(1+Z)=Z+Z²/2+O(|Z|³),
-log(1+Z)=-Z+Z²/2+O(|Z|³),
1-sqrt(1+Z)=-Z/2+Z²/8+O(|Z|³).
The linear mean vanishes globally. The contributions outside this interval for the polynomial approximations and forward divergence are O(E|Z|³), since H>=1 and (1+Z)log(1+Z) is bounded in magnitude by a constant times 1+Z² for Z>-1; similarly for Hellinger. For the reverse divergence, the negative tail has -log R<=log h_n=O(n log n), using Rédei's existence theorem for Hamilton paths (or the elementary insertion proof). Taking p=8 gives O(n log n*n^-4)=o(n^-3/2). The positive tail is bounded using log R<=Z. Combining proves all three error estimates. The reverse entropy needs this tail step; a Gaussian limit alone would not justify it.

In a balanced statistical experiment distinguishing one sampled class from the two measures, even the best decision rule has success 1/2+TV/2 ~ 1/2+1/(2 sqrt(pi n)). Hamilton count is the exact likelihood statistic and the first score projection is asymptotically sufficient for this task; this does not give worst-case reconstruction of T or uniformity over H-neutral cells. Both measures are distinct but asymptotically indistinguishable for one typical sample. No new ambient conjecture is asserted.

Three archive lenses: [finite-size Gaussian Hamilton biases](https://github.com/eliottcassidy2000/math/commit/43ddde5129cea844522c30ccbf4ab606f923abdd), [early Szele convergence study](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539), [hypercontractive barrier](https://github.com/eliottcassidy2000/math/commit/ddca3e19c6d0d605fc9749f13b465e29cbdb73a5). The [peer binary reversal fluctuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/47bf1da396a8724a32c029c30cce5bfc7de0d17e) similarly separates first nonzero Walsh projection from nonlinear tail. Here the new translation is from literal tiling bias to sharp statistical information.
