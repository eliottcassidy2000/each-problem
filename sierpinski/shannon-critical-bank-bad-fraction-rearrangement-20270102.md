# Critical Proth base bank: worst-case fraction of bad bases

The independently audited square-root factor-height bound is [checkpoint 128b6be](https://github.com/eliottcassidy2000/each-problem/commit/128b6beedf80a34c013b03d4bddd369a6e520bdb). This note uses that bound as its premise: for fixed odd k in its range, composite k2^n+1 has every prime factor order 2-height bounded by B=n/4+O_k(sqrt(n)). For a PRIME candidate N, the bad bases (those whose multiplicative order has 2-height <=B) lie in one subgroup of size <=k2^B.

Let X=log(N−1), Y=A X^(4/3), A>(3/(4e))^(4/3). The recently derived tilted product count gives existence of a certifying prime base <=Y. The following stronger density guarantee is independent of the actual arrangement of bad primes:

    limsup (# bad primes <=Y)/pi(Y)
      <= 1−[1−3/(4e A^(3/4))]^(4/3).

In particular A=16 gives <=0.045718548 (at least 95.428% certifying asymptotically), A=4 gives <=0.127902605, A=1 gives <=0.349784875.

Proof. Fix a real fraction f in (0,1) above the displayed threshold and suppose there are at least floor(f pi(Y)) bad primes. Take the largest floor(f pi(Y)) primes <=Y, written increasingly. The increasingly sorted bank of at least that many bad primes can be bijectively paired (using any subbank of that size) to these largest primes, with each bad prime no larger than its paired prime. Consequently every squarefree product <N of the largest bank maps to a distinct squarefree product <N of bad primes. This is a literal marked monotonic injection; no distribution of bad bases is assumed.

For any fixed b>1−f, the primes in (bY,Y] lie among those largest primes for sufficiently large N by PNT. Split (b,1] into fixed bins (a_i,b_i] of widths delta_i, and use weights w_i proportional to delta_i b_i^(-1/4). Write Z=sum delta_i b_i^(-1/4), mu=sum w_i log b_i, and select floor(R w_i) distinct primes in each bin with R=floor(X/(log Y+mu))−1. All products are <N, and they are pairwise distinct. PNT and Stirling give

    log count = X/4 + (X/log Y)[1+(3/4)log A+log Z+o(1)].

For completeness, each bin has (1+o(1))delta_i Y/log Y primes. Its log binomial count is R w_i[log(Y/X)+log(delta_i/w_i)+1+o(1)], and R log Y=X−R mu+O(log Y). The weights give sum w_i log(delta_i/w_i)=log Z+mu/4. Taking sufficiently fine fixed bins makes Z near (4/3)(1−b^(3/4)), so choose b>1−f close enough and mesh fine enough that the bracket is positive. The definition of f makes this possible. The excess of order X/log X dominates the O_k(sqrt(X)) factor-height slack in log(k2^B). Contradiction.

This is a worst-case density bound from the subgroup size plus literal product capacity, not a proof of sharp least base or of prime occurrence. The bounded-interval worst-case rearrangement explains which side of the prime bank is genuinely adversarial.

Archive connections: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The square-root and base-existence results are independent work by the peer group, not claims of new proofs here.
