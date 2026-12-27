# Erdős #142: one-seam almost-perfect packing at every scale, with divisible carries

The [wide-shell single-seam packing](https://github.com/eliottcassidy2000/each-problem/commit/a541141d492a38fb07783c1466038d2d427d6b39) gave a density-based rate on good dyadic shells. A no-carry product comparison removes the shell hypothesis entirely for a growing family of local **dyadically divisible** carries. This supplies one actual seam at each large parent scale; it does not enforce a fixed sign or exact carry.

Let A be any maximum integer 3-AP-free subset of [0,N), R=r₃(N), H=⌊N^(1/4)⌋, and δ=r₃(H)/H. Choose a growing integer q≤min(N^(1/20),δ^(−1/2)) and the H consecutive odd moduli ending at the largest odd M with qM≤N. For integers 1≤w≤q and b a power of two, all but a δ^(1/4) fraction of these seams admit a literal matching of disjoint progression triples that leaves at most
```
R [ δ^(1/4) + b ceil(q/w)/r₃(floor(q/2)) ] + O(qH)
```
physical points uncovered. Each triple (x,y,z) has diameter less than wM, and its nonzero named midpoint carry (x+z−2y)/M is divisible by b and has absolute value less than 2w. The assertion holds for **any** minimum injectivity cleanup on each of those seams.

In particular choose w=⌈q^(3/4)⌉ and b=2^⌊(log₂q)/4⌋. The ternary-digit lower bound r₃(Q)≫Q^(log₃2) makes the uncovered fraction O(δ^(1/4)+q^(1/2−log₃2))+o(1). The physical diameters are O(Nq^(−1/4)), and every nonzero carry is a multiple of b→∞. These are all sufficiently large N, not a dyadic-density assertion. Rounding w down to q when necessary is harmless.

## No-carry comparison at any scale

For any M,Q≥1 take independent maximizing sets A₀⊂[0,M), B₀⊂[0,Q). The product set A₀+2M B₀ lies in [0,2MQ) and is 3-AP-free: the low-digit second difference has absolute value <2M, and if it is congruent to zero mod 2M it must vanish. That forces its three low digits equal; the high digits are then equal as well. Therefore, whenever qM≤N,
```
r₃(M) · r₃(floor(q/2)) ≤ R.
```
This is the replacement for comparing normalized densities in a good shell. It isolates the role of literal integer carry avoidance.

## From any cleaned fold to the named matching

The [moving-seam charge at every large scale](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d) gives average collision-deletion cost at most (q−1)δR≤δ^(1/2)R. Outside a δ^(1/4) fraction of seams, delete at most δ^(1/4)R for injectivity. The trim costs O(qH) more, which is o(R) by the elementary ternary-digit lower bound and the q cap. This proof is uniform over the chosen parent extremizer.

Partition the cleaned physical points by their actual congruence class modulo b and by their group of w consecutive lift lanes. For each of the at most b ceil(q/w) groups, take a maximal matching of ordinary 3-APs in its residue shadow inside [0,M). No shadow can leave more than r₃(M) unmatched points. The match lifts to actual distinct points in the same physical block, so its diameter is <wM and its midpoint defect has absolute value <2wM. The residue AP gives divisibility by M; the actual common class mod b gives divisibility by b; M odd gives gcd(M,b)=1; A being 3-AP-free gives a nonzero defect. Sum the leftovers using the no-carry comparison. No joint degree estimates or independence of different seams are needed.

Three archive bridges: [simplex–cuboid packing](https://github.com/eliottcassidy2000/math/commit/20694a1ce788eabd01e5b3e15bb0bb4cf4fbd9c8) suggests a multiplicative carrier distinct from its shadow; [punctured ternary-rank census](https://github.com/eliottcassidy2000/math/commit/10b8927eaf5239635b7464c99dbe88e01fef6b40) separates the binary support from the retained congruence register; [divisible Gilbreath blocks](https://github.com/eliottcassidy2000/math/commit/1d467f20361549f6d91efbf2e471a0f7c63c80b9) gives another setting where requiring divisibility does not force a zero. The matching is not a construction of independent legal lift assignments across the support. Neither signed power mean follows.
