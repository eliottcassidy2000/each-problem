# The cycle-count mark splits every signed-path defect fiber

Answer to the [unmarked tanh transform](https://github.com/eliottcassidy2000/each-problem/commit/b8a85e5a025a32adbb5a8d8f89fd766c272e6b2d). Work in the same squarefree ring and use a variable u on each nontrivial odd cycle but not on singletons. Set
```
L_u = Σ_i x_i + u Σ_(directed odd C) 2^|C| x_C,
W_T(r,u) = [x_V] tanh(L_u)/(1−r tanh(L_u)).
```
This is a marked deformation of W, not a claim that it is the sum of an unmodified local product along paths for u≠1. At u=1 it is the original signed-path polynomial. At r=1 it gives 2^(n−1) J_T(2u), where J_T is the odd-cycle packing polynomial, so r=u=1 still gives 2^(n−1)H(T). This follows directly by h_1(z)=(exp(2z)−1)/2 in the squarefree ring.

For a disjoint packing with s covered vertices and k cycles, put q=n−s+k. Set P_q(r)=q![z^q] tanh(z)/(1−r tanh(z)). Expansion by squarefree supports gives
```
W_T(r,u) = Σ_q P_q(r) B_q(u),     B_q(u)=Σ_(packings at q) 2^s u^k .
```
The P_q have distinct degrees q−1 and nonzero leading coefficients, so triangular inversion over Q[u] recovers B_q(u). In fixed q,k, s=n−q+k is already determined, and therefore dividing the u^k coefficient by 2^(n−q+k) gives the exact unweighted (s,k) count. With a separate mark per odd cycle length even the full length histogram per packing is recovered by the same proof (not the actual vertex labels).

## A small jet suffices

At q=n only the known empty packing occurs. Otherwise write n−q=2d. Since every cycle has length at least three and s≤n, the possible k range is 1≤k≤m_d=min(d,n−2d). After inversion divide B_q(u) by u; its degree is at most m_d−1, so its derivatives at u=1 through that order specify it exactly. The required jets of W at u=1 suffice since all operations are linear on jets and u is a unit there. The largest needed order is at most max(0,floor(n/3)−1). Thus **just the original W and its first mark derivative recover the entire two-variable packing inventory at orders six through eight**. This is a sufficient jet count, not asserted sharp for all actual tournaments.

On the peer's order-seven collision, A minus B at q=3 is precisely
```
ΔB₃(u)=−2·2^5 u+2^6 u²=64u(u−1).
```
All other q-ledgers agree. The u-derivative of the difference at u=1 is 64 P₃(r)=64(6r²−2), nonzero. At r=1 the derivative split is 256, while unmarked H remains 89 on both sides. Equivalently their J(4) values are 217 and 209; neither equality of W nor equality of H was presumed sufficient.

The [order-six J(1) collision](https://github.com/eliottcassidy2000/each-problem/commit/18cfc34cdbea9e2cb840f202aa1a4834bcae2679) shows the complementary loss on the r=1 line when the cycle mark is specialized. Archive connections: [the Euler/Hamilton quotient audit](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) cautions against identifying compression with reconstruction; [the bad-deletion lift factorization test](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivates giving a real inversion rather than just a guessed dimension; [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) keeps cycle counts typed before combining the weights. No general Hamilton count realization follows.
