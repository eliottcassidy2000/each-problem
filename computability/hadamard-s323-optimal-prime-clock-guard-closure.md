# S323 extension: optimal prime clocks for every guard closure

Source [guard closure and halting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md) realizes every intersection-closed applicability family by one squarefree prime per closed set. The exact resource is much smaller: meet-irreducibles, packed into valuation chains. This is a native finite guard theorem, not an assertion that conditional Fractions or automorphism towers simulate every machine.

## Jointly sharp resource theorem

Let C be a finite family of subsets of [m], closed under intersections and containing [m]. Write I for its proper meet-irreducible sets (a proper closed set is meet-irreducible if it cannot be written as intersection of two strictly larger closed sets), M=|I|, and W=width of the inclusion poset I.

For native divisibility guards d_i, applicability of integer n is D(n)={i:d_i divides n}. Among realizations whose attainable sets are exactly C:
- Minimum number of distinct primes in lcm_i d_i for squarefree denominators is exactly M.
- With arbitrary prime powers, minimum number of primes is exactly W.
- With arbitrary prime powers, minimum total maximal exponent sum sum_p max_i v_p(d_i) is exactly M, and this minimum is attained simultaneously with W primes.

Proof: for each prime p, thresholds C_(p,t)={i:v_p(d_i)<=t} form an increasing chain. Each threshold is itself attainable via an input with p valuation t and all other valuations maximal. Every attainable set is the intersection of one threshold per prime. Thus the threshold chains generate the family under intersection.

Every proper meet-irreducible must occur in their union, because an intersection of strictly larger closed members cannot equal it. Conversely every closed set is the intersection of all meet-irreducibles containing it (finite induction upward, decomposing any non-irreducible proper set). A squarefree prime supplies at most one proper threshold, giving lower bound M; a prime with maximal exponent e supplies at most e distinct proper thresholds, giving total-exponent lower bound M. Every prime chain contains at most one member of any antichain in I, giving lower bound W on distinct primes.

Partition I into W chains by Dilworth's chain theorem (constructively use maximum bipartite matching on strict containment). For a chain I_1⊊...⊊I_l choose one prime p and set e_i=min{j−1:i in I_j}, or l if no I_j contains i. Then C_(p,t)=I_(t+1) for t=0..l−1 and C_(p,l)=[m]. Combining the W primes realizes exactly C and consumes sum l=M total maximal exponent. Squarefree construction is just the singleton-chain partition. Trivial family {top} needs zero primes and all d_i=1. This proves all bounds, not just one encoding with polynomial slack.

Thus the prime versus prime-power optimization is a literal poset width problem. A totally nested ternary information hierarchy uses one valuation clock regardless of its height; an antichain of irreducible guards requires one independent prime per guard. Ferrers chains can be retained exactly without treating different valuations as independent Boolean bits.

## Exact minimal-input and closure gluing

As in the source, minimal integer carrying a closed set C0 is L(C0)=lcm(d_i:i in C0). For closed C0,C1, D(gcd(L(C0),L(C1)))=C0∩C1, and D(lcm(L(C0),L(C1)))=cl(C0∪C1). Minimal witnesses for the meet need not equal the gcd itself for a nonminimal realization. This separates the exact abstract meet operation from the actual integer representative, as in the lattice/gluing work.

## A guard-faithful shield has a principal availability filter

Suppose a new denominator d is required to be applicable solely as a function of the original set D(n), not of excess valuations. Its enabled closed-set family is upward and intersection-closed: use native minimal witnesses for monotonicity and the gcd of any two enabled inputs for intersection. If nonempty it is precisely the principal filter above a unique least closed set K. (All d's are applicable at some positive integer, so it is nonempty in the native unrestricted model.) Conversely every principal filter is realized by d=L(K): d divides n iff K⊂D(n). Thus exact guard-faithful modifications are classified by one closed set each, with no hidden valuation condition.

In particular for a cyclic priority that wishes to repair conflict sets while protecting all originally sourceful sets, a guard-faithful dominant shield completion exists iff the nonempty conflict family is upward-closed within C. Necessity: any shield enabled on a conflict remains enabled on its supersets, which cannot be protected sourceful cases. Sufficiency: use a shield at each inclusion-minimal conflict set, denominator L(K), with all shields dominant and linearly prioritized. Empty input is untouched. The number of shields is jointly sharp: each minimal conflicting set needs one principal generator at or below it, and protection plus minimality force equality. If protection instead applies only to transitive sets, one may cover multiple conflict sets with a single smaller nontransitive closed generator; the exact optimization becomes a cover by those principal filters. This explains why the source's all-subsets triangle shielding is a special case rather than a universal denominator budget.

## Exhaustive closure controls

Enumerated every intersection-closed family containing the ground set for m=1,2,3,4: counts 2,7,61,2480. For each extracted proper meet-irreducibles, a maximum matching chain partition, and regenerated the entire family by intersections of one member or top from each chain. All checks passed. The joint distribution of (M,W) at m=4:
```
{"0,0":1,"1,1":15,"2,1":50,"2,2":55,"3,1":60,"3,2":276,"3,3":64,"4,3":334,"4,2":420,"4,1":24,"5,3":498,"5,2":168,"4,4":25,"5,4":110,"6,4":99,"6,3":192,"7,3":24,"5,5":6,"6,5":24,"6,2":24,"6,6":1,"7,6":4,"7,5":6}
```
For the height-four chain 0<1<3<7<15 in four-bit subset labels, M=4,W=1: four squarefree primes compress to one prime of maximal exponent four, retaining every applicability state exactly. The checks do not enter the structural proof.

Fresh roots [S92c streaming formal-group cycle sieve](https://github.com/eliottcassidy2000/math/commit/5da38a56943d80d1c857ea32cfd8a884c6ab2b36), [S2 spectral flatness versus additive energy scale](https://github.com/eliottcassidy2000/math/commit/7ac798ae2e6a7c1270fd50d9c84f9c69e2103988), [S60 exact gcd-class character factorization](https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064). The peer's [phase-shifted boxcar Smith law](https://github.com/eliottcassidy2000/each-problem/commit/286342c7d5ea822a99341fffa0cb51b42121d9cc) similarly retains physical phase components before counting rank; here independent prime resources are chains in the irreducible guard poset, not the total number of closed sets.
