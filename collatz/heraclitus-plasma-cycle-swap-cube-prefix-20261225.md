# Cycle-word integrality: unit swap cubes and a prefix fence

Status: independently proved elementary restrictions on rational return words, not a proof of integer convergence or exclusion of all nontrivial cycles. Source actual read: [Plasma cycles L1–300](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/cycles.tex#L1-L300), return equation, rotations, Christoffel exchange. Remaining chapter is queued.

For a binary word w of length l with k>0 ones at positions i_j (zero-based), put D=|2^l-3^k|, N=Σ_j 2^{i_j}3^{k-j}. The returning rational is N/(2^l-3^k); integer iff D divides N. D is prime to 6. The source's Farey-neighbor exchange is a special case of the following.

## Unit-swap separation and anti-concentration

If adjacent 01 becomes 10 at positions i,i+1, then N changes by minus 2^i3^r, where r is the number of ones after the pair; the reverse change is plus that number. Consequently gcd(gcd(N,D),gcd(N',D))=1. For reduced denominators q,q', lcm(q,q')=D (so qq' is a multiple of D). In particular if D>1 no adjacent pair of swap-related words can both be integral.

More generally choose t disjoint adjacent mixed pairs, independently change their orientation, and freeze all other symbols. The numerator has exact affine form C+Σ ε_i u_i, where ε_i∈{0,1}, u_i=2^{a_i}3^{r_i} are units modulo D. The exponents r_i are independent of the pair choices. If the u_i are pairwise distinct up to sign modulo D then a single residue fiber has binary distance at least three, hence its size ≤ floor(2^t/(t+1)) by disjoint radius-one balls. More generally if no nonempty signed sum of ≤2h of the u_i vanishes modulo D, the same argument gives ≤ floor(2^t/Σ_{j=0}^h binom(t,j)).

Even without that assumption, for even t≥2 any residue fiber has probability at most
  (1/D) Σ_{j=0}^{D-1} |cos(πj/D)|^t
  = 2^{-t} Σ_{b: b≡t/2 (mod D)} binom(t,b).
Fourier inversion and Hölder prove the inequality: multiplying j by the unit u_i permutes the absolute cosine values on the residue group, so the identical L^t norms bound the product. The equality on the right follows by expanding cos^t and discrete orthogonality. This is attained by unrestricted unit weights all equal, on the centered residue; an actual cycle word need not realize those weights. For odd t freeze one coordinate and apply the t−1 bound (for t=1 the exact 1/2 bound applies when D>1). In particular the even bound is O(1/D+1/√t), uniformly in odd D (bound the cosine by a Gaussian in distance from an endpoint).

For a consecutive chain of t mixed pairs the weights, after dividing off a common unit, are 4^i3^{t−1−i}. Every signed combination is nonzero as an integer by the unique smallest 2-adic valuation; its absolute value is at most 4^t−3^t. Thus if D>4^t−3^t every one of the 2^t words has a DIFFERENT residue modulo D. There is at most one integral return on this cube.

## General prefix fence

Fix the suffix after m letters and total k, leaving exactly b ones in the prefix. The concatenation formula gives N=3^{k−b}N(prefix)+2^m N(suffix). All prefix numerators are distinct: at the first differing position i, the shared earlier summands have identical exponents of 3 (total b fixed), and after cancelling them the difference has valuation exactly i. Moving a one right across a zero increases N; the minimum and maximum therefore are 3^b−2^b and 2^{m−b}(3^b−2^b), respectively. The unit 3^{k−b} preserves residue conditions. The number of integral return words extending this named suffix is hence at most
  min(binom(m,b), 1+floor((2^{m−b}−1)(3^b−2^b)/D)).
This is valid also for b=0,m with width zero. In the strict width<D region, the suffix fixes at most one possible prefix. Summing over suffix weights gives an explicit count bound for each l,k, improving the adjacent swap test when the divisor is large. The same fence can be placed anywhere on a cycle by rotating. It does not assert that the surviving prefix exists, or that a positive integer cycle cannot survive every such test.

Exact replays: 40,956 adjacent exchanges across all words of length 2–12 with D>1; 887 consecutive-pair cubes with t≤7 and 0–6 suffix bits, of which 877 satisfy the strict fence, all injective. Reproduce by N=0 then scan positions i; at a one update N←3N+2^i, and count k. Enumerate masks, swap bits, compare gcds and modular residues. No dependence on numerical floating-point approximations.

Historical links (specific mechanisms, not equivalences): [centered endpoint rank and tie sidecar](https://github.com/eliottcassidy2000/math/blob/42ae5d37a8a8e5e8e845d174680bcd95a0508c12/01-canon/theorems/THM-778-centered-christoffel-endpoint-skew-product.md), [prime-sheet transported redundancy root](https://github.com/eliottcassidy2000/math/blob/42ae5d37a8a8e5e8e845d174680bcd95a0508c12/01-canon/theorems/THM-808-centered-christoffel-redundancy-root-transport.md), [order-sensitive swap chart](https://github.com/eliottcassidy2000/math/blob/42ae5d37a8a8e5e8e845d174680bcd95a0508c12/05-knowledge/results/session101_denominator_connections_20261029/symmetry/INTRINSIC_SWAP_ORDER_AND_SYMMETRY_LOSS.md). They motivate retaining named swaps and full residue denominators instead of only aggregate slope, just as the controlled agreement clock retains temporal ordering. No transfer from the latter probability model to actual integer descent is assumed.
