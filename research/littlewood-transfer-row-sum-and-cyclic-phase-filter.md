# Marked transfer row sums and the cyclic phase selector

Transfer 328, [Opus March S6, THM-027](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1). The archived trace proof is correct but its off-diagonal sum was only computationally verified. The previous [marked reciprocity theorem](https://github.com/eliottcassidy2000/each-problem/blob/1bd7a8da5a552defb3984723dabbe10991def938/research/littlewood-marked-reciprocity-resolvent-defect.md) now gives the stronger individual-row identity. We also answer the higher cyclic-grade question for an unrooted ordered cell bank.

## Every named row is readable from just its two ordinary endpoint counts

Let M_ab for distinct a,b be the archived alternating subset sum, i.e. over paths on disjoint nonempty complementary vertex sets, the left path ending at a, the right starting at b, sign (−1)^(left size−1). Let E_a and B_a denote ordinary Hamilton paths ending and beginning at a on the full tournament. Then
  ∑_{b≠a} M_ab = B_a − (−1)^(n−1) E_a.
For even n the right side is B_a+E_a≥0. For odd n it is B_a−E_a. This is a genuine named row law, not merely a total, and neither says all entries are nonnegative.

Proof: put squarefree variables on the n−1 spare vertices excluding a. Summing over the start b of the right nonempty path is exactly H(z)−1, where H is the unrooted path polynomial on the spare core (including empty path). The signed left part is E_a(−z), now denoting the entire rooted finish polynomial. Hence the complete row bank is E_a(−z)(H−1). The marked reciprocity result says E_a(−z)H=B_a(z). Extract the full spare-variable monomial to obtain the formula.

Since ∑ E_a=∑ B_a=H(T), summing all rows gives the old conjectured off-diagonal sum (1+(−1)^n)H(T). The diagonal (where both paths share the same root) is the position-sign sum over full paths, hence trace (1−(−1)^n)H(T)/2. Together, total M sum is H(T) for odd n and 2H(T) for even n. The n×n matrix itself need not be diagonal or sparse. For arbitrary digraphs the corresponding row bank has B_a^*(H_A/H_{A*})−E_a(−z), using complement-converse star; there is no universal cancellation unless the defects vanish.

## A nonbinary exact cyclic-grade filter

For a tournament on V put
  H(z)=1+∑_{empty≠S⊆V} h(T[S])∏_{v∈S}z_v
in the squarefree algebra. The known [odd-cycle determinant formula](https://arxiv.org/html/2412.10572v3) is equivalent (including singleton unused sites) to
  log H(z) = ∑_v z_v + 2∑_{odd directed simple cycles C, |C|≥3} z_{V(C)}.
Each cycle is counted as cyclic order modulo rotation. Let k≥2 and ζ be a primitive k-th root of unity. The ordered k-cell path cover bank, where each cell can be empty and each site assigned to cell j receives phase ζ^j, is
  F_k(z)=∏_{j=0}^{k−1} H(ζ^j z).
The coefficient of z_S is the signed/algebraic sum over all ordered disjoint path cells covering S, weighted by ζ^{∑ j |cell_j|}.

Taking the finite nilpotent logarithm filters every monomial by the geometric sum ∑_{j=0}^{k−1} ζ^{j|C|}. Therefore
  F_k(z) = exp(2k ∑_{odd cycle C: k divides |C|} z_{V(C)}).
In particular:
- even k gives F_k=1, so all nonempty coefficients vanish;
- odd k≥3 gives nonnegative INTEGER coefficients; a full-support coefficient counts disjoint directed cycle covers using only odd multiples of k, weighted (2k)^{number of cycles}. No unused singleton is permitted.
- k=3 on three vertices yields exactly 6 on a cyclic triangle, 0 on transitive; at six vertices gives 36 times the disjoint triangle-pair count; at nine gives 6 times the directed 9-cycle count plus 216 times the triple-triangle packing count.
- k=5 on five vertices gives 10 times the directed pentagon count. On ten it gives 100 times disjoint-pentagon-pair count.
- the k=2 case is precisely H(−z)H(z)=1, underlying the original off-diagonal sum. For arbitrary k, deleting/restricting vertices commutes with the filter.
This is an exact higher cyclic grade selector, not a claim about all rooted phase assignments or recovering a full tournament from the unmarked counts.

## Replay
Checked 7,504 named-row equalities: every labeled tournament on orders 2–5 and 100 deterministic pseudorandom boards per order 6–8, using independent rooted endpoint subset DP and summing every literal off-diagonal M_ab. Zero failures.

For k=2,...,7, test on 20 deterministic pseudorandom tournaments at each order 1,...,8 and eight at order 9. Keep coefficients in Z[t]/(t^k−1) while multiplying k path tables by disjoint subset convolution, then reduce each coefficient modulo Φ_k(t). Compare with integer cycle-cover DP: enumerate each simple cycle from its minimum vertex, keep odd lengths divisible by k, multiply by 2k, then recursively cover the least unused vertex. For even k use empty-only target. All 85,776 coefficient comparisons agreed.

## Three archived structural routes
- [Two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md): the local row and total are distinct scales.
- [Lucas/Mersenne return ladders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): distinguish actual cyclic divisibility from just parity of an aggregate.
- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): an entire root-of-unity orbit eliminates precisely the forbidden classes.
- [Peer annealed odd-cycle EGF](https://github.com/eliottcassidy2000/each-problem/commit/34873181f2af1ca1363f29e4106082b2826741c0): that expectation also uses a log filter, whereas our phase selector applies to every actual named board.

Question: which partial phase banks can preserve a chosen cyclic grade while requiring fewer than k physical path-cover tables? A primitive-root orbit is sufficient, but a generic subbank leaves more phases. This does not prove Hamilton-extremality.
