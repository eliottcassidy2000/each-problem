# Factorial prime-atom census and the equivariant trace-kernel seam

Corpus revisit 131, previously missing chunk103 lines39009–39412: elliptic-curve trace correction 5I−J, conditional Tate–Shafarevich realization, factorial triangular cuts, abc finiteness, and parity/interaction information. Two exact results price the marked integral resources before forgetting their structure. They do not assume the cited BSD/abc manuscripts or a psychological interpretation.

## I. The sharp prime-atom count for fractional factorial height

Let P_n=2n!. Its prime atoms are p^(v_p(P_n)), one for each p≤n. For fixed 0<α<1, write b_n(α) for the least number of distinct atoms whose product is at least P_n^α. Then, unconditionally,

    b_n(α) ~ e^(γ−α) n^α/(α log n),

where γ is Euler's constant. In particular each shore of any hypothetical arbitrarily large triangular-factorial solution has at least

    (2 e^(γ−1/2)+o(1)) sqrt(n)/log n

distinct prime atoms. This excludes bounded-size cuts and all smaller o(sqrt(n)/log n) shores at large n. It does not prove absence of balanced cuts.

### Proof

Let w_p=v_p(P_n)log p. For all primes p≤n,

    w_p ≤ n log p/(p−1) + 1[p=2]log 2.

The function log p/(p−1) is strictly decreasing for p≥2, so any selection of b atoms has weight at most n times the sum of the first b such prices plus log2. For the initial prime segment p≤y=O(n^α), Legendre's exact valuation and floor error show

    Σ_{p≤y} w_p = n Σ_{p≤y} log p/(p−1) + O(π(y) log n) + O(1).

The omitted geometric tails in the valuations also cost O(log p) per prime, included here. Because α<1, the full error is o(n).

We use the unconditional classical estimate

    Σ_{p≤y} log p/(p−1) = log y − γ + o(1).

