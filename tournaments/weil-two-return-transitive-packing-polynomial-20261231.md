# S13: full odd-cycle packing polynomial of a transitive tournament with two reversed arcs

Transfer801, manifest index33, opus:2026-03-05:S13. Actual [family results](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278), [realizable Omega](https://github.com/eliottcassidy2000/math/commit/ec370c91e5179b3c21ddf0def68ad293e1b93328), [2-adic/full real roots receipt](https://github.com/eliottcassidy2000/math/commit/b38194c0cfb835dae5b4046217af79981c22fd02) grouped. The source found H=1+2^(j-i-1) after one nonadjacent reversal. Here is an exact all-order, length-resolved formula for TWO named reversals, including adjacency, shared endpoints, nesting and crossing. It refutes dependence on just the two return lengths.

## 1. A universal support grammar

Start with transitive order 0,...,n-1 (smaller beats larger). Reverse two distinct edges; call them returns. Every directed cycle has at least one return and every non-return arc moves forward. Hence any odd-cycle packing contains at most two cycles. A single cycle uses precisely one or both return edges. If one return b->a is used, the rest of the cycle is the increasing path from a to b. Its sorted interior is arbitrary except it cannot use another missing forward edge as successive sites. If both returns occur and have distinct endpoints, the cycle is uniquely the concatenation of two increasing paths between opposite heads and tails (for disjoint intervals no such cycle). A site accessible to both paths may be absent, on the first, or on the second, never both. A pair of disjoint cycles uses one return each; reserve the four endpoints to their own cycles, then assign the other sites to neither or to exactly one eligible cycle. These rules describe literal cycles, not merely their vertex sets (two choices can yield different traversals).

Let R(t) enumerate SINGLE directed cycles by length (include even cycles temporarily, but not nonexistent 2-cycles: the formulas with t² below may have spurious even term t², which is discarded before use). Let D(t,u) enumerate ordered-by-return pairs of disjoint directed cycles by the two lengths (again disregard even lengths). Let O_t extract odd powers of t. For a polynomial in t, map each retained t^l to a formal length fugacity z_l; denote this linear map L. For the pair polynomial use L_t L_u. Then the FULL length-resolved odd-cycle packing polynomial is

 P=1+L(O_t R)+ L_t L_u(O_t O_u D).

At scalar z_l=x it is 1+c1 x+c2 x². By OCF H=1+2c1+4c2. No third packing is possible.

## 2. Four different endpoints: three complete cases

Write the endpoints x1<x2<x3<x4, and A=x2-x1-1, B=x3-x2-1, C=x4-x3-1. Sites outside the marked endpoint intervals cannot be in any cycle.

**Disjoint returns (x2->x1,x4->x3).**
 R=t²[(1+t)^A+(1+t)^C];
 D=t²u²(1+t)^A(1+u)^C.
There is no two-return cycle and the two one-return cycle sectors pack independently. In particular H is product of the two one-return counts.

**Crossing returns (x3->x1,x4->x2).**
 R=t²[(1+t)^(A+B+1)+(1+t)^(B+C+1)]+t⁴(1+t)^(A+C)(1+2t)^B;
 D=t²u²(1+t)^A(1+t+u)^B(1+u)^C.
The first two terms are the single-return cycles. In the final term concatenate the increasing paths from x1 to x4 and from x2 to x3, joining by the two returns. Neither path contains a forbidden reversed forward pair. Each gap-B site has two possible paths; the A,C gap sites only the long path. The two disjoint one-return cycles must leave every other cycle's return endpoints untouched, leading to the bivariate three-choice register.

**Nested returns (x4->x1,x3->x2).**
 R=t²[(1+t)^(A+B+C+2)+(1+t)^B]-t⁴(1+t)^(A+C)+t⁴(1+t)^(A+C)(1+2t)^B;
 D=t²u²(1+t)^(A+C)(1+t+u)^B.
The subtraction forbids a one-return outer cycle containing x2,x3 consecutively (both chosen, none of the B-gap chosen), since their forward edge is reversed. The final term instead uses both returns in the two paths x1 to x3 and x2 to x4. The pair formula takes outer return as t and inner as u. For B=0 this immediately cancels the correction to the raw single-return count, but the pair term changes independently.

## 3. Shared endpoint: three cases

Write x1<x2<x3 with gap counts A,B as above. D=0, since two cycles cannot both contain the shared site.

**Common head (x2->x1,x3->x1):**
 R=t²[(1+t)^A+(1+t)^(A+B+1)]-t³(1+t)^B.
Only one return can be taken; subtract the long path that starts using forbidden forward x1->x2.

**Common tail (x3->x1,x3->x2):**
 R=t²[(1+t)^B+(1+t)^(A+B+1)]-t³(1+t)^A.
Dual subtraction.

**Chain (x2->x1,x3->x2):**
 R=t²[(1+t)^A+(1+t)^B]+t³(1+t)^(A+B).
Both returns can occur only consecutively x3->x2->x1, followed by an increasing path from x1 to x3 avoiding x2. The latter term is therefore present with a positive sign.

These exhaust every pair of distinct returns, including zero-length gaps. Using odd/even filters at t=±1 (and four signs for D) gives constant-number integer power operations for total counts with no exponential subset search. A single return with gap A has odd-cycle count 2^(A-1) if A>=1, zero if A=0; the source formula must exclude adjacent reversals.

## 4. Checks and consequences

Independent literal endpoint Hamilton DP and rooted cycle occurrence DP checked all 378 four-distinct-endpoint configurations through n8, verifying c1,c2 and H. For all 630 shared-endpoint configurations through n9, literal Hamilton DP verified the parity-filtered R at x=2. No graph isomorphism assumption entered. At n6, two returns both of length two already split: reversed (0,2),(1,3) gives c1=2,c2=0,H=5; reversed (0,2),(3,5) gives c1=2,c2=1,H=9. The return lengths are identical but the physical packing contact differs.

The source's cone identity follows for an arbitrary source/sink by the forced Hamilton endpoint; a partial cone's H(k)=H(n-k) must be interpreted with the actual anti-label map. If R is self-converse by alpha, then H(R+B)=H(R+(V-alpha(B))). It does NOT by itself make H depend only on k (a transitive 3-core and one new outneighbor can give different H depending which site is chosen). Contrast [arc-transitive attachment theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b5897049f0f723ae5d73f45d3f8c24b1cae42bc8), which does have cardinality-only dependence by the two-valued cut.

## 5. Additional exact six-site realizability ledger

INV-013 asks which complete-minus-matching Omega_3 graphs occur at n=6. The complete list is coded by (a,b) = (number of directed triples, number of disjoint pairs), since on six sites disjoint triples are complementary and each triple has degree at most one in the disjointness graph. Literal enumeration of all 2^15=32768 labeled six-site boards gives:

a : b -> count
0: 0->720
1: 0->960
2: 0->2160, 1->80
3: 0->2880
4: 0->5520, 1->720
5: 0->1728, 1->1920
6: 0->2880, 1->3600, 2->2160
7: 0->480, 1->2880, 2->1440
8: 1->1680, 2->720, 4->240

Exactly the archived 18 graph classes, now with complete physical multiplicities; e.g. K8 minus a matching of size three is impossible. The enumeration loops through all lex-pair masks, tests each triple by its three arcs, and increments b once when the complementary triple was already encountered. Counts sum to 32768. This is an exhaustive small-order certificate, not an analytic all-order characterization. The two-return family also complements the [sharp real-rootedness counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/265ad1b8b0d075aec37cbfcae75421aeef22308d): its full polynomial has degree<=2 because all cycles use at most two named returns; this is a different restricted sector.

Three archive lenses: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal cycle support](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). The two-return states extend Cauchy's [named apex convolution](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728) with an actual pair contact label instead of comparing scalar effects separately. No unrestricted tournament extremum or Chan–Pak theorem.
