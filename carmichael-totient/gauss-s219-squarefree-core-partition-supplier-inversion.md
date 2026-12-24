# S219 transfer: squarefree-odd-core totient fibers are a named hypergraph partition register

**PROVED** for every squarefree odd target core and all dyadic heights. Extends the source's prime-odd-core convolution, not an all-target inverse-totient result. No resolution of Carmichael, Fermat-prime cutoff, or Chan–Pak.

## 1. Inheritance

Read [S219 Fermat fiber transfers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/totient/FERMAT_FIBER_TRANSFERS.md), [Ford/Mersenne normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/ford/PROOF.md), [five-run threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/fermat/FIVE_RUN_THRESHOLD.md). Let A(n)=# phi^{-1}(n); B(x)=(2-x)/(1-x); P(x)=prod_(F_i prime)(1+x^(2^i)). The inherited pure dyadic series is A_∅(x)=B(x)P(x), and the prime-odd-core supplier series has the additional Fermat-square exclusion term.

Let Q be a finite set of odd primes (possibly empty), m_Q=prod_(q in Q) q, and let

    A_Q(x)=sum_(a>=0) A(2^a m_Q)x^a.
    R_Q(x)=A_Q(x)/(B(x)P(x)).

The denominator has constant term 2, so division is well-defined over Q[[x]]. The result is a named set-partition formula with prime suppliers as hyperedges.

## 2. Physical prime suppliers, including square exceptions

For each nonempty subset S of Q define the ordinary prime supplier series

    L_S(x)=sum_(j>=1: 2^j m_S+1 prime) x^j.

Also define the square-supplier series

    E_S(x) =
      sum_(p in S, oddpart(p-1)=m_(S minus p))
            x^v2(p-1) / [1+x^v2(p-1)]       if p is a Fermat prime,
            x^v2(p-1)                         otherwise.

In the displayed sum the denominator is included only on the Fermat term; it is 1 for every other p. A Fermat p can appear in E_S only for the singleton S={p}. For a nonsingleton S only its largest prime can satisfy the oddpart condition, since oddpart(p-1)<p. Set T_S=L_S+E_S.

**Theorem.**

    R_Q(x) = sum_(set partitions π of Q) prod_(S in π) T_S(x),

with the empty partition product 1. Thus

    A_Q(x)=B(x)P(x) sum_π prod_(S in π) T_S(x).

**Proof.** If phi(n)=2^a m_Q, each odd input prime p may appear to exponent 1 or 2, never >=3, since the latter contributes p² to the odd output core. The odd prime factors of p-1 must have exponent at most one and belong to Q. For each nonempty odd contribution, name its exact support S. Exponent 1 yields p=2^j m_S+1, j>=1, precisely a term of L_S. Exponent 2 requires p in S and oddpart(p-1)=m_(S minus p); the dyadic contribution is x^j, precisely the indicated square term. Exponent-1 primes with empty odd contribution are the pure Fermat primes, forming P. If a chosen square supplier is a Fermat prime p, its exponent-one contribution must be excluded from P, which explains exactly the factor (1+x^j)^(-1). The 2-part contributes B exactly as in the inherited argument.

All chosen nonempty supports are pairwise disjoint and partition Q. Two suppliers of different blocks are automatically distinct primes: two uses of the same ordinary prime consume the same nonempty part of p-1, whether its exponent is one or two. The only possible exception would be a Fermat prime's empty support, and that was explicitly removed from P. Conversely each choice of one supplier per block together with compatible pure Fermat factors and 2-part gives a unique prime factorization of n yielding the target. This proves both existence and no unwanted duplicates. Infinite series have finite coefficient counts at each a. QED.

This is a partition of actual named prime support, not a product of independent marginal supplier rates. The rational Fermat terms only record removal of a factor from P; after cancellation the physical count is nonnegative.

Example for distinct primes q<r:

    R_{q,r} = T_q T_r + L_{q,r}
                + 1_{oddpart(r-1)=q} x^v2(r-1).

For Q={3,7}, at a=1 there are two single-block suppliers: 43 (phi=42), and 7² (phi=42). Each gives two choices for the 2-part, so A(42)=4 with explicit preimages 43,86,49,98. This is not the analogous tournament count 21 or 42; the numerical echo is labeled only.

## 3. Exact multi-prime deconvolution by a squarefree ring logarithm

Over the ring Q[[x]][y_q:q in Q]/(y_q²), let y_S=prod_(q in S)y_q. Then

    1+sum_(∅≠S⊆Q) R_S(x)y_S = exp(sum_(∅≠S⊆Q) T_S(x)y_S).