For clarity, this follows from the quantitative prime number theorem (e.g. [explicit PNT error estimates, arXiv:2204.01980](https://arxiv.org/abs/2204.01980)). Partial summation of ψ(y)=y+O(y exp(−c sqrt(log y)) times a fixed log power) gives A(y)=Σ_{k≤y}Λ(k)/k=log y+C+o(1), since the normalized error integral converges. Abel integration at s=1+t yields −ζ'(1+t)/ζ(1+t)=1/t+C+o(1); the Laurent expansion ζ(1+t)=1/t+γ+O(t) identifies C=−γ. Adding back powers p^j>y, p≤y, j≥2 changes the sum by o(1): primes p>sqrt(y) contribute O(Σ_{m>sqrt y}log m/m²), and smaller primes contribute at most O(Σ_{p≤sqrt y}log p/y)=O(log y/sqrt y). This proves the estimate with the specific constant.

Stirling gives α log P_n=α n log n−α n+O(log n). Fix any positive ε. At y=(e^(γ−α)−ε)n^α (choose ε smaller than the constant), even the largest-price upper bound for π(y) atoms is strictly less than that height for sufficiently large n. At y=(e^(γ−α)+ε)n^α the initial segment itself exceeds the threshold. Thus b_n is sandwiched between these prime counts; π(y)~y/log y gives the claimed asymptotic, by letting ε→0.

If u(u+1)=P_n, both u and u+1 have log height (log P_n)/2+o(1). The same strict fixed-ε sandwich gives the lower bound for both shores. They are coprime, so each entire prime atom belongs to exactly one of them. The bound is a sharp relaxed height threshold, not a claim that the optimal atom set is a neighbor cut or that the smallest primes necessarily maximize the exact finite weights. It actually prices any fixed fraction α rather than only the factorial-triangular square-root boundary.

Numerical sanity controls via prime sieve and floating log sorting: at n=100,1000,10000,100000,1000000, relaxed half-height minimum counts are respectively 4,10,26,66,175; the asymptotic estimate is approximately 4.69,9.89,23.46,59.34,156.39. These are not an exact finite exclusion sieve.

The earlier [triangular-factorials proof intake](https://github.com/eliottcassidy2000/proven-conjectures/blob/main/triangular-factorials/REVIEW.md) contains a complete deduction *from Hotta's cited cyclic height theorem*, including n≥32768 exclusion and exact finite sieve. Its imported theorem dependency review is pending; this result is unconditional but does not supply that missing height theorem.

## II. Integral trace correction changes when the coordinates must be Galois-equivariant

For any abelian group M and n≥2, the split-coordinate sum-zero group A=ker(M^n→M) has

    A/(n I−J)M^n ≅ (M/nM)^(n−2).

Proof: the sum map on integers is split by a marked coordinate. In the basis e_i−e_n of the trace-zero lattice, the relations of n I−J are one all-ones relation and n times every basis vector (subtract the column for e_n). Thus integral Smith factors are 1 and n repeated n−2; tensor/right-exactness or the same relations on M prove the assertion, even with torsion. Restricting the input instead to A gives nA, and quotient (M/nM)^(n−1). This one-line difference must not be forgotten.

Now suppose a group G of order n acts on a finite-rank free abelian lattice M. For example, M can be the free Mordell–Weil lattice of a Galois extension after removing torsion; no particular elliptic curve rank is asserted. The G-equivariant tuples (g m) have trace given by the group norm N=Σ_g g. Let K=ker N, F=M^G, U=NM (so nF⊂U⊂F). The equivariant trace-correction quotient is

    Q=K/(n−N)M.

It is not generally the split-coordinate quotient. Exact sequence:

    0 → U/nF → K/nK → Q → 0.

Map N m modulo nF to n m−N m modulo nK. A change by an element of K adds nK, and a change by nF comes from a fixed element of M, so the map is well defined. If n m−N m=n k with k∈K, then n(m−k)=N m lies in F, so torsion-free M implies m−k∈F, and N m∈nF. This proves injectivity; the image is exactly (n−N)M/nK. The rest is the definition of Q.

Let k=rank K, f=rank F, and d_1|...|d_f|n be the Smith factors for U⊂F. Let t count d_i<n. Then

    Q ≅ (Z/n)^(k−t) ⊕ ⊕_(i:d_i<n) Z/d_i.

Indeed U/nF has factors n/d_i; an embedding into K/nK=(Z/n)^k forces t≤k (choose a prime dividing the last nontrivial factor, which divides all preceding ones). Lift the image subgroup to the intermediate lattice between nZ^k and Z^k; Smith diagonalization identifies its quotient by nZ^k, hence its own diagonal factors, yielding the displayed quotient. This is a complete abstract-group description in terms of the actual norm lattice, not a canonical splitting under further Galois actions.

For n=p prime, Q is elementary p with dimension k−f+dim_Fp(F/U). Illustrations:
- trivial rank-r action: K=0, U=nF, Q=0;
- regular module Z[G]: k=n−1, U=F, Q=(Z/n)^(n−2);
- prime cyclotomic module Z[ζ_p] with generator multiplying by ζ_p: F=0, K has rank p−1, Q=(Z/p)^(p−1).

Thus if the corpus's rank-one elliptic point lattice really has E(H)=E(Q)=ZP, the split H-coordinate quotient gives C5^3, while imposing the actual Galois-equivariant tuple condition yields no trace-zero free lattice at all. This is not a contradiction: these are different domains. It is also not the Sha group, which requires a local-global cohomology calculation. The claimed realization manuscript was not used or verified here.

## Archive and peer connections

- [Frey–Ferrers parity](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/cullen_woodall_abc_overlap_20261207/FREY-FERRERS-PARITY.md): keep the actual prime/carry boundary separate from a signed scalar; the fractional height count measures a genuinely growing prime bank.
- [Petersen K6 cut lattice / K5 complement](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/petersen-k6-cut-lattice-k5-orthogonal-complement.md): rational projections and integral quotients differ.
- [Tournaments and even graphs](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/tournaments-and-even-graphs.md): quotient parity versus named physical coordinates.
- [Peer norm-defect projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) tracks the norm image on cyclic homology; our sequence is a distinct trace correction of an arbitrary free representation, exact at all n.
- [Littlewood's lattice phase-bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/ebbd000d488e237b72150cf9c542dfc93724ae5b) retains literal radial modes instead of scalar estimates; analogous here, the height count is not a full signed cut and the split-coordinate group does not determine the equivariant group.

Open next: impose additional prime-valuation constraints on the actual adjacent cut rather than using only fractional height; determine the actual norm lattice in nontrivial arithmetic trace-kernel examples. Neither unrestricted factorial-triangular exclusion nor BSD, Hardy, or Collatz is proved by these observations.
