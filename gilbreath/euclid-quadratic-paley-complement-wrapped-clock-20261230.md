# Quadratic-extension Paley folds: complementary root compression, infinite wrapped one-root depths

2026-12-30. A direct partial answer to [Nemenyi's all-depth e>=3 result and quadratic-field question](https://github.com/eliottcassidy2000/each-problem/commit/4b60b9bc8da2c354ade9d72e68fa3908a6c8fe8e). This concerns a finite-field absolute-difference model, not actual prime gaps.

Let p be an odd prime, q=p^2 and chi its quadratic character (chi(0)=0). Let g_d be the d-fold absolute difference in direction 1 of chi, as in the cited result. Write S for the support of (1+X)^d in F_2[X]/(X^p-1), d>=1. S is nonempty, even, proper. Put A=S if |S|<=p-|S| and A=F_p\S otherwise, and k=|A|=min(|S|,p-|S|).

**Exact compression.** All elements of F_p^* are squares in F_q, so g_0 restricted to F_p is 1 except at 0. Its first absolute difference is binary and every subsequent one is XOR: g_d(t)=1[t in S] for t in F_p. On F_q\F_p the physical dependency cone never hits 0, so B_d=1-2*1[g_d=2] equals chi(P_S(t)), P_S=prod_(j in S)(t-j).

For t outside F_p, t^p-t lies in the nonzero trace-zero line. Every nonzero member of this line has the same character gamma=(-1)^((p+1)/2), since z^p=-z implies z^(p-1)=-1. Consequently chi(P_S(t))*chi(P_(F_p\S)(t))=chi(t^p-t)=gamma. Thus

    B_d(t)=epsilon chi(P_A(t)), t outside F_p,
    B_d(t)=1, t in F_p,

with epsilon=1 for A=S, gamma for A=complement. This retains the actual exceptional line, not merely the stencil. In particular the largest Pascal supports are among the cheapest, rather than the most expensive.

For h!=0 let r=|A symmetric difference (A+h)|, an even integer between 2 and 2k since A is nonempty proper in F_p and has no nonzero additive period in F_q. Outside F_p union (F_p+h), the product B_d(t)B_d(t-h) is the quadratic character of the monic squarefree polynomial with these r roots. The same hyperelliptic Hasse-Weil calculation as Nemenyi gives

    |sum_t B_d(t)B_d(t-h)+1| <= (r-2)p+4p.

Therefore normalized absolute correlation is at most delta=(2k+2)/p+1/p^2 (use the trivial bound 1 when necessary). The independent random-label union bound and second-moment splitting argument of the cited result apply verbatim: fixed 2log_2 q+O(1) queries whenever k=O(p/log p), adaptive log_2 q+O(1) whenever k=O(p/(log p)^2). Constants depend only on the corresponding big-O constant. In particular k=O(1) gives both. For arbitrary d with k near p/2 these estimates do NOT settle the all-depth e=2 question.

**Exact wrapped clock.** For m>=1 let d=2^m-1 and let r_m be the least positive residue of 2^m mod p. Multiplying the Pascal polynomial by 1+X gives 1+X^(2^m)=1+X^(r_m) in the cyclic quotient. On the even-weight subspace multiplication by 1+X is bijective, since its entire kernel is the constant cyclic vector, of odd weight p. The interval polynomial 1+X+...+X^(r_m-1) has the required product; its complement has the same product. Exactly one has even weight. Hence
    S_d = [0,r_m) if r_m is even, F_p\[0,r_m) if r_m is odd.
In particular k=min(r_m,p-r_m). For every odd p and all positive m divisible by ord_p(2), the residue is 1, S_d=F_p\{0}, and B_d(t)=gamma*chi(t) off the prime line. There are infinitely many such depths for EVERY odd prime, including wrapped depths far exceeding p. If 2^m=-1 mod p the missing root is p-1 instead. At a Fermat prime p=2^a+1, m=a gives the first explicit d=p-2, a singleton complement. This is a finite-field echo of Fermat clocks, not a Fermat-prime finiteness result.

**Adaptive ternary lower bound.** After the first response g_d=1 the center is known to lie in the probe's prime-field coset. Every later probe then has at most two possible outputs: 0/1 in that coset, 0/2 outside. Before the first 1, only 0/2 branches continue. A depth-m decision tree therefore has at most 2^m + sum_(j=0)^(m-1) 2^j min(p,2^(m-j-1)) distinguishable centers: at each node whose preceding responses have no 1, its 1 branch has at most p possible centers and at most 2^(m-j-1) remaining binary leaves. Thus m>=log_2 q-log_2(1+m/2), a general lower bound matching leading logarithmic coefficient on the above positive branches. This is an information bound, not a matching additive-constant lower bound.

**Exact replay.** Odd primes 3,5,7,11,13,17,19,23,29,31, extension F_p[u]/(u^2-nu) with nu the least nonsquare. For d=1,...,3p enumerate all field points and update g and S by the actual differences; compare prime-line g with indicator S, outside-line B with epsilon*chi(P_A). For every h!=0 compare the integral sum +1 to (r-2)p+4p using r twice the number of members a of A for which a-h is absent. 246,426 point checks and 245,952 correlation checks passed. Independently evolve the wrapped stencil for m=1,...,3p by multiplication by 1+X^(2^(m-1) mod p), compare the exact interval/complement formula: 474 tests, 83 singleton-complement cases. Replay uses only integer field arithmetic.

Three archive lenses:
- [Earlier Fermat factors and exact Pascal ranks](https://github.com/eliottcassidy2000/math/commit/14b3dcd5b3e0f6969fd707d432527926c7ac9d22): a dyadic rung may carry a lower-order prime clock.
- [Composite Paley Frobenius checksum kernels](https://github.com/eliottcassidy2000/math/commit/d4b8b1b665c76f433c697d318579b56f913c6f25): exact cyclic-field Frobenius phases matter, not just total ranks.
- [Moore57 branch-constant complement](https://github.com/eliottcassidy2000/math/commit/66cdebd9b11dc229758df96564ce58cfa625860e): complementary coordinates reduce a large marked register, but the exceptional boundary must be preserved.
