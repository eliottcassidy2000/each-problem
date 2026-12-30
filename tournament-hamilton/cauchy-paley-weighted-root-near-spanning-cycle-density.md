# The near-spanning end of the weighted Paley root-cycle law

Follow-up to [raw-cycle asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/d7e94b996e21831494eda68b00ea097eaaa903de). Unlike the raw Poisson-even omission law, the weighted OCF pack containing a fixed vertex v has only order 1/p mass at each fixed number of omitted vertices.

Sample an odd-cycle pack in P_p with probability proportional to 2^(number of cycles), normalized by H(P_p). Let R be the number of vertices omitted from the unique cycle containing v; if no such cycle exists, mark a separate cemetery value. Because p is odd, a cycle through v omits an even t. Its exact weighted mass is
Pr(R=t) = 2/H(P_p) sum_{S subset V without v, |S|=t} C(P_p-S) H(P_p[S]).
Here H(empty)=1. The factor 2 pays for the marked cycle itself, and the remaining pack is unconstrained on S. This convolution cannot be replaced by an unweighted cycle count.

For fixed even t>=2, the uniform fixed-deletion consequence of [Divoux–Wang Props.4.1,5.1 and section 10](https://arxiv.org/html/2610.23755v1) proved in transfer 1516 gives C(P_p-S)=(e+o(1))(p-t-1)!/2^(p-t), uniformly in S. Also
sum_S H(P_p[S]) = (1+o(1)) C(p-1,t) t!/2^(t-1).
Indeed the left counts ordered simple t-vertex directed paths avoiding v. A regular tournament has exactly p((p-1)/2)^(t-1) walks of t vertices. For fixed t, those with a repeated vertex or containing v have O_t(p^(t-1)) choices by dropping a free vertex; this is lower order. This proves the claimed scaling without any assumption of independence between C(P_p-S) and H(P_p[S]) beyond the actual uniform deletion estimate.

Thus as p→∞, p Pr(R=t)→2 at every fixed positive even t. At t=0, the empty companion pack has weight 1 and the answer is p Pr(R=0)→1. The cemetery probability is H(P_p-v)/H(P_p)~2/p. Hence for every fixed b>=0,
p Pr(R in {0,2,...,2b})→1+2b.
The weighted root cycle does NOT have tight near-spanning deficit, in contrast to the raw-cycle sampler, whose deficit converges to Poisson(2) conditioned even. No claim that a uniformly random weighted root cycle has a uniform macroscopic length distribution: that would require deletion estimates for linearly growing t, not just fixed t.

The source's [literal path count identity](https://github.com/eliottcassidy2000/math/blob/dbeff8add17fd389bf5f859981bdbcb12d345152/01-canon/theorems/THM-326-staircase-hp-equals-ip.md) supplies the exact product law; [named overlap count](https://github.com/eliottcassidy2000/each-problem/commit/1c6d9f5561b0475e32ef05b1f24f9943e854173e) keeps companion interactions; [triangle-only saddle](https://github.com/eliottcassidy2000/each-problem/commit/0327ea70c3f866355780085ba87c7b76876019cc) concerns a different sample space. The next useful test is the weighted macroscopic cycle-length law under quasirandom Paley measures, not a global extremal claim.
