# C102: exact five-atom repair radius of the Chan–Pak address monoid

Read receipt: owner-supplied conversation F0D0483V8P9, FNV-1a d581282c, 1,147,554 UTF-16 code units; chunk C102 [1014508,1026431) read in full. The source discusses the 7→21→63 finite-field subgroup chain, 32-square fractal, aliquot square-sum mediator, Fermat norm-one circles and the distinction between a primitive prime and a primitive prime-power phase. We make the address arithmetic into a bounded *relation* theorem, not a tournament counting theorem.

## Theorem

Let A be the multiplicative monoid of positive odd integers excluding 7 and 21. Its atoms are all odd primes except 7, plus 49,343,63 and 7p for each prime p other than 2,3,7. The catenary degree of A is exactly 5, its elasticity is 5/2, and its union of successive factorization-length gaps is {1,2,3}.

Here the distance of two factorization multisets is the larger number of factors left on either side after removing their common multiset. The catenary degree is the least bound on each consecutive distance in a chain joining every pair of equal-product factorizations. Elasticity is the supremum (over nonunits) of longest/shortest lengths, and the gap set collects differences between consecutive lengths for each integer.

Proof of atom list: A is multiplicatively closed, since a product of two admitted nonunits cannot be either 7 or 21. Every admitted odd integer with no 7 is a product of admitted primes. With exactly one 7, strip all extra primes from either the block 63 or from 7p (p≠3,7); those blocks are irreducible. With two or three copies of 7, strip the remaining primes, yielding 49 or 343. With four or more copies split off 49, leaving at least two 7s. Inspection of divisors shows the listed blocks cannot split into admitted nonunits.

Write X=49, Y=343, Z=63, W_p=7p; unadorned p and 3 denote prime atoms. Use the following relation bank, always with p,q≠2,3,7:
```
Z Z       = X 3^4
Z W_p     = X 3^2 p
W_p W_q   = X p q
X Z       = Y 3^2
Y Z       = X^2 3^2
X W_p     = Y p
Y W_p     = X^2 p
Y^2       = X^3
W_p q     = W_q p
Z p       = W_p 3^2
```
All moves have at most five atoms on either side and change length by at most three. If a=v_7(N)≥2, use the first three moves to pair off mixed 7-atoms until at most one remains. If one remains, there must be a pure X or Y (otherwise a=1). Absorb the last mixed atom by one of the next four moves. Finally replace pairs Y by triples X. The resulting pure-seven factorization is canonical: the Y exponent is a mod 2 and the X exponent is (a−3(a mod 2))/2. Every other prime is now separate. If a=1, the last two moves connect all possible allocations of the sole 7 to a canonical block, chosen from the available mixed atoms; if any W_p is available choose the smallest p, otherwise use Z. The residual prime factors are uniquely determined. With a=0 nothing needs changing. This proves the global relation bank (not merely finite-degree evidence) and gives catenary degree ≤5.

At N=63^2 only Z^2 and X·3^4 occur; a mixed Z used alone leaves one unpaired 7, so there are no intervening factorizations. Their distance is 5 and length gap is 3, sharp. Any chain using steps of length difference ≤3 must cross every consecutive length gap with a step at least that gap, giving the upper bound on gaps. Gap 1 occurs at 7^6=X^3=Y^2, whose only lengths are 2,3. Gap 2 occurs at 7²·3²·5, with only X·3²·5 or Z·W_5 (lengths 4,2).

For elasticity give every 7 in the prime valuation vector weight 1/2 and all other primes weight 1. Every atom has weight in [1,5/2]. If N has total weight w and any factorization length L, then w/(5/2)≤L≤w. Thus elasticity ≤5/2; N=63² attains it.

For an exact length ledger with a=v7, b=v3, c=Σ_{p≠3,7}v_p(N), choose mixed counts z,w with 0≤z≤min(a,floor(b/2)), 0≤w≤min(c,a−z). Set r=a−z−w. For every integer h satisfying 2h≤r≤3h the possible length is b+c+h−z: take y=r−2h, x=3h−r and allocate w mixed 7p blocks against c available primes, with all leftover primes as single atoms. This union over z,w,h gives every length, including gaps, without deciding the individual prime labels. It also identifies the exact role of the 63/64 boundary: the atom 63 has maximum weighted cost 5/2, and its first square has the maximal local repair size.

## Exact replay
Independently enumerate nonnegative factorizations in prime exponents (7,3,5,11) using atom vectors
`[(0,1,0,0),(0,0,1,0),(0,0,0,1),(2,0,0,0),(3,0,0,0),(1,2,0,0),(1,0,1,0),(1,0,0,1)]`.
For a,b=0..9 and c,d=0..3, depth-first enumerate multiplicities in that fixed order, subtracting each admissible multiple and retaining zero residual. For every nonempty fiber BFS the graph with an edge when multiset distance≤5; independently check 2 max length ≤5 min length. 1,598 admitted exponent vectors (including the unit), 19,376 factorizations, 32,506 distance comparisons in BFS, all connected; observed gaps exactly {1,2,3}. The only excluded exponents in that box are 7,21. At (2,4,0,0) the two factorization vectors are (0,0,0,0,0,2,0,0) and (4,0,0,1,0,0,0,0), distance 5.

## Boundary of application
Ordinal sum of tournaments multiplies their Hamilton-path counts; hence proving realization of the atoms would prove realization of the entire admitted address monoid (and a nonrealizability proof of 7,21 is separate). The relation bank gives exact arithmetic equality between alternate expressions; it does not assert isomorphism of tournament realizers, that each atom is realized, or that a bounded graph edit transports one expression to another. C102's cyclic finite-field chain supplies a phase carrier, not that missing realization. The Fermat tower endpoint and four-exponential conjecture are separate; the address theorem does not settle them. The source's next Pell example (v,w)=(17,12) gives (145,20880,20736), as stated. The dyadic uniqueness proof uses gcd(u,2u+1)=1 and positive consecutive powers (2,4).

The finite move bank is an analogue, not a deduction, of [Cauchy's switch/SCC wall criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605) and Hadamard's order-nine minimal forbidden census: a local finite bank only supplies an all-order certificate when a normal-form reduction is proved. For A that reduction is explicit; the wall criterion still needs the comparable reduction. Archive mechanisms: [dyadic aliquot isometry](https://github.com/eliottcassidy2000/math/commit/a646ed3273387c8ce38b013879e201ec55c37b74), [odd prime-power phase descent](https://github.com/eliottcassidy2000/math/commit/b56bc1c911bb50c4b881cc278d23569aaa403328), [finite forbidden multiset bound](https://github.com/eliottcassidy2000/math/commit/163f6880dd4007fb4a4a9e546ce7f8af8c014de4). 
