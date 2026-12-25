# Transfer 334 (S134): exponential, not factorial, induced-gap fence

Source: [S134 bounded-insertion theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md). It proves a canonical induced-pair kernel of order Δ+2, endpoint bound 2H(A)≤(Δ+1)!, and zero-density nested rays. We improve the endpoint bound and consequent gap scale using a literal path-cover merge.

**Lemma (ordered cover injection).** On a tournament U of order r, let P_k count ordered k-tuples of vertex-disjoint directed paths (empty allowed) covering all vertices. Then
[
 P_k(U)\le k^r H(U).
]
Merge two paths by repeatedly emitting the head which dominates the other head. The emitted head dominates both remaining available heads, since it dominates its own next vertex along its path. Thus the merged path is directed and preserves each earlier path's order. Merge sequentially for k paths. Retain the color of each vertex in the resulting Hamilton word. Restricting that word to each color recovers the original ordered paths, so this is an injection. Alternatively, applying the positive odd-cycle packing formula to each color class gives the exact identity
[
 P_k(U)=\sum_{\Gamma}2^{|\Gamma|} k^{r-\sum_{D\in\Gamma}(|D|-1)},
]
where Γ ranges over disjoint odd-cycle collections. Every cycle must be monochromatic, so each reduces the number of free color variables by its length minus one. The empty graph convention agrees.

Deleting s marked vertices from a Hamilton path yields an ordered (s+1)-path cover of the remainder plus the order of the removed vertices. This is injective even when some of the intervals are empty. In particular
[
 H(V)\le 2\cdot3^{|V|-2}H(V-\{u,v\})
]
for any two distinct marked vertices.

**Theorem.** If A is an induced subtournament of T with positive Hamilton gain Δ=H(T)−H(A)=2K, then
[
 H(A) \le \min\{(2K+1)!/2,\ 2K\,3^{2K-1}\}.
]
This bounds every actual induced pair, not merely particular constructions.

Proof: first consider a one-vertex gain 2K, where x belongs to a nontrivial SCC C of size m≥3. Let a be the product of all other SCC path counts (odd and positive). The source's exact deletion law and vertex-pancyclicity give m≤2K/a+2. There is a directed triangle xuv in C; its one-cycle term in the deletion sum gives a H(C−{x,u,v})≤K. Apply the two-marked-vertex cover injection to C−x:
[
 H(T-x)=aH(C-x)
 \le 2a\,3^{m-3}H(C-\{x,u,v\})
 \le 2K\,3^{2K/a-1}
 \le 2K\,3^{2K-1}.
]
The source's factorial bound remains valid, so take the minimum. General induced extensions are handled at the first nonzero one-vertex insertion; its old H equals H(A), its half-gain is ≤K, and the bound increases in K. The argument needs only the cited S134 odd-cycle deletion law and vertex-pancyclicity.

## Consequences

Writing h=H(A) and Δ=2K, the new bound is h≤Δ·3^{Δ−1}. Thus for h→∞, every positive induced gain satisfies
[
 \Delta \ge (\log h-\log\log h-O(1))/\log 3.
]
To invert, first handle Δ≥log h/log 3 trivially; otherwise log Δ≤log log h+O(1). This is a logarithmic lower bound, improving the former log h/log log h bound. A nested induced ray can attain at most O(X/log X) distinct counts ≤X: split at sqrt X, then use the uniform logarithmic gap. Similarly a finite union of such rays remains zero-density. Counts in a window of length 2K above 2K·3^{2K−1} are pairwise incomparable whenever distinct. This does not preclude a branching or reencoding construction; nor is optimality of base 3 claimed.

## Independent finite replay

All labelled tournaments of orders3…6 were checked with subset path-count DP. 502,168 marked pair deletions obeyed the cover bound; 182,750 positive one-vertex deletions obeyed the exponential endpoint bound. These controls are not used in the proof.

Three archive lenses: [signed Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) retains different ordering grades; [nested endpoint cap-cover](https://github.com/eliottcassidy2000/math/commit/f9c9c0e845978f1b3ac2152434234fc44b8e8168) suggests preserving marked deletion; [path-reversal cancellation](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) distinguishes covers from one actual path. The [peer's feedback-set scan](https://github.com/eliottcassidy2000/each-problem/commit/3191b596f6ea69e84090cfaa5d9aa16cf6d51560) similarly retains block ports; the merge here retains the color word, not just block counts. No universal H spectrum or Collatz result.
