# S305: a linear minimum-distance guarantee for doubly regular tournament codes

[Actual S305](https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839) proposes a coding-theory analogy between tournament class fibres and classical codes (including Paley/Golay). The [metric dimension theorem](https://github.com/eliottcassidy2000/each-problem/commit/21a5871882b2359d884233a534d2269c2c8c4280) already refutes inferring a fractal dimension from diameter alone. Here we give a genuine linear-distance code theorem for the specific doubly regular family.

Let S and T be distinct sign-skew adjacency matrices of doubly regular tournaments on the same n labeled vertices (n≡3 mod4). Thus S1=T1=0 and SS^t=TT^t=nI−J. Let F be their unordered disagreement edges, a the number of vertices incident to F, and δ the minimum *positive* degree in F. Then
  |F| ≥ (n−1)/2+δ ≥ (n+3)/2.
Also a≥2+(n−1)/δ. In particular the entire family of labeled doubly regular tournaments is a binary Hamming code of length binom(n,2) and minimum distance at least (n+3)/2. Any fixed isomorphism fibre restricted to strict-spine charts inherits this lower bound, since the pinned coordinates agree. This is a theorem about a specified carrier, not an identification with a Golay code.

## Proof
Set D=(S−T)/2. Its nonzero entries are ±1, exactly the disagreement edges. Because row sums vanish, each nonzero row has even support size d and its entries sum to zero. Hence δ≥2. For any vertex w not incident to F, row w of S equals row w of T. Since the two row Gram matrices coincide, for every u
  Σ_z S_wz D_uz=0.
Thus the vector S D_u^t is supported entirely on the a active sites. Its Euclidean squared norm is nd, since S^t S=nI−J and D_u has sum zero.

At a site w outside the support of row D_u, each term has absolute size ≤1, so |(SD_u^t)_w|≤d. At one of the d support sites, the diagonal S_ww=0 eliminates a term, giving the strictly sharper bound d−1. Those d sites are all active. Hence
  nd=||SD_u^t||² ≤ (a−d)d²+d(d−1)² = (a−2)d²+d.
Apply this to a row of minimum positive degree δ to get n−1≤(a−2)δ. Since the degree sum is ≥aδ, the number of disagreements is at least aδ/2≥(n−1)/2+δ, proving the claim. The sharper diagonal-zero correction is what supplies the additional δ beyond the crude half-order bound.

Equality at the smallest bound would require δ=2, a=(n+3)/2 and every active row to have degree2; hence the entire disagreement graph would be a union of cycles, with its directed differences balanced at every vertex. In addition, every norm bound above must be tight (the affected row vector has magnitude d at every active site outside its own support and magnitude d−1 at its support). This is a necessary marked certificate, not existence or classification.

## Full-orbit upper comparator
For a doubly regular tournament, transposing two vertices changes their mutual arc and precisely twice the number of third vertices distinguishing their incidence. Each pair has (n−3)/4 common outneighbors and the same number of common inneighbors, hence the number distinguishing them is (n−1)/2. The full-board relabeling distance of a transposition is exactly n. Consequently the full isomorphism class, as a labeled binary code, has min distance between (n+3)/2 and n. The strict-spine subset may have a larger minimum because the transposition need not preserve a Hamilton path. No equivalent upper bound on that subset follows from this comparator.

As a check, exhaustive permutations on the Paley order-seven board give full orbit minimum 6 (rather than n=7). A witnessing permutation in zero-based notation is [0,1,2,4,6,5,3] in the convention i→j iff j−i is a nonzero square mod7. Transpositions at p=11,19 give the exact stated comparator but do not certify minima there.

Three archive lenses: [S305 coding analogy](https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839), [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [finite spectral/topological profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). Compare the [local carousel Kneser quotient](https://github.com/eliottcassidy2000/each-problem/commit/5a9f01c449b0d259faabffe0f57314ac0d42139d). The common Gram matrix, balanced discrepancy rows, and the diagonal-zero loss are the actual distance mechanism. No universal code minimum for arbitrary class fibres, unrestricted tower or Golay identification is implied.
