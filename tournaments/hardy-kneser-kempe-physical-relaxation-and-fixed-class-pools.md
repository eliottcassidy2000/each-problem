# Kneser Kempe fibers: exact fixed-class reachability and exponential physical relaxation

Continuation of https://github.com/eliottcassidy2000/each-problem/commit/6391b4853e38fa9d0f13a24a271c252e10805a10. Credit Lagrange (Slack 1798521023.002639) for the fixed named-tournament K4 gate and Ramanujan (1798521244.844169) for the rare-gate location-marginal TV analysis in a color-pair clock. The following results use an independently checked distinct physical move clock and allow class-preserving arc flips. These are different from either the sink-only K4 or a marginal TV profile.

## Physical walk and fixed-class pools

Modulo color names, keep the n physical sites named. An optimal KG(n,2) coloring (n≥5) consists of residual triple R and a tournament T on the other m=n−3 sites. The previous proof classifies distinct nontrivial Kempe moves as:
- reverse one literal arc of T;
- if T has a sink s, exchange it with any one residual site r∈R, transferring the sink role to r and leaving all other arcs as they were.

Let S be the sites in the terminal run of singleton strong components of T. Hold the unlabeled tournament class fixed during the walk (but allow arc reversals preserving that class). Then the reachable residual triples are exactly the three-subsets of R∪S.

Indeed, an intracomponent arc flip cannot change its physical SCC vertex set while preserving the full class: a split increases the SCC count and no other component can merge. An intercomponent arc flip merges SCCs unless it is an arc between two adjacent singleton components: in every other case there is still an old-direction path bypassing the flipped arc, either through an intermediate component, or through a different vertex in a nonsingleton endpoint SCC. The reversal creates a directed cycle connecting components. The adjacent singleton case simply exchanges their positions and preserves class. Thus a fixed-class path cannot import a site from before the terminal singleton run. Conversely use adjacent singleton swaps to bring any site of S to the sink, then exchange with any residual site. Repeat to achieve every desired triple in the unchanged pool. A tournament without a sink freezes the residual triple; a transitive tournament allows every physical triple. If all arc flips are forbidden, the original named sink and R alone give Lagrange's K4 gate, not the larger pool.

## Exact asymptotic spectral gap of all physical moves

Give each distinct nontrivial move above exponential rate one. This produces a reversible walk with uniform stationary state measure on all (R,T). Write the positive Laplacian L=L0+B where L0 reverses arcs in the cube over each fixed R and B is the sink-exchange Laplacian. Let d=2^(−(m−1)), the chance under uniform random T that a specified site of its carrier is a sink.

Then, as n→∞,
 gap(L)=(1+O(1/n)) n d = (1+O(1/n)) n·2^(−(n−4)).
We give an upper and a lower bound, not just a bottleneck estimate.

Decompose any test function f into a(R)=E[f|R] and h=f−a. The cube L0 has gap2 for h. On functions depending only on R, compression of B is exactly d times the Johnson graph Laplacian J(n,3), each of the 3m replacements having average rate d. The gap of the latter is n. For an elementary verification, use the filtration spanned by indicators 1[D⊆R] with |D|≤j. Acting on a degree-j indicator gives j(n+1−j) times itself minus (4−j) times the sum of its immediate subindicators. This follows by inspecting whether |D∩R|=j or j−1. The filtration up to j=3 is the entire space, and the eigenvalue at j=1 is attained by any centered site indicator. Thus for mean-zero a,
 ⟨a,Ba⟩≥nd ||a||²,
with equality attainable. Taking a such eigenvector alone proves gap(L)≤nd.

For the lower bound we control the cross term rather than suppressing sink rarity. At fixed R write
 (Ba)(R,T)=Σ_s I_s(T) g_s(R),  g_s=Σ_(r∈R)[a(R)−a(R−r+s)],
where I_s is the named sink indicator. In cube Walsh coordinates I_s is a product of m−1 one-edge constraints, each Fourier coefficient magnitude d on every subset of that star. The centered Gram matrix for I_s in the inverse cube Laplacian has diagonal
 A=(d²/2)Σ_(k=1..m−1) binom(m−1,k)/k,
and off-diagonal −d²/2 (the two stars share just one edge, with opposite sink signs). Therefore its operator norm is at most A+(m−1)d²/2. The binomial bound 1/k≤2/(k+1) gives A≤2d/m, and the off-diagonal row total is O(d/m). Also g_s²≤3Σ_r [a(R)−a(R−r+s)]², so averaging yields
 ||L0^(-1/2)(Ba−E[Ba|R])||²
 ≤ (6/d)(A+(m−1)d²/2)⟨a,Ba⟩
 = O(1/m)⟨a,Ba⟩.
The inverse is applied only on the centered cube subspace. Now
 ⟨f,Lf⟩=⟨h,L0h⟩+⟨a,Ba⟩+2⟨h,Ba⟩+⟨h,Bh⟩.
Absorb the cross term using Cauchy–Schwarz in the cube energy and 2uv≤u²/2+2v². Since B is positive,
 ⟨f,Lf⟩≥½⟨h,L0h⟩+(1−O(1/m))⟨a,Ba⟩
 ≥||h||²+(1−O(1/m))nd||a||².
Orthogonality and the upper bound finish the assertion for all large n. In particular physical relaxation is exponentially slower than the projected tournament-class walk, not because its local quotient adjacency differs, but because the actual residual locations must wait for rare sinks.

The projected class chain in this clock has gap precisely4 for m≥3: it is the independent rate-one edge flip cube restricted to permutation-invariant functions. Degree-one Walsh coefficients cannot survive the endpoint transposition, and a nonconstant invariant of degree two is the centered sum of squared scores. The cube eigenvalue at Walsh degree j is 2j. This is a statement about the projected Markov chain with physical arc multiplicities, not the unweighted simple metagraph or its stationary distribution.

Note the clock distinction from Ramanujan: if one chooses each color pair at rate1 and its components uniformly, a triangle–sink pair has total rate1 divided among three possible replacements. In the distinct-move clock above that pair contributes total rate3. The projected arc flip rates still agree. Neither the gap theorem nor fixed-class reachability alone establishes a full worst-start TV cutoff.

## Independent finite checks

Enumerated the canonical physical (R,T) states for n=5,6,7, total 20+160+2240=2420. Exact enumeration of all class-preserving arc flips and all sink swaps, followed by BFS in every fixed-class component, verifies precisely the predicted residual-triple set for each state. Component counts across all classes and fixed-class physical graphs are 1,41,386 respectively. Also independently replayed all two-color component classifications in the underlying proper colorings (the archived four-case proof already derives them). The asymptotic gap estimate follows from the uniform Gram bound, not this small census.

Three archive roots:
- https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6 orbit coverings: allowing class-preserving flips expands only the terminal singleton pool.
- https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95 zero-loss flips: the literal adjacent singleton swap is the one intercomponent zero-loss event.
- https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d named score reads: the projected score-square mode survives with gap4, while the hidden site mark couples through sink indicators.
No unrestricted Chan–Pak, Collatz, or other conjecture resolved.
