# S71o: exact multiplicativity criterion for arbitrary lexicographic tournaments

Actual [S71o source](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) read, including script, output, log, hypotheses and messages. Its lex product test fails for 3-cycle outer with three 2-chains (45 vs3) but its final print statement erroneously says multiplicative. Here is an exact all-order criterion, also correcting the archive's shorthand that ONLY transitive outers give multiplicativity.

Let outer tournament T have nonempty substituted blocks B_i and lexicographic product L. Then
```
H(L) ≥ H(T) ∏_i H(B_i),
equality iff every vertex of T lying in a nontrivial strong component has |B_i|=1.
```

Proof. The displayed product counts exactly the paths in which each block is visited in one contiguous run: choose an outer Hamilton path and independent inner Hamilton paths. Strong components of the outer tournament are totally ordered, with every arc from earlier to later components. Consequently every full path in L traverses the expanded components in that order, and the Hamilton count factors over them. The same factorization holds for H(T), so it suffices to treat a single component. For singleton component, equality automatic for arbitrary B_i. For a nontrivial strong component, if all blocks singleton equality automatic. Otherwise choose i with |B_i|≥2. A strong tournament has a directed Hamilton cycle (Camion's classical theorem); rotate it to start at i. Choose an ordered two-path spanning cover of B_i (at least one exists by splitting a Hamilton path at an internal cut), start with its first path, follow the cycle through every other block using any Hamilton path in that block, and finish with its second path in B_i. This is a literal additional Hamilton path, since it visits B_i twice. Thus strict inequality.

More quantitatively, for strong outer T with c(T) directed Hamilton cycles up to rotation and R_i(2) ordered two-path spanning cover counts, the paths just constructed are disjoint for distinct repeated blocks, cycles and chosen inner covers:
```
H(L) − H(T)∏H(B_i) ≥ c(T) Σ_i R_i(2) ∏_(j≠i) H(B_j).
```
Take R_i(2)=0 for singleton blocks. For 3-cycle outer with only one nonsingleton transitive r-block, the right side is 2^r−2; in this case it is exact because both singleton blocks can be visited only once, so the nonsingleton block is visited at most twice. H=2^r+1, the familiar Fermat-tail constructor. Equality for a nontransitive outer can still occur when all cyclic-component blocks are singleton; arbitrary transitive-layer blocks do not affect the criterion.

Other archive corrections: the signed Walsh path forest formula 2^r(n−s)!/2^(n−1) is a separate expansion from the binary Möbius coefficients already falsified in S71n. The start-count M[a,*] alone is not antisymmetric under converse; its difference with the end-count is. The complement quotient of the finite Boolean vertex set has 2^(m−1) points, not the full manifold RP^(m−1) (the latter is the antipodal quotient of the cubical boundary, if that continuous realization is supplied). No complexity optimality of subset DP, geometric morphism among all listed dualities, or general Chan–Pak surjectivity is inferred.
