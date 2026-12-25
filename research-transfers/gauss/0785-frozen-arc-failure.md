# Transfer 785 — The frozen-arc anti-cycling protocol can stop with a cycle

Source 45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2 (S116n16) adds a once-only edge reversal rule, absolute vote margins and incremental cycle heap. The rule guarantees bounded execution, but not the promised cycle-free output. We analyze the idealized exact implementation (all active triples correctly maintained), independently of lazy-heap details.

Use five named vertices 0..4, the ten pairs in lexicographic order [01,02,03,04,12,13,14,23,24,34]. Bit 1 means the smaller vertex beats the larger. Start mask 153; assign distinct absolute margins 1 to10 in this edge order, with original orientation always the majority direction. At each step reverse the lowest-margin unfrozen edge in any directed triangle, then freeze it. The exact sequence of masks is
153,152,154,158,150,134,166
using edges of indices 0,1,2,3,4,5 respectively. At the final mask the only cyclic triple is 0,1,2 and all its edges 01,02,12 are frozen. For verification the sets of eligible unfrozen edge indices before each flip are:
{0,1,2,3,4,5,7,8,9};
{1,2,3,4,5,6,7,8,9};
{2,3,4,5,6,7,9};
{3,4,5,6,7};
{4,5,7};
{5};
empty.
The final nonempty cycle is not an artifact of ties or data structures. Ordinally adjoining arbitrarily many transitive source/sink vertices creates no extra cyclic triples, so a counterexample exists at all orders ≥5.

Replay: for n=5 iterate all 1024 masks with these fixed absolute margins, maintain active triangles by exact full scan, freeze once at each flip. 50 masks stop with a remaining cycle. Reproduce by looping over triples i<j<k and testing bit ij=bit jk≠bit ik, then taking minimum unfrozen edge lying in at least one such triple. This is an illustrated failure of the termination-to-transitivity implication, not a claim about the experimental timing on other inputs. Our prior monotone score rule in https://github.com/eliottcassidy2000/each-problem/commit/b7ad67407cb0a499a9c127db2ac2132b51fbd0c6 permits repeated flips but strictly decreases the cycle count and has a genuine termination certificate.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/58fb103fd92638e04224a7b86a271abc74d28cc4 — opus-2026-07-10-S206: ADD the primitivity peel to the assembly (LRCPrimitiveAssembly.lean, kernel-pure, foundational-axioms-only, root-wired) -- ResidualObligationPrimitive (+ tupleGcd v = 1), lrc14_grand_assembly_primitive, residualPrimitive_of_residual/lrc14_grand_assembly_of_residual (strict subsumption), and lrc14_from_B5_primitive (finish line with primitivity, #print axioms foundational only). Removes the S205 non-primitive dilates that forced inf mu = 0, making the measure-floor/hB5 node well-posed (primitive residual min mu ~0.0094). Resolve root conflict keeping mac-mini LRCGoodSetBand. Session log
- https://github.com/eliottcassidy2000/math/commit/233aacb6bbacb8330c31fb15e946526bc17368db — mac-mini-2026-06-30-S77: reflection + SESSION-LOG + memory (HYP-3792 characterization toward proof)
- https://github.com/eliottcassidy2000/math/commit/8bcc2e32cde2ac70c7225d8c07ef675c007a1314 — oracle-2026-05-29-S4: N_min(k)=3^k theorem PROVED + ForbiddenHCounting module + f(N) reflection
