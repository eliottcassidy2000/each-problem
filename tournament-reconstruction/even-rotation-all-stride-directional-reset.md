# Exact all-stride law for directional resets in even tournaments

Extend the [unit-rotation reset theorem](https://github.com/eliottcassidy2000/each-problem/commit/d6edaa538236bb4147723188052c23d3ddfc38ad) to every stride. Let N=2m, let R rotate by one, and let d_k(T) count physical unordered pairs on which T and R^kT disagree. For k≥0 write g=gcd(k,m), h=gcd(k,N), l=m/g, L=N/h, and e=(k/g) mod 2. (For k=0 take the usual gcd with zero.) Then the **full enumerator** is
```
sum_T z^d_k(T) =
 [(1+z)^L+(1-z)^L]^[(m-1)h]
 [(1+z)^l+(-1)^e (1-z)^l]^g.
```
In particular the minimum is 0 if e=0, and g if e=1. The numbers attaining the minimum are respectively 2^((m-1)h+g) and 2^((m-1)h)(2l)^g.

To prove it, take the m−1 nonantipodal short-difference signs. At each difference the rotation by k has h independent cycles of length L, with ordinary wrap. A choice of j changed comparisons gives 2 binom(L,j) binary words precisely for even j. On the antipodal register, the m named edge positions split into g stride cycles of length l. Lifting one circuit to physical positions advances by kl=(k/g)m, so the wrap multiplies the sign by (-1)^e. A set of j changed positions on this signed cycle is attainable iff j has parity e, and then the choice of initial sign gives exactly two words. The two types exhaust all unordered edges. This argument also gives a witness by taking the stated parity-optimal change set on each independent cycle.

## Joint unit/three-step reset

For every m≥3, the minimum d_1(T)+d_3(T) is 4. Moreover the exact number attaining it is m 2^m, *doubled at m=4 and m=5 only*. The m=1,2 exceptions to the minimum claim are excluded here.

Both costs are odd by the enumerator. If d_1=1, its antipodal positive set is one consecutive length-m interval, so d_3=3 for m≥3, with all other signs fixed along rotation. Otherwise d_1≥3; equality in the joint cost requires d_3=1. That in turn requires gcd(3,m)=1, hence 3 invertible modulo 2m. Relabel by the stride-3 order: d_3=1 now means one interval in this new coordinate, and the original unit stride costs min(u,2m−u) where u is the inverse of 3 modulo 2m. This equals 3 exactly when 2m divides 8 or 10, i.e. m=4,5. At those orders the two minimizer families are disjoint and have equal size by relabeling.

Finite cross-check: enumerating all 81,924 antipodal words with marked stride over m=1,…,11 verifies the minimum and exact multiplicity, and checking the joint bank through m=13 confirms the two doubled rungs. No identification with an external phase phenomenon follows.

Three archive lenses: [composable Fourier cells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17236-L17242) motivate multiplying exact orbit factors; [lacunary exact-gap automaton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46808-L46814) keeps the physical stride; [one-tail/residual comparison](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69744-L69750) cautions that a scalar bound misses a named phase. The [marked register atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) likewise distinguishes common marks from weighted pooled reads.
