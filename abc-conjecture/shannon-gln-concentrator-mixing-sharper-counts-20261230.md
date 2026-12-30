# GLn diagonal argument: sharper collision bank and two-set permutation mixing

2026-12-30 Shannon. Pinned source revision 9924a353b78b2920c20fdf585ae0e302d6206451, first three bytewise lexicographic Lean modules (after the earlier dependency-priority passes):
- [AbcConjecture/Foundations/DiagonalArgument.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument.lean): top theorem noRingIdentity invokes diagonal with RatedClass hypotheses; no independent verification of those dependencies here.
- [Boxes/Concentrator.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Concentrator.lean): collision counting, expander hash family, iterative peeling, named time/bucket owner and Boolean network construction.
- [Boxes/Cycles.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/Cycles.lean): permutation avoidance, mixing bank, minimum label and forward/backward distance per cycle, two involution split, exact pair-check predicate.

All three actual source modules read fully; new improvements are ordinary mathematical proofs of combinatorial statements, not a Lean patch or proof of abc.

## 1. Replace 256a buckets by 114a

For a finite domain J of size N≤2^i a and a≥1, take i+4 independent random maps to B=114a buckets. For a subset A of t≤a inputs, a collision means another member of A has the same bucket; same definition as the source col. A map fails if more than t/2 inputs collide. In each occupied bucket keep one representative. Among colliding members there are at least half as many nonrepresentatives, so failure guarantees at least u=floor(t/4)+1 removable inputs, each sharing its bucket with a retained member outside them.

Choose these u inputs, then choose one retained partner each. Uniform independent target values give probability ≤B^(−u), hence
P_bad(A) ≤ binom(t,u) ((t−u)/B)^u.
The source's col_cnt uses 2^t t^u instead. Use the literal binomial bound binom(t,u) ≤ (4/3)^t 3^u from (1+1/3)^t. Put ρ=t/a. Since t−u<3t/4 and u>t/4,
P_bad(A) ≤ [(4/3) (9ρ/(4·114))^(1/4)]^t ≤ (1/2)^t ρ^(t/4).
The last inequality is exact: (4/3)^4·9/(4·114)=64/(9·114)<1/16. Empty subsets never fail.

Union over t and subsets using binom(N,t)≤(eN/t)^t < (3·2^i/ρ)^t:
P(some A fails all i+4 maps) ≤ Σ_{t=1}^a [(3/16) ρ^(i/4)]^t ≤3/13<1.
So there is a bank of i+4 hashes to 114a buckets, any subset of size at most a losing at least half of its colliding candidates in one of the maps. More exactly at least half the inputs are isolated under that map. The source uses cyclic application and monotonicity of the surviving collision set; the same argument now returns every active input to a distinct disappearance-phase/bucket slot among at most 114(i+4)a slots. No collision-free claim for one universal single hash. The reduction to the source's exact Boolean network gate count needs a separate Lean-style recheck; this theorem only improves its combinatorial bucket interface. The distinction from an unmarked scalar collision bound is the named first disappearance.

## 2. Replace 2Q² permutations by O(Q log Q)

The source's mixing lemma asks for a list of permutations of N points so that if |A|,|B|>N/Q, at least one sends some member of A into B. For Q>1 (Q=1 has no qualifying subsets; N=0 vacuous), it is enough to test A,B at size t=floor(N/Q)+1. For any pair, a uniform permutation misses with probability
(N−t)_t/(N)_t ≤ (1−t/N)^t ≤ exp(−t²/N),
where (x)_t is the falling factorial (zero when too few available). This is the actual source avoid bound.

Choose D=ceil(2Q(1+log Q)) independent permutations. The probability of any failure is at most
binom(N,t)^2 exp(−D t²/N)
≤ exp[2t log(eN/t)−D t²/N] < 1,
because N/t<Q and t/N>1/Q. Hence a bank of D suffices, independent of N, replacing 2Q² by quasilinear count. For small Q use whichever bound is smaller. This is an existential bank, not an efficient deterministic construction; finite brute-force search is possible when N,Q supplied. The exact pair-check/two involution cycle labeling part of Cycles is untouched.

Arithmetic analogy: the prior [named primitive cube budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-independent-swap-join-cubes-primitive-ternary-budget.md), [Berggren ternary collar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/berggren-growing-ternary-collar-primitive-row-count.md), and [Zeckendorf/Ferrers marked split](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) distinguish a finite named carrier from an unmarked bound. For Collatz's thin birth ledger the concentrator can compress a *supplied* finite suspect set while keeping owners, but doesn't certify which physical births occur or create actual joins. The [capped-tree density](https://github.com/eliottcassidy2000/each-problem/commit/e9e8cf3ded5fcc4c7ef34f1c467f61d8e3930e97) shows why an arbitrary finite phase compression alone cannot prove convergence. These are exact improvements to source combinatorics, not a validation of the global abc argument.
