# S276: exact target-language pole and minimal DFA corridor geometry

Archive pass207. [S276 fixed-apex target hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/hierarchy/PROOF.md) gives a finite positive SCC grammar and common denominator power k+1. We sharpen the exponent to the actual apex SCC budget, identify the exact pole and leading multiplicity, and classify EVERY recurrent state of the minimal deterministic target automaton. This is a theorem about named incidence-word presentations, not a proof that all targets have a core.

## 1. Condensation, not apex order, controls the pole

Let A be the fixed named k-apex tournament and c its number of SCCs. Inherited formula (1) sums over compatible ordered apex partitions P into s blocks with positive finite products of rooted strong-core inventories. A compatible partition cannot split a strong SCC of A (arcs across different blocks point only forward), and must group the SCCs into contiguous intervals of their unique condensation order. Conversely every such contiguous coarsening is compatible. Thus there are precisely 2^(c−1) compatible partitions, not all ordered set partitions, and s≤c.

Let B(N)=floor(log_5(N³)). Inherited core estimate j≤B(N)+s−k bounds nonneutral spine length. Put every term over (1−z)^(c+1) instead of (1−z)^(k+1): multiplying by (1−z)^(c−s) gives numerator degree ≤B(N)+c−k. If B(N)<k−c the fiber is empty. Hence for nonempty fiber
```
 F_N^A(z)=P(z)/(1−z)^(c+1), deg P≤B(N)+c−k.
```
The denominator exponent can be further sharpened exactly. Let s* be the largest s for which any compatible core product is nonzero, and let C_s(z) be the sum of all such positive finite core products at that s. Then
```
 F(z)=Σ_s C_s(z)/(1−z)^(s+1),
 pole order at z=1 = s*+1,
 a_m ~ C_(s*)(1) m^s*/s*!.
```
No cancellation is possible at top pole because C_(s*)(1)>0. The true numerator degree over the minimal denominator is ≤B(N)+s*−k. Thus both eventual polynomial degree and earliest degree-bound recurrence cutoff reflect the actual compatible apex decomposition, not k. For a strongly connected apex A, c=1, every nonempty target fiber is eventually EXACTLY linear, a_m=(m+1)C_1(1)−C_1'(1) for m≥deg C_1. Two consecutive large word counts recover the number of strong cores and their total length; no larger histogram is needed for this observable.

## 2. Every productive recurrent DFA state is a single constant-letter loop

The finite core grammar expresses the full target language as a finite UNION of templates
```
 a0* u1 a1* u2 ... us as*,
```
where the u_i are fixed core incidence words (may be empty), and each a_i is one forced neutral-reservoir letter. As apex blocks accumulate, the reservoir letters are distinct. Each accepted word consequently has at most B(N)+s+1≤B(N)+c+1 runs of identical letters. This bound is uniform over ALL accepted word lengths.

Take the minimal deterministic automaton and trim states which are not reachable or cannot reach acceptance. Any directed cycle in its trim part must have a label word consisting of just one repeated letter: if a cycle word used two different letters, pumping the cycle between a fixed reaching prefix and accepting suffix would produce accepted words with arbitrarily many runs, impossible.

It remains to exclude cycles of length>1 with a single repeated label a. For any fixed prefix u and suffix v, the binary membership of u a^m v is eventually constant. Indeed if an accepted word of this form has m>B(N), every template realizing it must assign at least one of the central a-copies to a neutral starred reservoir (all literal core words together have length≤B(N)). That reservoir's letter is a, so all additional a copies can be inserted there, giving acceptance of every u a^(m+r) v, r≥0. Hence the unary membership is either eventually always false or eventually always true, with no nonconstant periodic tail.

If a productive cycle consisted of ≥2 different states linked by a, minimality supplies an accepting-distinguishing suffix for two of those states. From a fixed prefix reaching the cycle, u a^m v would then have a nonconstant periodic tail, contradiction. Therefore ALL productive cycles are one-state self-loops. No productive state has two different self-loop labels (alternate them, contradicting the bounded-run theorem). The rejecting sink is not part of this statement.

Finally, contract/remove self-loops to get a finite DAG. Every successful path in it contributes z^length/(1−z)^r where r is the number of loop states encountered; determinism gives unique parsing and all coefficients positive. Its maximal r is exactly the pole order s*+1 above. Therefore the number of independent productive neutral loop sites along the longest accepting computation is EXACTLY the maximal compatible apex-block count plus one. This strengthens S276's finite target automaton: no hidden period-two or alternating recurrence can remain in the minimal productive part. An eventual repeated word cannot create new target cores.

## 3. Controls and archive connections

Direct subset DP on 13,731 presented graphs for A=C3, A=C3→singleton, and A=TT3 through spine length4 (3 for the four-apex input). For C3 apex, H3 word counts1,2,3,4,5; H5 counts0,6,12,18,24; H9 counts0,0,18,36,54. All are ultimately linear as predicted. For C3→singleton, H3 counts1,3,6,10, exactly quadratic; for TT3 apex H1 gives1,4,10,20,35, exactly cubic. The full theorem is not extrapolated from these controls.

* [March S90cl](https://github.com/eliottcassidy2000/math/commit/fb733f8a9895165481b3f06dc2cf14ea24f2e0cb): primes/snarks irreducible obstruction analogy (not a proof of P vs NP). Here the actual apex SCCs delimit indivisible blocks; contiguous coarsenings give the exact partition alphabet.
* [June S587](https://github.com/eliottcassidy2000/math/commit/5bfd341176e3429a06def0e8a1ec632b5ac880f6): flip-invariant oddness and converse parity distinctions. Here a different parity question is resolved: no productive recurrent automaton sector of period two can survive because every long unary insertion is eventually accepted forever.
* [July codex S5](https://github.com/eliottcassidy2000/math/commit/c5d4f4750b5bf73af2237952a3f562b2d312fa20): exact endpoint deck defects correct a raw-width condition. The denominator degree likewise uses the actual marked compatible block count rather than raw apex budget.
* [Shannon S199](https://github.com/eliottcassidy2000/each-problem/commit/82b3c3b5e707c035a0453dda3879c879a7983f9b): commuting physical peels yield independent geometric depths in unique-cycle graphs. Here the neutral reservoirs give actual commuting length parameters conditional on fixed ordered cores; the exact pole counts their productive automaton loops.

This does not establish existence of an acceptable core for every prescribed N or interval growth of count corridors. It proves that the returning part of the finite target-state language is only constant-letter neutral padding, so a genuine target-indexed recursion must change its finite transient core.
