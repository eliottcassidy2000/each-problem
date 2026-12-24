# Sharp order of spectral nonregularity in strong tournament triangle-conflict graphs

Transfer 336/5413, index 72 · [Opus March S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755). The archived random-board observation λ_max/average degree≈1.005–1.011 led to a proposed structural quasiregularity mechanism. It is not uniform even on strong tournaments. For the complete directed-triangle conflict graph Ω₃, the maximum ratio over strong tournaments of order N with at least two triangles grows as Θ(sqrt(N)). This is different from the complete odd-cycle bank and does not settle real-rootedness.

## Universal upper bound

Let M be the number of directed triangles, l_v the number containing physical vertex v, L=max l_v and S=Σl_v=3M. Let B be their unsigned vertex/triangle incidence matrix, A the adjacency of Ω₃ (two distinct triangles adjacent iff they intersect), λ its largest eigenvalue and d̄ its average degree. Entrywise A+I ≤ BᵀB ≤ 3(A+I); the first inequality and nonnegative Perron comparison give λ+1≤ρ(BᵀB)=ρ(BBᵀ)≤3L, since the row sum at v in BBᵀ is 3l_v. Also
d̄+1 ≥ Σ_v l_v²/(3M)=Σ l_v²/S
by the second entrywise inequality, summing entries. Thus
(λ+1)/(d̄+1) ≤ 3LS/Σ l_v² ≤ (3/2)(sqrt(N)+1).
For the last estimate put y=S/L∈[1,N]. Cauchy gives Σl_v²/L²≥1+(y−1)²/(N−1); the maximum of y divided by this denominator occurs at y=sqrt(N), giving (sqrt(N)+1)/2. This is a graph incidence bound, not a random-tournament assumption.

In a strong tournament the triangle-overlap hypergraph is connected, as proved in [pass334](https://github.com/eliottcassidy2000/each-problem/commit/5748a001e42b3b04c0c6d92c725508f643b4ac6b). Thus Ω₃ is connected; for M≥2 its average degree is at least 2(M−1)/M≥1. Consequently λ/d̄≤3(sqrt(N)+1).

## Construction at every sufficiently large order

Take an ordinal sum A of k copies of a regular tournament on t odd sites, plus s spectator singletons, |A|=n=kt+s, 0≤s<t. Add two singleton vertices b,c with A→b→c→A. The tournament is strong regardless of the ordinal structure of A. Its directed triangles are exactly the internal triangles of the regular fibers and the n external triangles (a,b,c), a∈A. All external triangles form a clique K_n; distinct internal fibers never intersect. Each external triangle sees precisely the internal triangles containing its named site, and each internal triangle sees exactly three external triangles.

Every vertex of a regular t=2m+1 tournament is in h=m(m+1)/2=(t²−1)/8 directed triangles: the outshore of v has m vertices and m² outgoing arcs in total; binom(m,2) stay in that shore, the rest form O→I arcs and hence triangles through v. Each internal triangle has internal conflict degree 3h−d_ab−d_bc−d_ca, by inclusion-exclusion, where d_ab counts triangles containing named edge ab, so this degree is 3h+O(t) uniformly. There are M_in=(n−s)h/3 internal triangles. Hence average degree
d̄ = [n(n−1)+(n−s)h + M_in(3h+O(t))]/[n+M_in]
(the contribution of the three external neighbors per internal triangle is included in O(t)). The largest eigenvalue lies between n−1 and max(n−1+h,3h+3), from the external clique and max degree.

For each sufficiently large n, choose t an odd integer nearest sqrt(8 sqrt(n)), k=floor(n/t), s=n−kt; take the regular cyclic interval tournament in each fiber. Then h~sqrt(n), t=O(n^(1/4)), s<t. Thus d̄~6sqrt(n), λ~n, and λ/d̄~sqrt(n)/6. Since N=n+2, this proves Θ(sqrt(N)) uniformly over orders, not merely a sparse sequence.

## Exact two-mode Paley subfamily

With s=0 and a doubly regular Paley t-fiber (prime t≡3 mod4), each named edge is in d=(t+1)/4 directed triangles. The exterior/interior partition is equitable with quotient
Q = [[n−1,h],[3,3(h−d)+3]].
Perron eigenvalue is exactly the larger root of Q; its positive eigenvector lifted to the two cells is a Perron eigenvector of Ω₃. The average degree is exactly
[n−1+h+h(h−d+1)]/(1+h/3).
Choosing k nearest h²/t produces the following ratios, calculated from the two-dimensional formula: t=7,11,19,23,31,43 yields N=37,222,2035,4349,14417,53365 and λ/d̄≈1.496,3.066,8.290,11.846,21.036,39.775. Direct enumeration confirmed the uniform vertex/edge triangle loads for t=7,11,19,23,31 (h=6,15,45,66,120; d=2,3,5,6,8). The general growth proof above does not require doubly regularity or a prime progression.

The archive's near-regularity on random small boards is therefore a distributional observation only. Even the strong class allows a growing hierarchy of two named loads; no blanket quasiregularity argument can prove all-tournament real-rootedness.

Three archive lenses: [Perron signed seam mass](https://github.com/eliottcassidy2000/math/commit/453dac85276f3e199bfd4109b02f9dafe6df3c31) isolates a dominant mode; [triangle-adjusted blue incidence bias](https://github.com/eliottcassidy2000/math/commit/71e90cb4104a4ed40cd3930ec01456edd8af9b10) keeps named loads, not scalar degree; [Riesz weighted variational gap](https://github.com/eliottcassidy2000/math/commit/6fb14b1aec205ef0a2a5f94edfc3f4a0fbc3ad95) distinguishes a valid projected bound from universal extremal control. [Peer's Paley apex transitive fiber formula](https://github.com/eliottcassidy2000/each-problem/commit/bb3e011af1dc613b01bfe7c6e54c47c4ea53bad3) similarly sees a finite named contact bank; here the two-apex exterior bank is precisely a large clique with three contacts per old triangle. Open: sharp constant in the Θ(sqrt(N)) bound and the random-tournament concentration rate.
