# Opus Nov 9 S87 extension: finite prime-factor lanes for bases 4–8 and exact base-4 irreducibles

Source [Opus S87 ternary lane reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3340-from-opus-2026-11-09-opus-2026-11-09-s87-ternary-c.md), plus [KPS S18 small-gap table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/README.md). The latter verifies the candidate gap sets through alpha-sum 30,000 for bases4–8. We give an exact all-order arithmetic lane reduction for the **candidate** spectra, not a proof these candidate spectra are correct.

Let U_b be the multiplicative monoid of positive integers ≡1 mod b. A standard atom is an irreducible of U_b, equivalently a minimal product-one sequence of prime residue classes in the finite abelian group (Z/bZ)^×. If F is a finite set of standard atoms, then M=U_b\F is closed under multiplication since a standard atom has no nontrivial U_b-factorization. Each standard atom outside F remains irreducible in M.

**General removed-atom lemma.** An element of M is irreducible iff *every* factorization into standard atoms has length one, or length two with at least one member in F, or length three with every member in F (these allowed alternatives may coexist across different factorizations). Indeed a factorization of length≥4 splits into two groups each with at least two standard atoms, both in M. A length-two decomposition yields two M factors iff both atoms permitted. A length-three decomposition splits off a permitted singleton iff one exists, since the remaining two cannot be in F. Conversely any proper factorization into M elements refines into standard atoms and violates one of those clauses. This proves the statement, including cases where standard factorization lengths differ.

Thus all M atoms have at most 3D(G) prime factors with multiplicity, where D(G) denotes the maximum length of a minimal product-one sequence in the unit group. For the candidate gap lists at bases4–8 the excluded **values** are respectively:
```
4: 13,57,109
5: 16,51,136
6: 19,61,85,127,277
7: 22,71,99,204
8: 25,281,417
```
Each listed value is itself a standard atom (direct prime factorization or checking proper divisors congruent1 mod b). The groups are C2,C4,C2,C6,C2×C2. For cyclic order m the Davenport constant is m (prefix sums bound and generator repetition attain); for C2² it is3 (three distinct nonzero classes or a repeated pair). The respective candidate irreducible prime-factor caps are therefore
```
6,12,6,18,9.
```
So if the base-b finite-gap conjecture is to be proved by ordinal multiplication, one can restrict the required strong constructions to these exact candidate irreducible lanes. Every attained candidate atom must have just one nontrivial SCC, hence a strong realization after stripping singleton padding; conversely strong realization of every candidate atom implies every M value by ordinal products and the usual decreasing-integer factorization induction. This is a conditional equivalence using the proved exclusion of F and the *candidate* monoid, not an assumption that the rest are attained.

## Explicit base4 lanes

Primes ≡1 mod4 are called P, primes ≡3 mod4 called Q. The ordinary U_4 atoms are individual P, or products of two Q (repetition allowed). The forbidden set consists of P=13,109 and the pair Q=3,19 (product57). Here every standard factorization has the same length ℓ=#P+#Q/2. Exact M_4 irreducibles:

- ℓ=1: every standard atom except 13,57,109.
- ℓ=2 with at most two Q factors: the unique standard factorization must use at least one forbidden atom. Equivalently a product of two P with at least one 13 or109, or P·Q·Q with P forbidden or Q-pair={3,19}.
- ℓ=2 with four Q factors: exactly 3³·19=513 and 3·19³=20577. If a Q other than 3,19 appears, a perfect pairing avoiding {3,19} exists by pairing that extra prime with the appropriate sole offending endpoint. With only3,19, the balanced 2+2 multiset can pair equal types, while the 3+1 or1+3 multisets force an offending mixed pair. The all-equal multisets are permitted pairs and decompose.
- ℓ=3: exactly products of three forbidden atoms, with at most one copy of57. If there are four or more Q factors, some pairing uses a permitted pair (same-type or an off-bank prime), and the remaining two standard atoms multiply to a permitted factor; hence reducible. This leaves at most two Q, uniquely paired as57 if present; all other individual P must be13 or109. There are seven such values.
- ℓ≥4: no atoms by the removed-atom lemma.

Exact finite control: sieve factorization of every n≡1 mod4, 5≤n≤100000 excluding13,57,109; compare the lane classifier with literal search for proper factor d≡1 mod4, d and n/d in M. All 24,996 eligible integers agree; 11,568 are irreducible. This arithmetic census does not claim physical attainment at every such value; it checks an all-order monoid theorem. The prime-factor cap is a structural reduction, not a numerical cutoff.

Historical links: S219 signed-repunit multiplicative normal forms, S224 ordered SCC birth factors, S227 exact strong graft decoding. The S20 dyadic cone count illustrates why finitely many generic suppliers cannot meet infinitely many irreducible prime lanes. KPS S89's even-graph top deficit band is a different physical constructive problem, but its boundary/repair split also isolates small exceptional suppliers. No base spectrum completeness is established.
