# Exact local information tariff in the 32×32 switching universe
Corpus pass 103, chunk104, lines39413–39657. The source describes the pentagon/pentagram split and switching superpositions. We extend this to a complete Fourier basis for any physical binary edge partition, distinguish marginal labels from joint locally measured labels, and solve the extremal entropy budget. This is a finite quantum-information model of labelled tournaments, not a claim that all mathematical systems are quantum.

Let N=binom(n,2), C be the binary cut subspace of K_n, dimension n−1. For each affine class x+C and each character χ:C→{±1}, put
 ψ(x,χ)=2^(-(n−1)/2) sum_{c∈C} χ(c)|x+c>.
With one representative per coset these 2^N states form an orthonormal basis (disjoint cosets, character orthogonality); changing representative multiplies by an irrelevant global phase.
Partition the actual edges into A,B. Let c_A,c_B be component counts of their spanning subgraphs, including isolated vertices. Write C_A=C∩F2^A,C_B=C∩F2^B. Cut vectors supported in A correspond to potentials constant on B-components, modulo constants, so dim C_A=c_B−1, similarly dim C_B=c_A−1. Set
 S = n+1−c_A−c_B = dim C−dim C_A−dim C_B.
The following is an exact local normal form and sharp resource theorem.

## Local normal form
Choose a basis of C_A and C_B and extend their union to a basis of C by S joint vectors. The projections of those S new vectors into each party's edge space are independent modulo the respective supported subspace: a dependence could be canceled by a supported vector, leaving a vector supported wholly in the opposite side, contradicting basis independence. Complete each projection basis separately to a basis of F2^A and F2^B. Reversible linear changes of computational basis in the two laboratories can therefore send C to the direct sum of a local free subspace on each side and S diagonal shared coordinates (the vector has one 1 in each corresponding local position).
In these coordinates the entire Fourier switching basis is, up to choices of coset representative and global phases, a tensor product of:
- computational basis states on unused coordinates;
- X/Fourier basis states on the two local free subspaces;
- S ordinary Bell pairs, each with a shift bit and phase bit.
This proves the flat Schmidt spectrum and entropy S for every state, including all characters.
The local marginals of any two such states are either identical or supported on orthogonal spaces. The two marginal records together recover N−2S independent label bits, all local computational/Fourier labels. The lost 2S are precisely the Bell shift/phase coordinates; the original class label loses S, the original character label also loses S. On one side alone the class information has dimension |A|−n+c_A (cycle space supported in A), and the Fourier character information has dimension c_B−1 (supported cut vectors). These are exact ranks, not a heuristic entropy count.

## Optimal distributed recovery (uniform basis prior)
Allow arbitrary local quantum operations within each party and classical communication, but no additional shared entanglement or sending quantum systems between them. Any result of such a measurement has a separable positive effect M, i.e. it lies in the cone spanned by positive product effects. For any product unit vector, its squared overlap with a basis state is at most its largest squared Schmidt coefficient 2^(−S), by Cauchy–Schwarz in the Schmidt expansion. Spectrally decompose each product effect and sum: <ψ|M|ψ> <= 2^(−S) tr M.
For the uniform prior D=2^N, the probability of a measurement outcome M is tr(M)/D by completeness of the basis. Consequently the posterior probability of ANY label at that outcome is at most 2^(−S). The posterior Shannon entropy (bits) is at least S. Thus:
- optimal success probability of guessing the entire label is exactly 2^(−S);
- maximum accessible mutual information is exactly N−S bits.
Attainment: apply the local normal form, read the non-Bell local coordinates in their indicated bases; read both halves of each Bell pair in computational bases to learn its shift bit but not phase. This leaves exactly S equally likely phase bits. A global Bell measurement, by contrast, reads all N bits exactly.
No nonlocal quantum resource is assumed. Nor does the proof say a single fixed product measurement can read both the shift and the phase of a Bell pair.

## Extremal physical partition landscape
For n>=4 and a fixed size m=|A|, set r=min(m,N−m). Let q>=1 be the least integer with binom(q,2)>=r. Then the possible entropy values are EXACTLY every integer in
 [q−1, min(r,n−1)].
Proof: complementary spanning graphs cannot both be disconnected. For a graph with r edges and k components, convexity of the clique capacity bound gives r<=binom(n−k+1,2); hence each side has at most n−q+1 components. This gives the lower bound S>=q−1. Attain it by putting all r edges on q vertices (a connected graph is forced by minimality, except r=0). The remaining vertices are isolated and the complement is connected; q<n because r<=N/2<=binom(n−1,2). For the upper bound c_A>=n−m and c_B>=n−(N−m) as well as c_A,c_B>=1. If r<n−1, choose the smaller side as a forest of r edges with disconnected spanning graph (or r=0); if r>=n−1, choose edge-disjoint spanning trees on the two sides and distribute the remaining edges arbitrarily according to the required size. Such trees exist in K4 (01,12,23 and 02,03,13), and inductively add a new vertex with distinct attaching edges to both trees. Finally the fixed-size edge-subset exchange graph is connected. One exchange changes each component count by at most1; since at least one graph is connected, c_A+c_B=1+max(c_A,c_B), which also varies by at most1. Hence no entropy level in the interval is skipped.
All 33,856 partitions over K4,K5,K6 independently checked via connected components. At K5 r=0..5, the entropy ranges are 0,1,2,[2,3],[3,4],[3,4]. The source's pentagon/pentagram is a maximally entangled case S=4 (both connected): global measurement reads 10 label bits; even both marginal density matrices together reveal only 2 bits (the separate cycle parities); any distributed measurement can learn at most 6 bits or guess the entire label with probability at most 1/16. A different 5+5 division, e.g. five edges on four vertices, can have S=3, optimal distributed success 1/8. The four parity quadrants are not simply interchangeable with arbitrary balanced edge splits.

## Archive and scope
- Blue/black flip lines really form a T-join and an even graph: https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-blue-black-flip-lines-are-an-even-graph-plus-a-t-join-grid-reflection-is-the-complement-opus-20260701.md. This is a different boundary law from the Bell measurement partition.
- Named source tilings: https://github.com/eliottcassidy2000/math/commit/81291d93b96f67da9c1a5de15e47919a8fa4e5e3.
- Two 64-cubes and 27-state compression: https://github.com/eliottcassidy2000/math/blob/4806a6f12a490f8575dbd50cd0ef4d3645ea91bb/research/two-64-cubes-paley-27-cubic-discriminant.md.
- Earlier arbitrary-carrier gradient entropy: https://github.com/eliottcassidy2000/each-problem/commit/f2a3ace6c45a80465079dd4539b7299e12800674; here the new features are sharp full-basis distributed information and the complete extremal interval.
- Hardy and peers' named-deletion receipts and Petersen marked sidecars distinguish the local rank from exact height, similarly to the Bell-phase loss. No Chan–Pak proof, no physical quantum implementation, and no relation to a Tate–Shafarevich group follows from this model alone.
