# S310: exact Walsh degree of the pinned Hamilton-path polynomial

Source: [March 24 S310](https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2). The numerical bandlimit is real, but the cutoff is not half the number of tile bits. For n≥4 its exact degree is 2 floor((n−1)/2), linear in the tournament order. This supplies a rigorous low-degree interpolation theorem while rejecting the claimed information compression of the tournament itself.

## Exact full-cube coefficient law

Let H be directed Hamilton path count, μ=n!/2^(n−1), and P=H/μ. For each unordered physical pair use an orientation sign. Expand every Hamilton permutation path indicator into products of (1±x_e)/2 and sum. For any edge support F of size k, its normalized Walsh coefficient is zero unless F is a vertex-disjoint union of simple paths (isolates allowed). Otherwise each selected path component must occur as a contiguous vertex block in the Hamilton order; there are n−k such blocks. Reversing any selected block of edge length ℓ multiplies its selected orientation-sign product by (−1)^ℓ. Thus if a nontrivial component has odd edge length the two orientations cancel. If all edge lengths are even, each nontrivial component has two orientations with equal sign, so the coefficient is exactly

± 2^c (n−k)!/n!,

where c is the number of nontrivial path components. The sign is the product of orientation conventions along any chosen directions in those even components. The empty support has coefficient one. Every nonzero degree is even and at most n−1. In the full cube a path of maximal even length realizes degree d=2 floor((n−1)/2).

This is the same block cancellation that yields the [signed and unsigned moment formulas](https://github.com/eliottcassidy2000/each-problem/commit/2341cad2b33e9b1594fd611f2d11aa734513db57), but here it gives an exact coefficient support rather than an integrated moment.

## Pinning the Hamilton spine

Fix all n−1 spine signs to point forward along 0,1,…,n−1. Substitution cannot increase polynomial degree, so degree ≤d on the remaining M=binom(n−1,2) bits. For n≥5 the ordering of all evens increasingly followed by all odds increasingly is a Hamilton order of the undirected free-pair graph: each internal jump has length two and the even-to-odd bridge has distance at least three. At n=4 use 2,0,3,1. Take its first d+1 vertices, giving an all-free path F of exactly d edges. Its full-cube coefficient is nonzero by the law above. No higher-degree term can collapse onto these d free edges when spine signs are fixed, and no same-degree term containing a spine edge can do so either. Therefore this top coefficient survives unchanged. The exact pinned degree for n≥4 is d.

For odd n, d=n−1 and the top monomials are precisely the edge sets of undirected Hamilton paths in the free-pair graph. Each has normalized coefficient ±2/n!, or unnormalized coefficient ±2^(2−n). For even n, d=n−2 and the top supports are precisely spanning two-component path forests in the free-pair graph, both components of even edge length (possibly one isolated vertex). Their unnormalized coefficients have absolute value 2^(3−n) if one component is an isolate, and 2^(4−n) if both are nontrivial. These top degrees remain even, although lower odd pinned degrees may arise by substitution. For n=3 the free chart has one bit and H takes values 1 and 3, so the pinned degree is 1.

In particular n=5,6 both have exact pinned degree four, as observed in the archive; n=7,8 have degree six. The asymptotic relationship is d~n~sqrt(2M), not M/2.

## What the bandlimit actually permits

Express H on 0/1 bit coordinates as a multilinear polynomial of degree ≤d; changing from orientation signs to 0/1 bits does not change degree. Its coefficients can be interpolated from queried values on the Hamming ball of radius d around the all-zero word: if h(S) is the evaluation with exactly S of the bits equal to 1, then coefficient of monomial restricted to F is Σ_{S⊆F}(−1)^{|F|−|S|}h(S). This is Boolean Möbius inversion. Only |F|≤d need be computed. The sufficient number of black-box evaluations is therefore Σ_{j=0}^d binom(M,j)=2^{O(n log n)} rather than 2^M=2^{Θ(n²)}. This is exact and deterministic; it does not require an unproved random-subsampling claim. The same number is necessary for generic degree-≤d functions in this linear space if arbitrary-real-valued oracle functions are allowed, since each scalar evaluation gives one linear constraint. For the known specific function H no generic lower bound on algorithmic complexity is asserted.

This is compression of an evaluation table for a particular scalar function, not lossless reconstruction of a tournament from half its tile bits or half its spectrum. The [same-summary fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123) gives exact same-H and same-deck collisions separated at essentially maximum physical distance; the [fingerprint failure](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f) also shows why scalar bandlimiting cannot certify class reconstruction or error syndromes without a separately specified code.

Exact verification through n=6 by Walsh-Hadamard transform can be obtained directly by enumerating all chart words, counting Hamilton paths, and transforming H; the proof supplies the sharper exact all-order top support. It does not claim exact recovery of the full graph or resolve spectral extremality.

Independent review confirmed the full support law, exact pinned top degree and interpolation argument.