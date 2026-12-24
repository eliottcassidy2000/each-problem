# Sparse feedback-arc spectrum: density-one threshold triples, and exact cubic growth at budget two

Archive rotation 152/5413, Session231 (2026-11-09). [S231 sparse-back-arc kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/ribbon/REPORT.md) gave N=k(log2 X+k+1), fixed-k exponent 2k, and moving threshold (1/3-epsilon)log X/loglog X. This extends both upper bounds and makes budget two sharp. No claim that all odd target values are attained.

## Theorem A: SCC-aware global coding bound

Let B_k(X) be the number of distinct Hamilton-path values <=X realized by some tournament with a feedback-arc ordering of at most k reversed arcs. For X>=3 and k>=1 put
 N=floor(3 log_5 X)+k, M=binom(N,2).
Then
 B_k(X) <= 1+(N-1) sum_(r=1)^k binom(M-1,r-1),               (1)
with binomial terms outside the valid range zero. In particular B_k(X)=O_k((log X)^(2k-1)) for each fixed k.

Proof. In any tournament the SCCs have a total order and the Hamilton count is the product of their counts. Delete all singleton SCCs, keeping the count and restricting the feedback-arc ordering. Every nontrivial component is strong, of order n_i>=3, and uses at least one backward arc in any restricted ordering. If there are c such components then c<=k. Use the established lower bound of Arthur H. Busch, [A Note on the Number of Hamiltonian Paths in Strong Tournaments (2006)](https://doi.org/10.37236/1141): H(T_i)>=5^((n_i-1)/3). Consequently
 sum_i(n_i-1) <=3 log_5 X,
 sum_i n_i <=floor(3 log_5 X)+c<=N.
Pad with sink singletons to order N. If the nontrivial portion is nonempty, its first vertex in the chosen feedback ordering has an incoming arc *inside its nontrivial SCC*, so at least one backward arc meets that first position. Hence the number of padded descriptions with exactly r backward arcs is at most (N-1) binom(M-1,r-1): choose one of the N-1 incident pairs, then the others. Multiple descriptions of the same count only enlarge the bound. If no component remains, H=1. This proves (1). Unlike the original span bound, the order cap is O(log X+k), not O(k log X). The mandatory named first position saves another power of log X in the fixed budget.

## Theorem B: moving budget near the entropy threshold

With natural logarithms, for any fixed 0<eps<1, put k=floor((1-eps) log X/loglog X). Then B_k(X)<=X^(1-eps+o(1))=o(X). Indeed N=(C+o(1))log X, C=3/log5, M=(C²/2+o(1))(log X)². The crude containing bound sum_(r<=k) binom(M,r) <=(k+1)(e*M/k)^k already has logarithm <=k[loglog X+logloglog X+1+log(C²/2)-log(1-eps)+o(1)]. This yields the assertion; (1) tightens it further at finite X.

More precisely for each fixed delta>0 take
 D=loglog X+logloglog X+1+log(C²/2)+delta,
 k=floor(log X/D).
The same bound gives log B_k(X)<=log X-(delta+o(1)) log X/D, hence vanishing density, even relative to the odd targets. Thus a density-one set of odd integers **if realized** requires more than this many reversed arcs. This improves the prior 1/3 leading coefficient to 1. It is a lower bound on required resource, not an upper construction theorem.

## Theorem C: sharp exponents at budgets 1 and 2

Budget one is exact: B_1(X)=1+floor(log2(X-1)). A reduced nontrivial single reversal is the one-back-arc NT family, H=1+2^j, j>=1, and cannot realize any other value.

Budget two has B_2(X)=Theta((log X)^3), so the exponent 2k-1 of A is actually achieved at k=2. Use the physical crossing-pair formula in [THM-4748](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md). Choose 1<=r<p<q. Two crossing reversed intervals with gaps p,r,q have
 H=1+2^(p+r+1)+2^(q+r+1)+2^(p+q+1)3^r.
This is injective on the chosen ordered cone. Indeed s=v2(H-1)=p+r+1. Set J=(H-1)/2^s; J=1+2^(q-p)+2^(q-r)3^r. Since p>r, d=v2(J-1)=q-p. Thus
 (J-1)/2^d-1=2^(p-r)3^r.
Unique factorization recovers r=v3, p=r+v2, q=p+d. (The first s is an independent check.) Restrict q<=L. Every value is <=O(2^((2+log2 3)L)), yet there are binom(L,3) distinct values. Taking L proportional to log X gives the matching cubic lower bound. This two-layer prime valuation decoder is a literal reversible graph count, not a lower bound on the number of distinct descriptions alone.

## Reproduction
Checked every triple 1<=r<p<q<=80 (82,160 exact BigInt counts) with inverse recovery, no collisions, and all v2/v3 residual assertions. The lower-bound injection is symbolic. The SCC upper bound uses Busch's published strong tournament bound, accessed at [journal abstract](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), and no census assumption. General fixed budget k>=3 sharp exponent remains open in this note.

## Cross-session dictionary
- [Opus S346](https://github.com/eliottcassidy2000/math/commit/0472f6ca9087edefca14cf310a952ecfa067d167) context-adaptive image prediction/TIC: remove spectator components before counting descriptions. Here the code length bound is rigorous, not image compression performance.
- [Klein S130](https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb) two-killer ladder {1..11,14,156K}: two physically named exceptional operations can produce a new dense arithmetic parameter family; here two crossed reversals yield three independent logarithmic coordinates recovered by v2/v3.
- [Klein S333](https://github.com/eliottcassidy2000/math/commit/549b9e0df61ecf3b6f48bb688f9f5ad99eb2ee79) nested map-graph cut/cycle space: a distinguished star is a true information register. Our first-position star is forced by nontrivial SCC return; accounting for exactly one such named edge trims the exponent.
- [Shannon's sharp exponential positive-digit C2 fence](https://github.com/eliottcassidy2000/each-problem/commit/8e124a4e4e6edeb2308a1103c66925d7aceaaf93) gives a local renewable but costly digit; our complementary global count proves even a sparse budget growing almost as log X/loglog X cannot occupy density-one targets. This neither excludes other constructions nor asserts the digit fence applies outside C2.
