# Antipodal witness grid: complete unit and proper-divisor count (S553)

Transfer 1853, [Oracle S553](https://github.com/eliottcassidy2000/math/commit/25f5306d753b793daa6d5ebcb818a562a4433b9e). The archived “reduction to 2^(n−1) transversals” overlooks nonunits and zero residues at composite modulus and also the unbounded lifts of every residue bank. The following is the exact repaired grid theorem.

Let n≥3, M=2n−1 and V be a nonempty positive integer speed bank. Consider all M grid times k/M (including0, which always fails) with target clearance 2/M. Define U(V,M) as the number of unordered unit antipodal pairs {a,−a} in (Z/MZ)^× that neither contain any residue v mod M. Then
N_grid = 2 U(V,M)·1[no v divisible M]
        + Σ_{q|M,1<q<M} φ(q)·1[no v divisible q].
This counts distinct labeled rational times, exactly, not a probability.

To prove it, reduce k/M=a/q with gcd(a,q)=1. When q=M, the strict bad phase residues are 0,±1. Multiplication by a is a permutation, so safe supplied time corresponds to missing unit pair {a^(-1),−a^(-1)} and no M-multiple. Each such pair gives exactly two a's. When 1<q<M, g=M/q≥3 (M odd), so any nonzero phase has distance at least1/q≥3/M>2/M. All φ(q) reduced numerators therefore pass iff no speed is a multiple of q. q=1 is the failed time0. All summands correspond to distinct reduced denominators.

The grid fails everywhere iff both:
* some speed is divisible by M OR every unit antipodal pair is hit;
* for every maximal proper divisor M/p>1 (p prime divisor), some speed is divisible by M/p.
The second condition implies the same for all proper divisors q>1, since each divides some maximal proper divisor. If M is prime this is vacuous. At composite M it is not equivalent to occupying all antipodal pairs.

The general integer target j/M (j≥1) is likewise exact at denominator q: require each nearest phase numerator residue to have size ≥ceil(j/(M/q)); lower-gcd branches can be evaluated directly on units modulo q. The simple count above specializes this at j=2.

## Two exact obstructions to the claimed finite reduction

At M=15, n=8, V={1,2,3,4,5,7,8} covers each of the four *unit* antipodal pairs and includes multiples of3 and5, but misses nonunit pair {6,9}. Every grid time fails nonetheless. At a zero residue, all times k/M fail because that runner has integral phase; a missing pair does not erase this obstruction. These are grid failures, not LRC counterexamples.

Even for a chosen residue transversal, membership in the finite representatives cannot determine the continuous maximum. At n=5, modulus9, the canonical residue bank {1,2,3,4} has optimum1/5; the distinct positive primitive bank {1,2,3,13}, with exactly the same labeled residues, has optimum1/4 by the [complete AP-prefix collar theorem](https://github.com/eliottcassidy2000/each-problem/commit/3ec33e9f52a78af0bcf726b3651dfaf275ecff72). Thus the actual spectrum is not a function of the residue mask. An exhaustive canonical representative check does not cover infinite lifts. No claim here that all failing residue classes evade other grids or continuous times.

Exact replay: all 43,674 nonempty residue subsets for M=5,7,9,11,13,15. For each enumerate every k/M and compare to the divisor formula; zero disagreements. This joins the previous prime-fibre mark test, the cyclic Kneser separation of unit versus subgroup supports, and the AP-prefix proof's actual metric dependence. The repaired witness theorem suffices to prove a strict collar surplus for any bank with N_grid>0; the remaining LRC or spectral-gap conjecture is not reduced to finitely many canonical masks by this theorem.
