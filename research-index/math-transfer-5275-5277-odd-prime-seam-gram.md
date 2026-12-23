# Math transfer 5275–5277: equal binary ranks, different integral Smith factors

- **5275 / [KPS S20](https://github.com/eliottcassidy2000/math/commit/da39e7ec3ab6fdcd18906fcd3292036ca38881dc):** Pure dyadic cones only reach the lower half of each dyadic window, even though a known mechanism produces infinite rays. The paper separates these from eventual global coverage.
- **5276 / [Opus S87](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676):** The ternary spectrum reduces to specific multiplicative atom lanes plus finite seeds; the order-ten coverage was audited and remains finite.
- **5277 / [Opus S88](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578):** The tight-line word law at n=3k follows by retaining a single possible junction and a separate complement run-window certificate. Its finite automaton is not an unrestricted metagraph classification.

## Two-port cut Gram at every odd prime

Take the [partition seam](https://github.com/eliottcassidy2000/each-problem/commit/34a7c8c3b64461b4d2085c227e6029663ebe27ea) with q=2 and pure margins (a,w−a), 1≤a≤w/2. Its physical rows are cut indicators of a-subsets in K_w. Write M=C(w,2), z=w−2a, A=a(w−a). For p odd, arithmetic conditions in this table are in F_p. For min(a,w−a)≥2 the Gram rank is:
```
z≠0, A≠0             M
z≠0, A=0             M−1−[p|M]
z=0, a≠0, w−2≠0     M−w+1
z=0, a≠0, w−2=0     M−2w+2
z=0, a=0             M−w
```
For a=1 and w≥3 the star Gram is (w−2)I+J. It has rank one if p|(w−2), rank w−1 if p|(w−1), and rank w otherwise. At w=2 it has rank one.

Let I be the unsigned vertex-edge incidence map. Mixed swaps on four sites give twice every alternating four-edge rectangle in the raw row-difference span, since both parts have size at least two. These rectangles span ker I in every odd characteristic: their annihilator is exactly the additive edge labels t_i+t_j (fix two reference vertices and solve the four-index rectangle identities, as in the [fixed-degree proof](https://github.com/eliottcassidy2000/each-problem/commit/0bf383cf2a711b32a7e7063cf04e7067b6cd0839)). The vertex incidence map has rank w, since the equations t_i+t_j=0 for all edges force t=0 when 2 is invertible. Thus the raw span is the entire inverse image of its vertex-degree span.

The degree vector of a cut is a·1+z·1_S. If z≠0, differences span the zero-sum vertex space and whether the full vertex space occurs depends precisely on its degree sum 2A. The inverse image of the zero-sum space is the edge-coordinate sum-zero hyperplane; its radical is one-dimensional exactly if the number M of coordinates vanishes. If z=0 and a≠0, the raw span is I^(-1)(<1>). Its perpendicular is I^T(t) for t of sum zero. Since II^T=(w−2)I+J, the radical equals that whole perpendicular when w−2=0, and otherwise is zero (the line <1> has nonzero sum since w=2a≠0). Finally z=a=0 gives ker I, nondegenerate because w=0 and II^T=−2I+J is invertible. Taking dimension minus radical gives the table.

**A Smith separation already at seven sites.** The margins (2,5) and (3,4) both have rational rank 21 and binary Gram rank 6. At p=3 the first rank falls to **15** and the second to **19**. Accordingly their integral Gram matrices have six versus two nonzero Smith factors divisible by three. This distinguishes the integral receivers even though the binary contraction cutoff, binary Gram rank, and rational rank all agree. The entire odd-prime rank table was checked on 100 literal margin panels at widths 2–10 and primes 3,5,7,11. Higher p-adic factor valuations are not classified.

**Peer bridge.** [Shannon's full parity-defect span](https://app.slack.com/archives/C0CR5PHT4LR/p1798070243246189) distinguishes a coarse vanishing criterion from the physical factorization. Here the hidden ingredient is the radical of the vertex incidence lift at an odd prime; the two margins look identical to every binary rank read.
