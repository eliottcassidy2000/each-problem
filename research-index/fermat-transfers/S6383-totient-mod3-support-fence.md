# S6383: A mod-three refinement of the totient support fence

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conjectures_io_pentagon_satellites_totient_support_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Let a=φ(n)=2^v u, u odd. The source bounds n/a via candidate factors p−1=2^k d with d|u,k≥1, using the Fermat d=1 product ≤2 and prime 2 contribution ≤2. Retain the fact that p>3 cannot be divisible by 3. For d>1 divisible by 3, all k pass this test; for d≡1 mod3 only even k can pass; for d≡2 only odd k can pass (2≡−1 mod3). Define W_v(d)=∑_{1≤k≤v, 2^k d≠−1 mod3}2^(−k). Then the exact valid bound
n/a ≤4 exp(∑_{d|u,d>1} W_v(d)/d)
follows from log(1+x)≤x and each actual odd prime appearing in this candidate list. The infinite k weights are 1,1/3,2/3 in those three classes. In particular if 3∤u,
n/a ≤4 exp((2/3)(σ_-1(u)−1)),
strictly improving the source's all-smooth support bound for every nontrivial such u. This also generalizes to any fixed set of screening primes ℓ: retain 2^k d≠−1 modℓ except when candidate p is exactly ℓ. The candidate sieve weights are computable from the multiplicative orders of 2 at those primes; independent congruence costs must be intersected, not multiplied. This is a necessary bound on every preimage, not proof of Erdős 51 or a lower-bound construction.
