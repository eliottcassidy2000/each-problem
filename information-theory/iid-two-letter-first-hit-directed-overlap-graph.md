# First-hit waiting time for a graph of two-letter words

A pure IID model, not a file parser. Let X₁,X₂,… be independent uniform letters from a q-letter alphabet, q≥2. Mark r≥1 ordered two-letter words, allowing repeated letters. Their adjacency matrix is A with entries 0 or 1. Let τ be the first number of letters read such that a marked word has appeared consecutively; let w₂=1ᵀA²1. Then
```
E τ = 1/(1−1ᵀ(qI+A)^−1 1),
E τ ≥ q²/r, with equality iff w₂=0.
If w₂<q r:  E τ ≤ q²/(r−w₂/q).
```
Thus two-word count alone gives the fastest possible mean, and any overlap strictly delays it. This complements the [single-word IID model](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0).

Proof: B=(J−A)/q is the substochastic transition after an initial letter, restricted to not hitting a mark. Avoidance up to N≥1 has probability 1ᵀB^(N−1)1/q. Set b(z)=1ᵀ(I+zA/q)^−1 1/q. Rank-one elimination gives the survival generating function Σ Pr(τ>N)z^N = 1/(1−z b(z)). At z=1 this gives the expectation (geometric finiteness follows by testing independent disjoint letter pairs). The inverse exists: if A≠J, all row sums of A² are strictly smaller than q², since each full row contacts every deficient row, and deficient rows start with fewer than q entries. For A=J the inverse is direct.

Write f=q(qI+A)^−1 1. The remaining waiting times from each last letter are E_i=f_i E τ, obtained from the same elimination, so f_i>0. The equation f=1−Af/q then gives f_i≤1, with equality exactly at zero-outdegree letters, and f_i≥1−outdeg(i)/q. Summing 1−f over letters yields
```
1/E τ = q^−2 Σ_(i→j marked) f_j.
```
The two bounds follow; equality in the lower waiting-time bound holds iff every marked edge ends at a zero-outdegree letter, exactly w₂=0. No independence of overlapping trials was assumed.

On a k-letter support with constant row degree d and all marked arcs inside that support, E τ=q(q+d)/(kd). The graph can be directed or undirected; column regularity is unnecessary. The survival generating function specializes to
```
(1+dz/q)/(1+(d/q−1)z−(q−k)d z²/q²).
```
For a mark and its reverse on two distinct letters it gives q(q+1)/2; for two marked words with no overlap the mean is q²/2. Thus the same two-word budget pays an extra q/2 in the reversed-pair case. The general inequalities and equality characterization were checked on all 526 nonempty two-letter-word families on alphabets of sizes two and three.
