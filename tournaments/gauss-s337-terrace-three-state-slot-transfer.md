# S337 — a three-state full slot transfer and strict exponential compression gain

Source: [minimum-triangle terrace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md). Its chain of backward arcs has anchor-gap lengths r_1,...,r_k, n=1+k+sum r_i. Ordinary H at all positive gaps factors as prod(1+2^r_i). We derive the **entire optional-slot polynomial** via a three-state transfer instead of the scalar four-state transfer, and show that the exact factorization becomes a strict exponential gain at every higher slot count on homogeneous gaps.

Use z>0 initially, normalize the polynomial by z^n. A directed cycle spanning a maximal selected run of l gaps must go backwards along all l chain edges and go forward through an increasing subset of the R=sum gap lengths nonanchor sites. A cycle with j chosen sites has length l+1+j, so oddness requires l+j even. Its weight in the normalized odd-cycle packing polynomial is 2 z^(-l-j). The invalid direct return when l=1,j=0 is already excluded by parity. Thus the entire run contributes

 z^(-l)[(1+1/z)^R + (-1)^l(1-1/z)^R].

Distinct maximal selected runs of gaps have disjoint inclusive anchor intervals (at least one skipped gap between), exactly as in the source. Put alpha_i=z^(-1)(1+1/z)^r_i, beta_i=-z^(-1)(1-1/z)^r_i. Then the run weight is prod alpha_i + prod beta_i. Expanding each run into a choice of its plus or minus sheet gives the exact signed transfer:
 C'=C+P+M,
 P'=alpha_i(C+P),
 M'=beta_i(C+M),
 start (C,P,M)=(1,0,0), end C+P+M.
Across neighboring gaps plus and minus cannot touch; unselected gaps reset the sheet. The signed terms sum to the exact positive packing polynomial, so Q(z)=z^n(C+P+M) identically. Negative contributions are not negative path counts.

Equivalently use the **nonnegative** parity transfer (for z>=1 real):
 u_i=z^(-1) sum_(j even) binom(r_i,j) z^(-j), v_i=z^(-1) sum_(j odd) binom(r_i,j) z^(-j).
Track closed C, open even/odd total l+j as F,G. A new skipped gap closes an even run with weight two and discards an odd run, giving
 C'=C+2F,
 F'=v_i(C+F)+u_i G,
 G'=u_i(C+F)+v_i G;
 start (1,0,0), end C+2F. This is the same three-state transfer under P=F+G, M=F-G. It remains nonnegative even at zero gaps. The two states distinguish parity, not just whether a positive gap occurred.

**Homogeneous all-order law.** For r_i=r>=0, let alpha,beta be the common weights, s=1+alpha+beta, p=alpha beta. Set q_k=Q(z)/z^(1+k(r+1)) for k gaps. Then
 q_0=1, q_1=s, q_2=s²-2p,
 q_(k+3)=s q_(k+2)-p q_(k+1)-p q_k,
 sum_(k>=0) q_k w^k = (1-p w²)/(1-s w+p w²+p w³).
Indeed the transfer characteristic polynomial is lambda³-s lambda²+p lambda+p. The initial values follow by direct enumeration of zero, one and two gaps. For r=0, multiplying the characteristic variable by z recovers the old diameter-chain recurrence lambda³-z lambda²-lambda-z; the different numerator comes only from the one initial anchor vertex.

For integer z>=2, u>0 and v>=0; nonnegative parity transfer is primitive since its directed state graph contains C→G→F→C and a loop at C. Hence q_k~c lambda_*^k, c>0, with lambda_* the positive Perron root. Since p<0, evaluating the characteristic polynomial at s gives p(s+1)<0; thus lambda_*>s. In contrast the normalized isolated one-gap count is q_1=s. If one takes k disjoint single-gap tournaments in ordinal order, sharing k-1 vertices only in the normalization (dividing its Q by z^(k-1)), the result at the *same adjusted order* is z^(1+k(r+1)) s^k. The actual chain exceeds this comparison exponentially:
 Q_chain/[Q_single^k/z^(k-1)] ~ c(lambda_*/s)^k.
For r>=1 and z=1, beta=0, and the signed transfer gives q_k=(1+2^r)^k exactly. Hence this exponential coupling is invisible to H but visible in any higher slot count, even when every gap is positive. This is not an assertion that the ordinal graph literally shares vertices; its divided count is exactly the Busch alignment baseline. At r=0 the higher-slot statement holds, but the H factorization does not (as in the source).

Example r=1,z=2: alpha=3/4, beta=-1/4, s=3/2, p=-3/16. The normalized growth root solves lambda³-(3/2)lambda²-(3/16)lambda-3/16=0 and exceeds 3/2; at H the same homogeneous terrace count is exactly 3^k. The full polynomial shows how a score-preserving interval carrier retains strictly more optional-slot information than that product. No claim of coverage of arbitrary odd targets.

## Archive lenses
[S68](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S68.md) distinguishes cyclic-triple hypergraph realization fibers from actual orientation classes.
[S152](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S152.md) uses ear-cut generating functions while retaining the directed-cut carrier.
[S228](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md) has exponential strong gcd-one fibers at one sidecar; here H sees a collapsed product but the higher optional slot read sees the coupling.
The peer's [connected cycle-overlap corrections](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) similarly identify connected hidden structures that survive aggregation. Our run-level transfer is direct for this restricted interval family.
