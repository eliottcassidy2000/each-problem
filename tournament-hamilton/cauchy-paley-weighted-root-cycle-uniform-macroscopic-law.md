# Weighted Paley root cycle: macroscopic uniformity from two-shore imbalance cancellation

Dec 30, 2026; extension of [raw Poisson-even law](https://github.com/eliottcassidy2000/each-problem/commit/d7e94b996e21831494eda68b00ea097eaaa903de) and [near-spanning weighted density](https://github.com/eliottcassidy2000/each-problem/commit/b9d364b9f4c07596e6d752ba8c018d865da17686). The analytic input is [Divoux–Wang, arXiv:2610.23755v1](https://arxiv.org/html/2610.23755v1), Props.4.1,5.1 and Theorems 1.2/1.4, rather than a new proof of those asymptotics.

Sample an odd-cycle pack of the Paley tournament P_p (p prime, p=3 mod4), with weight 2^(number of nontrivial cycles) and normalization H(P_p). Let R be the omitted vertex count of its cycle through fixed v, or a cemetery value if v is unused. Then R/p converges to Uniform[0,1]. More strongly, the law of R approaches the uniform law on the even integers 0,2,...,p-3 in total variation (extend that uniform law with zero cemetery mass). This is a weighted-pack statement; the raw odd cycle sampler instead has tight Poisson(2)-conditioned-even omissions.

## 1. Typical induced Paley shore

Let A be a uniformly chosen t-set with t/p→alpha in (0,1). Write S for full skew adjacency, K=S[A]/t, w=K1. Full Paley gives S1=0, SS^T=pI-J, and ||K||op≤sqrt(p)/t=o(1). The hypergeometric row imbalance tail implies ||w||infinity=o(1) in probability (union bound over at most p rows, each a sample of t−1 from p−1 balanced signs). Its squared norm concentrates:

||w||² → 1-alpha in probability.

Here is an exact second-moment proof retaining the physical three-site register. The expected squared row imbalance conditional on the root belonging to A is (t-1)(p-t)/(p-2), by the finite-population variance formula, so E||w||²=(t-1)(p-t)/(t(p-2)). The sum of squared imbalances is t(t-1)+2 C(t,3)-8 c3(A), since each transitive triple contributes +1 and each cyclic triple −3 to the sum of the three signed wedges.

Paley directed triangles form a 2-design: each unordered pair belongs to (p+1)/4 triangles, by double regularity. For every triple e let f_e=1[e cyclic]−(p+1)/(4(p-2)). This array has zero sums over triples containing any fixed subset of sizes 0,1,2. Put B_r=sum_{|e∩f|=r} f_e f_f over ordered triple pairs. For k=0,1,2, sum_r C(r,k)B_r=0, by squaring each zero subset marginal. Thus B_2=-3B_3, B_1=3B_3, B_0=-B_3; B_3=sum_e f_e²=O(p³). Consequently sample triangle-count variance is
B_3 (a_3−3a_4+3a_5−a_6), a_j=(t)_j/(p)_j,
which is O(p³). Divide the energy variance by t⁴ and use Chebyshev. The same concentration for the other shore yields its normalized squared imbalance→alpha. Conditioning on v being on one chosen shore affects neither convergence, since the conditioning probability is bounded below in the macroscopic regime. All bounds are uniform when alpha stays in a compact subinterval of (0,1).

## 2. Hamilton count constant for a typical shore

For any such sequence of shores satisfying the above convergence, put Q=2 adjacency/t=J_t-I/t+K (J_t here is the all-1/t matrix). Then u=Q1-1=w-1/t and v'=Q^T1-1=-w-1/t, with l2 norms bounded, sup norms o(1). Row/column sums are near 1. The normalized second singular value is o(1) by the bound on K and the near-identity diagonal normalization. Proposition 4.1 supplies D=diag(e^x)Qdiag(e^y) doubly stochastic, ||x||2+||y||2=O(1), ||x||inf+||y||inf=o(1). Set gauge sum x=sum y; put s=sum(x+y).

Expansion of total mass t=sum_ij Q_ij exp(x_i+y_j), together with bounded l2 norms and sup norms o(1), first gives s=O(1) since sum Q=t-1, and the remaining linear and quadratic terms stay bounded. Expanding individual row and column equations in l2 gives 0=u+diag(1+u)x+Q y+o_l2(1), and the transpose version. Indeed the row remainders have l2 norm O((||x||inf+||y||inf)(||x||2+||y||2)), using bounded row sums and bounded ||Q||op. The centered Qy differs from zero by o_l2(1) because Q-J_t=K-I/t has vanishing norm. The gauge plus bounded s make the constant components negligible in l2. Hence x=-w+o_l2(1), y=w+o_l2(1). Substitution into the total-mass expansion yields
t=t-1+s-2||w||²+||w||²+o(1),
so s=1+||w||²+o(1).

As in transfer 1516, B=D-J_t has trace -1, Frobenius squared→1, trace B²→−1 and operator norm o(1). Prop.5.1 determinant ratio therefore tends to e². Undo scaling to get normalized Hamilton-cycle count exp(1-||w||²)+o(1)→e^alpha. The weighted-apex construction in section 10 gives the same normalized constant for Hamilton paths (endpoints' scaling correction is uniformly 1+o(1)). Hence in probability
C(P_p[A])/((t-1)!/2^t)→e^alpha,
H(P_p[A])/(t!/2^(t-1))→e^alpha.

The complementary shore has limits e^(1-alpha). All normalized counts are bounded by one absolute constant using Divoux–Wang's universal upper asymptotics and finitely many exceptional small sizes. Thus product expectations converge to e by bounded convergence, with no independence assumption on the two shores. The convergence is uniform for t/p in a compact subinterval: otherwise a failing subsequence would have a convergent t/p in that interval and satisfy the same argument.

## 3. Exact weighted convolution and uniform law

For any positive even t with alpha=t/p in the bulk, the exact weighted root-cycle probability is
2/H(P_p) sum_{A subset V without v, |A|=t} H(P_p[A]) C(P_p[V without A]).
The factor 2 is the marked cycle weight. The product of normalized Hamilton quantities tends to e in expectation by section 2; factorials cancel:
C(p-1,t) * t! * (p-t-1)!=(p-1)!.
H(P_p)~e p!/2^(p-1). Therefore Pr(R=t)=(2+o(1))/p, uniformly in the bulk. Every fixed subinterval of (0,1) receives asymptotic mass equal to its length, by summing even t. For total variation, first restrict to [delta p,(1-delta)p], sum the uniform o(1/p) errors there, and bound the two outside masses using total probability and convergence of bulk mass to 1-2delta. Let delta tend to zero. The cemetery probability H(P_p-v)/H(P_p)~2/p also vanishes. This proves the asserted macroscopic law and TV strengthening.

The mechanism is not an annealed-independence assumption: the expected normalized factor depends on shore fraction, but the two imbalance energies cancel at the product level. Three cross-topic anchors: [literal triangle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/1c6d9f5561b0475e32ef05b1f24f9943e854173e), [odd-cycle pack weighted saddle](https://github.com/eliottcassidy2000/each-problem/commit/0327ea70c3f866355780085ba87c7b76876019cc), [uniform-tournament beta/mod-Poisson](https://github.com/eliottcassidy2000/each-problem/commit/5a85a627a877928a4c38ef4e68745faec97062f3). Each measures a different ensemble. The result does not imply Paley Hamilton extremality, count finer fluctuations near either endpoint, or prove a full Poisson–Dirichlet partition law.
