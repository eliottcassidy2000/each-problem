# Transfer 1151 — fixed simple-cycle counts share a two-mode hierarchy

Pinned index887/raw888, Opus March22 S157 [source](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), sequences_formulas_s157.py/out. Its exact score identity H=1+2c3 at n≤4 and corrected +2c5 at n=5 are sound. The prose that this correction occurs only on the PoS score class and that 1+Σk² is the regular Hamilton count is false. The earlier [S157 covariance proof](https://github.com/eliottcassidy2000/each-problem/commit/3f68f079816b1ab3335fce1ff0fb9a3fcc77ac89) gives exact Hamilton versus each simple-cycle count. Here we derive their **joint score-corrected fluctuation ladder**, directly explaining the c5 response in the [fugacity derivative result](https://github.com/eliottcassidy2000/each-problem/commit/3151a0516f42f2510757cbf338bed0c723af70f5).

Uniform labeled tournament on n vertices. Let c_k count actual unrooted directed simple k-cycles, k fixed≥3; Y_k=c_k/E c_k with E c_k=(n)_k/(k2^k). Write A=P₂(H/EH), the degree-two normalized Hamilton projection, and W_r the coherent signed undirected path sum of even edge length r. Define
```
U_k=Y_k−1−[k/(n−2)] A,
R_k=U_k−[2k/(n)_5]W₄,  (k≥5).
```
For every fixed odd k≥5, and also even k≥8, jointly across finitely many k,
```
√n A ⇒ √2 G₂,
n^(5/2) U_k ⇒ √2 k G₄,
n³ R_k ⇒ k(k−5)(G₂²−1),
```
with G₂,G₄ independent standard normals. The k=5 remainder R_5 is **identically zero** at every n≥5. For k=6 the first U_6 limit is also √2·6 G₄, but n³R_6 has the extra independent normal √12 G_cycle6, in addition to 6(G₂²−1). At k=4, n²U_4 ⇒ √8 G_cycle4, independent of the wedge and path-four modes. This is a literal even/odd full-cycle exception, not an unexplained numerical contrast.

In particular the previous susceptibility S_T at fugacity two satisfies
```
n^(5/2)(S_T−b_n) = n^(5/2)[2A/n² − (2/5)U_5] + o_L²(1).
```
It is exactly the score wedge plus the *corrected five-cycle count* that carry the leading scale in a uniform board. This identifies the path-four mode in geometric cycle terms and retains a precise covariance distinction from the scalar Hamilton count.

## All fixed-length Walsh coefficients
For a marked set F forming an even-path forest with r total edges in c components and v=r+c≤k, contract its even paths. On each chosen k-site support a compatible cycle order has (k−r−1)! arrangements of contracted blocks and 2^c orientations of the path blocks. Reversing a chosen odd path cancels its sign; a marked full cycle also cancels for odd k. Exact normalized coefficient of an even forest is therefore
```
hat Y_k(F)= σ(F) 2^c binom(n−v,k−v)(k−r−1)! / [(n)_k/k]
           = σ(F) 2^c k (k−r−1)_(c−1)/(n)_v.
```
The only additional support is a full undirected k-cycle when k is even, with coefficient σ 2k/(n)_k. This is a complete support classification: any F contained in a simple cycle has maximum degree2 and cannot have a smaller closed cycle as a component. The sign cancellation pairs coherent traversals in the expectation, not edits to the fixed tournament.

At r=2,c=1 the coefficient equals 2k/(n)_3, exactly k/(n−2) times the Hamilton wedge coefficient. At single four-edge path it is 2k/(n)_5. At disjoint double wedges (r=4,c=2) it is 4k(k−5)/(n)_6, present only for k≥6. Since k fixed, all remaining forests have v≥7; their total square norm O(n^-7) follows by counting O(n^v) supports for each of finitely many shapes and coefficients O(n^-v). The even full k-cycle shell has variance 2k/(n)_k by its exact (n)_k/(2k) support count. This proves the hierarchy of remaining variances directly with no large-degree tail issue. It also gives a direct formula for actual c5:
```
c5 = (n)_5/160 + [(n−3)(n−4)/4](c3−E c3) + W₄/16.
```
The complete unweighted directed cycle count differs from a count of supports carrying at least one cycle; the latter was intentionally studied separately in [transfer1126](https://github.com/eliottcassidy2000/each-problem/commit/2759246be52cd6b75a2a67151d0e43518afe4c04).

## Distribution, including the even-cycle exception
The coherent W₂ and W₄ shares of variance are (n)_3/2 and (n)_5/2. The mixed-moment graph pairing argument used in the preceding susceptibility transfer shows their standardized limits independent normals: a contributing connected group of j path monomials, glued by actual edge overlap, repeats every sign an even number of times. It uses at most half the total edge multiplicity plus one sites, versus normalization exponent half the total edge multiplicity plus j/2. Groups of size ≥3 vanish; two terms must be identical supports and singleton groups vanish. Thus pairing counts alone survive.

Let W₂₂ be the signed sum over supports of two disjoint wedges. Expanding W₂², equal pairs give E W₂²; physically disjoint pairs give 2W₂₂. Terms with a shared vertex but four distinct edges have O(n^5) supports of bounded multiplicity. Terms sharing an edge yield either disjoint remaining edges with O(1) multiplicity or adjacent remaining edges with O(n) multiplicity, at most O(n^4) and O(n^3) supports respectively. Therefore W₂²−E W₂²−2W₂₂ has L² norm O(n^2.5), and W₂₂/n³⇒(G₂²−1)/4. Multiplying by the double-wedge coefficient proves the Wick limit.

For full even-cycle monomials include their centered signed sums. A contributing edge-overlap connected cluster containing a cycle has number of vertices at most number of distinct edges. If any path factors also occur, its normalization exponent is larger by at least half the number of such paths; the mixed groups vanish. A pure-cycle cluster with j≥3 either has more than one independent graph cycle, giving strictly fewer sites than edges, or is unicyclic so all cycle supports must coincide. Both lose at least one power of n against the paired normalization (each fixed length≥4). Thus only pairs of identical even cycles survive, independently of the path modes and of other even cycle lengths. This proves the two explicit even-cycle Gaussian exceptions. All arguments apply to a finite joint bank of fixed k; they do not claim the rates persist uniformly when k grows with n.

## Direct checks and archive lenses
The source n5 table is read exactly by c5=(H−1−2c3)/2 because at most one odd cycle can be packed. Enumerate actual cycles by fixing the least site of a cycle as its first vertex, permuting the remainder, testing all directed successive arcs including closure. The fixed-length Walsh coefficients are proved by contraction and specialize to the named earlier path/cycle covariance. At k3 the correction U3 vanishes identically as expected.

Three historical lenses: [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguishes a signed support from total mass; [trace versus score root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) keep distinct operators before mixing; [five-site overlap cancellation](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) distinguishes a five-site correction from a six-site packing term. The [previous degree-four residual score predictor](https://github.com/eliottcassidy2000/each-problem/commit/d922f465a0ad63d62ea8d0f768894f3cb43e33da) tracks both paths and forks in the Hamilton polynomial itself, while a single directed cycle count tracks only linear forests and the full even-cycle exception. No fixed-score-class independence, Chan–Pak, or simple cycle extremum follows from these unconditioned limits.
