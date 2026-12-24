# S323 extension: exact prime resource for a native applicability closure

Source [S323 guard closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md). Its squarefree realization uses a prime per closed set. The optimal number is governed by meet-irreducibles, and allowing powers yields a second exact budget.

Let C be a finite family of subsets of [m], closed under intersections and containing [m]. Let I be the poset under inclusion of its proper meet-irreducible closed sets: those that cannot be written as intersection of two strictly larger closed sets. Write k=|I| and w=width(I), taking both zero for the trivial family {[m]}.

## Exact resource theorem

1. Among squarefree positive FRACTRAN denominator lists with exactly applicability family C, the minimum number of distinct primes in the denominators is k.
2. With arbitrary positive denominator exponents, the minimum number of distinct primes is w.
3. The minimum total exponent Ω(lcm_i d_i) (primes counted with multiplicity) is k even without the squarefree restriction. There is a single realization attaining **both** optimal arbitrary prime count w and optimal total exponent k.

This concerns applicability guards only: one may choose numerator one to ensure every fraction reduced. It does not encode transition behavior or solve the halting problem.

### Proof
For any prime p appearing in denominators, put a_p=max_i v_p(d_i). Its threshold sets
```
C_(p,t)={i : v_p(d_i)≤t}, 0≤t<a_p,
```
form a nested chain of closed sets. They are attainable by using p^t and sufficiently high powers of all other denominator primes. At exponent ≥a_p the threshold is the full ground set. Every attainable applicability set is the intersection of one threshold per prime; conversely every intersection of thresholds is attainable (if several from the same chain are specified, use the smallest). Hence these chains generate C by intersections.

Every member of I must occur among the proper threshold sets: it cannot be expressed as an intersection solely of strictly larger closed sets, by repeated application of its binary meet-irreducibility. Consequently the total number of threshold slots ∑a_p≥k, and each prime covers a chain in I. An antichain of size w therefore requires at least w primes; for squarefree denominators each threshold chain has just one slot, so ≥k primes.

Conversely every closed set is the intersection of the meet-irreducibles containing it: induction downward from [m], splitting any non-irreducible proper set into two strictly larger closed sets. By Dilworth's theorem, partition I into w chains. For a chain C_1⊊...⊊C_l use one distinct prime p, assign
```
v_p(d_i) = #{ j : i notin C_j }.
```
The missing indices form an initial segment of chain positions. Thus its thresholds at t=0,...,l−1 are exactly C_(t+1), and at t=l the full set. No exponent exceeds l; because C_l is proper, at least one i is absent from every chain set, so maximum exponent is exactly l. The generated closure is C, with w primes and total exponent ∑l=k. Separating every meet-irreducible into a one-element chain gives the optimal squarefree realization. The trivial family is realized by denominators all one with empty prime set. QED.

## Examples and physical interpretation
- Boolean closure on m guards has m meet-irreducible co-atoms (one omitted guard each), all incomparable: w=k=m. Prime powers cannot save a prime direction.
- Chain closure ∅⊊{1}⊊...⊊[m] has k=m and w=1. Use d_i=p^i (one common prime), with exact initial-segment applicability sets. It costs total exponent m, not one bit or an autonomous finite residue map.
- Fano plane flat closure on seven nonzero F₂³ vectors (including empty, points, lines, full) has seven meet-irreducible lines; each point is intersection of two lines through it. They are incomparable, so both squarefree and arbitrary prime minima are seven. The least divisibility witnesses are the products determined by line nonincidence. This recovers a true seven-channel information constraint, not a coincidence with seven tournament objects.

The width is computable by maximum bipartite matching in the transitive comparability digraph of I. In particular the optimal construction is polynomial in the explicitly listed closure family and its ground set (apart from finding/encoding distinct primes, which is straightforward). With a cap e on maximal prime exponent one additionally needs a chain partition into parts of length≤e; the above proof makes this exactly the minimum capped-prime count. No claim that its optimal tradeoff is just max(w,ceil(k/e)) for arbitrary posets.

Three old connections: S234 ordinal profile inventories (multiplicity versus independent directions); S272 binary Wilson syndrome (kernel versus named coordinates); S321 Fano majority quotient (seven named lines). Euclid's [S18 determinant CRT probe](https://github.com/eliottcassidy2000/each-problem/commit/9c8845a8c3a43e61d9be2682b4583bb467f25469) is a contrast: prime-specific support forces entire named adjacency there, whereas here nesting determines exact prime sharing. This closure compiler preserves only applicability sets; the source's no-autonomous-residue theorem remains in force for genuine denominators.
