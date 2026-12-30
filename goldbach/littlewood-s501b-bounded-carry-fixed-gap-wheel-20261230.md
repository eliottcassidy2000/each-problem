# S501b: bounded genuine carry cost survives every finite prime wheel

Source [S501b additive-basis proof currency](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59190-L59198) and [S495's sharp literal carry-free cone](https://github.com/eliottcassidy2000/each-problem/commit/fce23d20be10d0c50f78b5682dfcbc21d3dd3c92). The previous theorem shows that an unbounded fixed-gap ray cannot remain completely carry-free. Does actual carry count have to grow? Not on arithmetic progressions surviving any *fixed* local prime wheel.

Use Fibonacci numbers F_2=1,F_3=2. Define normalization operations on a finite digit multiset:
* F_i+F_(i+1)→F_(i+2);
* 2F_i→F_(i+1)+F_(i−2) for i≥4;
* 2F_2→F_3, 2F_3→F_4+F_2.
Each preserves the sum and strictly increases the lexicographic multiplicity vector read from highest index down. At fixed integer sum only finitely many multisets exist, so repeated normalization ends at a disjoint nonadjacent support, the unique Zeckendorf form. This supplies a finite literal operation count, without assuming the shortest sequence is unique.

## Fixed-gap wheel-admissible bounded sequences

Fix any positive even gap D and any finite squarefree prime wheel W (include 2 if needed). For each prime p|W pick a residue a not equal to 0 or −D. This is possible because D is even and each odd prime has at least three residues. CRT gives positive a_0 with gcd(a_0(a_0+D),W)=1; put b_0=a_0+D. Let C be the length of any normalization of the finite overlay for a_0+b_0.

Fibonacci pair recurrence modulo W is invertible and periodic, so F_k is divisible by W whenever k is a sufficiently large positive multiple of its period. Choose those k also sufficiently large that the supports of a_0,b_0 and their normalization intermediates all lie strictly below k−3. Now form
    a_k=F_k+a_0, b_k=F_k+b_0.
Both summands are canonical using one added common high digit, their gap is D, and both are units modulo W at every such k. Normalize the common high digit using 2F_k=F_(k+1)+F_(k−2) and the lower fixed overlay in C operations. Final high indices k+1,k−2 are nonadjacent and separate from the lower canonical support. Hence there is a literal normalization of at most C+1 operations, uniformly for arbitrarily large k. The S495 cone ensures the minimum is not zero at sufficiently large k.

This refutes a lower bound on carry count tending to infinity that rests only on the fixed gap and an arbitrary fixed collection of local prime-sieve conditions. It does not exhibit infinitely many primes: the chosen unit conditions are finite, and compositeness at new primes remains entirely possible.

## Sharp special even-atom counterlane

Take D=2, a_0=1,b_0=3, k a large multiple of3. Then both a_k,b_k are odd, and their low supports {F_2},{F_4} are already disjoint independent. Exactly ONE operation suffices, the high duplicate carry. This particular pair need not survive the 3-wheel, but the preceding general CRT construction handles every fixed prime wheel with a finite, possibly larger bound. In particular parity alone cannot force growing carry cost.

For a separate lower bound, let J be the number of overlapped indices in the initial binary supports. At each normalization step at most two indices with multiplicity≥2 cease to have multiplicity≥2: only consumed digit positions can decrease. Since the final normal form has none, every sequence needs at least ceil(J/2) operations. Thus the support overlap is a meaningful lower register, unlike the gap alone. The construction above deliberately puts the unbounded height in one common digit, not in unbounded overlap.

Archive connections: [aggregate colored Zeckendorf wheel](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) proves fixed-modulus mixing, [pair forbidden cone](https://github.com/eliottcassidy2000/each-problem/commit/fce23d20be10d0c50f78b5682dfcbc21d3dd3c92) proves zero carry impossible at fixed unbounded gap, [true named upper bridge choices](https://github.com/eliottcassidy2000/each-problem/commit/70e479795f0799e0d8d39bff75e8dfe62535ba50) illustrate that a local arithmetic bank must retain the relevant marks. This is a literal obstruction to a candidate proof strategy, not a proof about actual prime-pair carry counts or the twin prime conjecture.
