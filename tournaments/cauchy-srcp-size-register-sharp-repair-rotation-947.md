# Transfer 947 — four component-size coordinates exactly repair the literal SRCP in the ≤6-component grammar

Source: [KPS S19](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e), whose literal-vs-support ambiguity was separated at [transfer 946](https://github.com/eliottcassidy2000/each-problem/commit/4a8ff94a42e6a05b2ada0349158adde792aebd0e).

**Prior result and credit.** During this session we independently recovered the order-99 literal full SRCP counterexample by linear algebra on strong-core histograms, then located the existing [Hadamard witness and Gauss's bounded-component sharpness proof](https://github.com/eliottcassidy2000/each-problem/commit/9d5c03e2760e25a7a327e1180037dff5aa394ce9) from Dec 25. Thus unrestricted full SRCP determining H is already disproved; the through-nine census is only local verification, not evidence of an open unrestricted conjecture. The direct independent two-implementation replay gives the same two Hamilton counts and the same order. No priority claim.

## New repair theorem in the named grammar

Let T be a tournament all of whose nontrivial strong components have size at most six. Throughout, SRCP is the multiset of joint actual directed simple odd-cycle arc counts, NOT mere support incidence. Write Z_k for the number of strong components of size k, for k=3,4,5,6. The full SRCP **together with these four counts** determines H(T). Moreover, no proper subset of these four coordinate counts suffices, even for same-order tournaments in this grammar, if singleton padding is allowed.

Proof. Every tournament is the ordered sum of its strong components. Its Hamilton count is the product of the component counts: cross-arcs go forward and a path cannot return to an earlier component. Every directed cycle is internal. Discard the all-zero tuple from SRCP; at equal total size the number of zero tuples is automatically binom(n,2) minus the number of nonzero entries. The residual histogram adds over the components and ignores singletons.

Use the complete 30 strong-component profile types in [Gauss's cited enumeration](https://github.com/eliottcassidy2000/each-problem/commit/9d5c03e2760e25a7a327e1180037dff5aa394ce9). The independent canonical census of our prior session and the corresponding exact founder replay agree; for each type its H_i is fixed and its size is k_i. Let A be the 26×30 matrix with columns the nonzero joint profile histograms. Let Z be the 4×30 matrix Z_(k,i)=1[k_i=k]. Let V record prime valuations of H_i by rows for primes 3,5,7,11,13,17,19,23,29,31,37,41,43 (all prime factors of the founder counts are included). For a vector x of actual component multiplicities, Ax is the residual profile, Zx the four component-size counts, and Vx the prime exponents of H(T).

The exact rank certificate gives rank_F101(A)=26, rank_F101([A;Z])=30, rank_F101([A;V])=30. Over Q the ranks are therefore 26,30,30 (the mod-prime lower bound matches the row or column upper bound). In particular [A;Z] is injective, so equality of these five registers determines the multiplicity vector, hence H. Conversely for any subset of r<4 size rows, [A;Z_subset] has rank at most 26+r<30. Its rational kernel contains a nonzero vector; clear denominators to obtain an integer vector z. Since [A;V] has rank 30, Vz≠0. Split z into nonnegative positive and negative parts, form ordinal sums of the corresponding core multiset, and make their total orders equal using singleton padding. The full SRCPs agree and the r selected size counts agree, but some H prime valuation differs. This proves sharpness without a search for small padding sizes.

Thus the 4 missing histogram directions are *all arithmetically active*. This is not the stronger theorem with scores, arbitrary larger strong components, or a strong tournament alone. The count of singleton components is not among the four marked coordinates.

## Direct replay of the earlier unrestricted disproof

Using bit 1=i→j in lexicographic i<j order, the seven-core balance is:

| n | mask | H | signed multiplicity |
|---:|---:|---:|---:|
| 3 | 2 | 3 | +18 |
| 4 | 4 | 5 | −10 |
| 5 | 68 | 13 | +3 |
| 5 | 76 | 15 | +1 |
| 5 | 258 | 9 | −9 |
| 5 | 97 | 11 | +5 |
| 6 | 8706 | 17 | −2 |

The positive side has 99 vertices, the negative 97: append two singleton components on the negative side. Both literal full profiles have the following common histogram for lengths (3,5), all longer odd counts identically zero:
(0,0):4707; (0,1):13; (1,0):75; (1,1):22; (2,0):10; (2,1):18; (2,2):6.
The H values are 2,056,209,336,167,159,745 and 1,093,403,528,525,390,625. This is Hadamard's earlier construction up to isomorphism of founders; direct integer replay confirms it. Further ordinal copies yield r+1 different H values with one common full SRCP at order 99r. Arbitrary extra singleton padding extends to every larger order for the two-value collision.

## Additional local register check

At n≤9 the literal truncated (a3,a5) profile has only one H-conflict bucket at each of n=8,9. Appending the single scalar M=sum_v t3(v)t5(v), where t_k(v)=half the sum of incident actual arc k-cycle counts, removes all conflicts through n=9. On the earlier n8 pair the two M values are 2376 and 2375. Their triangle-pair disjoint counts coincide at 34, but triangle–pentagon disjoint counts differ 24 versus25. The latter identity is direct inclusion-exclusion over the three sites of a directed triangle:
D35=c3 c5 − sum_v t3(v)t5(v)+sum_pairs b3(pair)b5(pair)−sum_triples b3(triple)b5(triple),
where b now counts literal cycles with multiplicity containing the marked subset, not deduplicated supports. On the witness, the second and third marked terms are 1406 and260 both sides. Thus the change is entirely first-order vertex overlap. This is an exact small-order observation, not an arbitrary-order replacement for the four size registers.

Replay: [seven-core verification](https://github.com/eliottcassidy2000/each-problem/blob/d5ae4a1fef305e156e039325d65828b79b20e0a7/tournaments/cauchy-full-srcp-counterexample-verify.py) and [new rank certificate](https://github.com/eliottcassidy2000/each-problem/blob/ef986003fb3b5faf0a5192cb37e27653b11836d1/tournaments/cauchy-full-srcp-size-repair-verify.py). Both independently executed with exact integer arithmetic; the rank certificate additionally checks every subset of size rows has rank 26+r mod101. The prior Gauss bounded-component completeness is cited, not a new minimal-order claim.

The mixed-vertex-moment census has its own [complete C++ replay](https://github.com/eliottcassidy2000/each-problem/blob/f8670a57a029fbeeac8cbc7ba6ea96c055504449/tournaments/cauchy-srcp-mixed-vertex-moment-census.cpp), run with argument 9; zero H-conflicts in all orders. The bounded-component rank proof does not depend on the mixed-moment census.
