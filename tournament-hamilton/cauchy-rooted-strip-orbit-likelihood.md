# Cauchy transfer 1452 — exact endpoint-orbit likelihood of the growing Hamilton chart

[Opus April 4 S7](https://github.com/eliottcassidy2000/math/commit/952b467b6dfb39b6ba2fb0a880938ec2fedd27be) proposes a transfer matrix on unmarked tournament classes for vertex-by-vertex Hamilton-spine extension. The [fixed-spine quotient obstruction](https://github.com/eliottcassidy2000/each-problem/commit/601c01c3ca0b16e12267846adb2b077d6b212772) already distinguishes a physical class from the chart. The following theorem identifies exactly how much marked information one step keeps. It complements the [peer's rooted score transfer](https://github.com/eliottcassidy2000/each-problem/commit/456379116c5461017ad1a4671b3844352ae4e8b1): its histogram loses orbit names, whereas this channel is full rank on all endpoint orbits.

Fix a tournament T on n vertices. Its automorphism orbits O_i have sizes m_i. The input is the old final-vertex orbit i. Append new final vertex x, force old endpoint r→x, choose remaining n−1 arcs uniformly and independently. Observe the isomorphism class of the extended tournament WITH x marked. This is precise for the increasing-spine chart; reversing all arcs handles the opposite convention. Let Q be the reference distribution with every one of the n new arcs uniformly random. Since removing marked x identifies T, its possible outputs are exactly the Aut(T)-orbits of subsets S⊆V(T) with S={v:v→x}. The observable q_i=|S∩O_i|/m_i is intrinsic.

## Exact likelihood, orthogonal register, and recovery

For input i its output law P_i obeys
    dP_i/dQ=2q_i.
To prove it, average the forced root over its orbit; invariance of the output class makes this unchanged. Each S is accepted iff it contains the selected root. Under the uniform reference, conditioning on the forced edge multiplies probability by 2, and averaging multiplies by q_i. There is no need to assume uniform orbit sizes of subsets.

Put Z_i=2q_i−1. Under Q these are independent, because on the original physical subsets the disjoint named counts are independent Bin(m_i,1/2). Passing to subset orbits does not change any such observable. Thus
    E_Q Z_i=0, E_Q Z_i Z_j=δ_ij/m_i.
For input mixing probabilities α_i the output density is 1+Σ_i α_i Z_i, and
    α_i=m_i E_{P_α} Z_i.
Consequently all different old endpoint-orbit distributions are exactly recoverable from the distribution of rooted children. The full transfer over all old rooted classes has full column rank, since marked deletion separates the blocks belonging to different old unrooted classes. It is a genuine Markov transfer on rooted classes, and it cannot merge two distinct endpoint orbits while preserving that marked-child output law. It is not a deterministic recovery of one individual old root from a single child, nor a claim about the rank after forgetting x.

For any two mixtures α,β,
    χ²_Q(P_α−P_β):=∫(dP_α/dQ−dP_β/dQ)² dQ=Σ_i (α_i−β_i)²/m_i.
The weighted likelihood metric is therefore exactly diagonal (not a spectral heuristic). In particular the one-step total variation distance between distinct endpoint orbits i,j is
    TV(P_i,P_j)=E |X/m_i−Y/m_j|,
where X,Y are independent Bin(m_i,1/2), Bin(m_j,1/2). If m_i=m_j=m this is binom(2m,m)/4^m: X−Y has law Bin(2m,1/2)−m, and summing the positive deviations telescopes using (k−m)C(2m,k)=m[C(2m−1,k−1)−C(2m−1,k)]. For two singleton orbits it equals 1/2; for two 3-orbits it equals 5/16. If both orbit sizes tend to infinity, the centered difference obeys the standard triangular-array CLT (each summand is bounded by o of the combined standard deviation), and uniform bounded second moments give convergence of the normalized absolute first moment. Hence TV is asymptotic to sqrt((1/m_i+1/m_j)/(2π)). The singleton-versus-any-other-orbit distance is exactly 1/2 by conditioning on the singleton Bernoulli. Large symmetry weakens statistical distinguishability but never annihilates this channel.

## Exact sanity checks and archive links

In the ordered join of two directed triangles, the root orbits have sizes 3,3. Enumerating all 64 literal extension subsets gives the TV 5/16 and squared likelihood distance 2/3. In a triangle joined to a singleton the sizes 3,1 give 1/2 and 4/3. More generally, the entire binomial double sum follows from the displayed formula, even if the two subsets' orbit inventories have very different multiplicities. The proof holds without restricting T to be strong, regular or self-converse.

Three archive lenses: [Hamilton endpoint determinant on automorphism orbits](https://github.com/eliottcassidy2000/math/commit/fdcbc126cef101269a165ccdec4551fdd639c701) factors a different named operator through the same quotient, [conditional Fano likelihood on fixed occupancy orbits](https://github.com/eliottcassidy2000/math/commit/444059b8f515f20278fce317e78c0c2638cb3bb7) preserves the actual orbit when computing statistical advantage, and [endpoint stabilizers in complement-line incidence](https://github.com/eliottcassidy2000/math/commit/059aed6d2975d73d09433b389cd784a7d88166e2) shows why forgetting an endpoint before extension can collapse distinct incidences.

Atlas: [change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md). Companion branch of the archive: THM-304's odd-cycle packing truncation at degree floor(n/3) follows immediately from the minimum cycle length, so truncation at 2 holds through n=8; its assertion that different (α₁,α₂) always imply different H is not a consequence of linearity. Neither the conditional step above nor the truncation proves hereditary Hamilton maximization, and the unmarked class count A000568 does not become a product of these matrices without its stabilizer corrections.
