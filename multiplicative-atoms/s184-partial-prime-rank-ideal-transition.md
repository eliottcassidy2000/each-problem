# Exact atoms and the general rank-K prime-hole crossover (S184 extension)

Source [S184 infinite-hole atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md) gives all-rank holes and arbitrary prime holes K=1 separately. Here unify them with a new two-parameter transition.

Choose any set P0 of primes, and integer K>=1. Define H to contain every n supported entirely on P0 with 1<=Ω(n)<=K, and no others. For retained composite n let a count prime factors from P0 with multiplicity, b count those from its complement.

Weak artificial atoms are exactly:
- b=0 and K+1<=a<=2K+1;
- b=1 and 1<=a<=K.
Proof: for b=0 use S184's all-rank-hole classification within that prime support. For b=1 every proper split has one factor without the outside prime. If a<=K that factor is a hole. If a>=K+1 choose K+1 inside factors for a retained factor and leave the outside prime in the other. For b>=2 split the outside factors between both factors, so both are retained.

Strict artificial atoms are the weak list, minus p^2 for p in P0 when K=1, plus p^(2K+2) for each p in P0. The all-inside case is inherited. In b=1 case any retained split has distinct factors since exactly one bears an outside prime. In b>=2 if b>=3, unequal outside multiplicities give a strict retained split. If b=2 and a>=1, put all inside factors with one outside factor; the Ω counts differ. If b=2,a=0, distinct outside primes give a strict split, and equal outside primes have empty ambient strict fibre so are excluded by definition. These exhaust all cases.

For s>1 put Q_j(s)=Σ_(Ω(n)=j, primes(n)⊂P0)n^-s with Q_0=1, Q=Q_1, P(s) full prime zeta. The exact disjoint-support series are
    D_W=(P-Q) Σ_(a=1..K)Q_a + Σ_(a=K+1..2K+1)Q_a,
    D_T=D_W-[K=1]Q(2s)+Q((2K+2)s).
No products are double counted: the mixed part contains exactly one outside prime factor, and each n has a unique such prime.

Assume Q(s)~c L^α, L=log(1/(s-1)), c>0, 0<α<=1. S184's Euler product gives fixed j, Q_j~Q^j/j!, using that Q(rs) bounded for r>=2. Thus for α<1, P−Q~L, mixed leading order c^K/K! L^(1+Kα), pure leading order c^(2K+1)/(2K+1)! L^((2K+1)α). At α=1 the pure term dominates even if P−Q is small. The strict correction stays bounded. Therefore the sharp crossover for both series is α=1/(K+1):
- below crossover: D~c^K/K! L^(1+Kα);
- exactly at crossover: D~(c^K/K!+c^(2K+1)/(2K+1)!) L^((2K+1)/(K+1));
- above crossover: D~c^(2K+1)/(2K+1)! L^((2K+1)α).
When α=0 and Q tends to finite c>0, the leading term instead is L Σ_(a=1..K)Q_a(1), finite and positive by convergence and the Euler product; one cannot replace it by the large-Q leading approximation.

For K=1 recover the original half-power transition. For K=2 the threshold is 1/3 (mixed two-factor vs pure five-factor bank); for K=3 it is 1/4. This is a conditional prime-profile statement, not a construction of prime subsets with specified α. S160 factorizations, the p^2qr divisor-board complement, and S177 private valuation peaks all become support-sensitive rather than just total-degree-sensitive here. No unconditional prime-distribution or spectrum inference is made.