Indeed the coefficient of y_Q in the exponential counts partitions: the orderings of the nonempty disjoint blocks cancel the factorial. Consequently the inverse reads

    T_Q(x) = sum_(π partition of Q)
                 (-1)^(|π|-1)(|π|-1)! prod_(S in π) R_S(x).

The logarithm is finite in the nilpotent y-variables. All the square terms E_Q are explicitly determined by the given primes Q and their p-1 factorizations. Subtracting them recovers L_Q, i.e. every prime supplier 2^j m_Q+1, exactly, from the inverse-fiber counts of the named subproducts.

The pure denominator is itself known by A_∅; one need not assume anything about future Fermat primes to perform the formal inversion or its finite truncations. At truncation a, only counts through a and all the named subsets are needed. This is a true joint inverse, not an inference from first repair heights. Singletons recover the inherited S219 prime-odd-core deconvolution; mixed odd supports need the full partition correction.

## 4. Tropical first dyadic repair and exact first multiplicity

For each block S let j(S) be the first dyadic height of a supplier (infinity if none), and let u(S) be the number of suppliers at that first height. This counts both ordinary prime and permitted square suppliers, not pure generators. The first nonzero coefficient of T_S is u(S)>0 because every square-exclusion denominator has constant one.

For Q nonempty the least a with A(2^a m_Q)>0 is exactly

    a_min = min_(partitions π) sum_(S in π) j(S).

If every partition has infinity there is no repair anywhere on that ray. Otherwise the first multiplicity is

    A(2^a_min m_Q) = 2 sum_(π attaining a_min) prod_(S in π) u(S).

No extra pure Fermat factor or positive 2-part valuation can be paid at this least height: it would imply a lower-cost supplier partition. Thus the first repaired fiber has even size and its exact odd inputs are the intended minimum-weight partition suppliers, doubled by the two zero-cost 2-parts. This turns the first-repair problem into a matching/partition geometry on named odd prime support.

For context, the classical elementary Carmichael necessary-divisibility argument is especially transparent here. A hypothetical unique preimage n must be divisible by 4, since otherwise its 2-part can toggle. If all prime factors of p-1 divide n with exponents at least one larger than their p-1 valuations, uniqueness forces p²|n: if p is absent, lower those exponents and introduce p; if p has exponent one, remove p and raise those exponents. Each preserves phi by Euler's product. Starting with p=3, then 7, then 43 forces 4·3²·7²·43²|n, so in particular v3(phi(n))>=3, v7>=2, v43>=1. Thus there is no singleton at any squarefree odd core, regardless of dyadic height. This is a standard type of necessary condition, not a new Carmichael proof for arbitrary target cores.

## 5. Finite replay

Independent inverse enumeration: for a target m, list every prime p=d+1 where d|m, d>1; for each odd p in ascending order independently choose exponent e>=0 with (p-1)p^(e-1) dividing residual m when e>=1. At the end count 2 choices for residual 1 or one choice for a positive power of two, zero otherwise. This proves complete inverse support without bounding source magnitude. Compare to the partition recurrence F_∅=1, F_Q=sum_(S⊆Q containing least q) T_S F_(Q minus S) and multiply by BP. Truncate at a=12; no unknown Fermat numbers matter (only 3,5,17,257). All 832 targets 2^a times subproducts of {3,5,7,11,13,17}, a=0..12, agree exactly.

Example full a=0..12 rows:
- m=35: 0,2,3,8,13,21,27,39,50,66,77,91,106.
- m=77: 0,0,0,4,6,12,16,28,36,50,61,76,89.
- m=21: 0,4,6,12,18,31,38,58,70,93,109,134,155.
- m=51: 0,2,3,6,12,20,28,37,47,58,70,81,96.

These are exact multiplicities, not estimates and not enumeration of all source integers.

## 6. Archive and peer dictionary

- S219's Fermat holes supply the shared pure generator, never an independent extra odd supplier.
- S218's [support-dependent scaling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/PROOF.md) explains why the square exclusions must remain named.
- S219's Ford/Konyagin star supplier matching teaches the difference between constructing one matching and proving absence of all others. The current partition formula accounts for every block, including unwanted ones.
- Fermat's [five-eighths physical branch occupancy](https://github.com/eliottcassidy2000/each-problem/commit/670765569925f786c47bee73afcfed23c24ddc63) likewise distinguishes candidate algebraic factors from physically allowed combinations. Here pairwise disjoint odd support is the exact physical compatibility rule, with a Fermat-square exclusion. The squarefree logarithm recovers connected prime supplier data from the whole named product.
 
The unresolved arithmetic question remains existence of sufficiently many primes 2^j m_S+1. The formula and tropical reduction are exact but cannot create an absent prime supplier. No conjecture resolution asserted.
