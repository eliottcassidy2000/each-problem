# Exact planar softmax resource scale for each individual forest: distinct parents, not sites

2026-12-26. Pure finite Gram geometry; no neural training or arithmetic convergence claim. Extends the width-two rooted-forest construction of Hadamard and Lagrange's sharp worst-case norm order. The new result controls each forest according to how many different targets actually occur, including large families of duplicate leaves.

Let f:[n]→[n] be a rooted forest with self-loops at roots, n≥2. Let p=|im f|. For 0<δ≤1/3, define R²_min to be the infimum over vectors v_i in R² of max_i ||v_i||² with
    exp(v_i·v_f(i)) / Σ_j exp(v_i·v_j) ≥1−δ
for every i. Then with absolute constants independent of the forest,
    R²_min = Θ(p² log(1/δ) + log(n/δ)).
The lower bound is forest-specific, not just achieved on the identity example.

## Lower bound: expose each actual parent
Put g=log((1−δ)/δ)>0. Every competing target j differs from the winner by score at least g. For each of the p distinct parent targets choose a query q_i that selects it, normalize u_i=q_i/||q_i||, and write w_i for its target vector. All these target points are distinct exposed vertices of their own convex hull. In circular order along the hull their supporting directions u_i occur in the same cyclic order, because each unique support direction belongs to the open normal cone of that vertex. For p=2 use the two directions and the two opposite traversals of their segment.

On each cyclic neighbor pair, add the two score-margin inequalities:
    (u_i−u_{i+1})·(w_i−w_{i+1}) ≥ 2g/R
where R=max||v_i||. Let a_i denote the nonnegative angular gap between successive u_i (total 2π) and l_i=||w_i−w_{i+1}||. Then a_i l_i≥2g/R, since chord length ≤ arc length. The perimeter of a convex hull in the R-disk is at most 2πR (for a segment count its length twice; the support-width integral yields the same bound). Cauchy–Schwarz gives
    p sqrt(2g/R) ≤ Σ_i sqrt(a_i l_i) ≤ sqrt(2π·2πR).
Thus R²≥p²g/(2π²) for p≥2. The argument uses every actual parent, not every query; a massive leaf bank need not force a quadratic site budget.

Independently, every one of the n−1 competing logits is at least −2R² below the winner (both scores in [−R²,R²]). Therefore (n−1)e^(−2R²)≤δ/(1−δ), i.e.
    R²≥(1/2)log((n−1)(1−δ)/δ).
For p=1 this alone controls the displayed order. For p≥2 combine the two lower bounds via max≥half their sum.

## Upper bound: keep at most 2p representatives then clone leaves
Let A=im f. It is forward closed. Retain all A and one non-A vertex for each parent having a non-A child. This is still a rooted forest on N≤2p vertices. A deleted vertex is a leaf and has exactly the same parent as its retained representative. If no deleted vertex exists, this is the original forest. The representative forest can be ordered so f is nondecreasing: concatenate components, then breadth-first layers with children grouped in parent order.

For completeness, construct the short-arc Gram chart. Choose equally spaced query angles θ_i in [0,ℓ] with fixed 0<ℓ<π/8 and Δ≈1/N. Place one increasing support threshold ψ_j for each consecutive pair of target indices j,j+1, in the middle third of the gap separating queries with f(i)≤j from queries with f(i)≥j+1. Multiple thresholds can occupy the same gap (no queries there). Use exterior gaps of width Δ for empty sides. Choose positive radii r_i so the adjacent target dot ratios equal 1 exactly at ψ_j. The log-ratio derivative is tan(θ−θ_j)−tan(θ−θ_{j+1})≥Δ. The log radius change between adjacent targets has magnitude O(Δ) by the bounded tan on the short arc; with r_1=1, all radii are between fixed positive constants c,C. Hence along every query's target sequence the score rises to its parent and then falls, each adjacent score gap ≥c_0/N². All unscaled dot products are positive and uniformly bounded away from 0.

Now shrink every retained non-A vector by one constant η>0 chosen so η C²≤c² cos(ℓ)/2, and for each removed leaf insert a copy of the shrunken vector of its retained representative. For every query its direction has not changed, and it is scaled by either 1 or η. Against A targets the adjacent comparisons inherited from the old ordered chart give a drop at least c_1/N² per active-target step away from the winner; omitted intermediate leaf indices can only increase the gap in the old score sequence. Each leaf candidate, including identical copies, lies at least a fixed c_2>0 below the winning score: divide by the query's original radius scale (1 or η), compare winner ≥c² cosℓ to leaf ≤η C², and multiply back by at least η.

Multiply all vectors by √B. The sum of erroneous softmax ratios is bounded above by
    2/(exp(c_1 B/N²)−1) + n exp(−c_2 B).
The first term is two geometric tails over active targets; the latter is the actual multiplicity of inactive leaves. Taking B=O(N² log(1/δ)+log(n/δ)) makes this sum ≤δ (sufficient for mass≥1−δ). All max squared norms are O(B). This proves the matching order. A one-site chart can simply use the vector (1,0).

## Infinite limit obstruction
For a countably infinite forest with a bounded Gram embedding, the ordinary infinite softmax sum diverges in each row: all logits are bounded below. Even if a nonuniform summable prior is supplied, a fixed finite temperature and a uniform positive lower bound on winning masses cannot survive infinitely many distinct targets. More strongly, along a path of strict nonself wins the self-versus-parent margin g_i satisfies 2g_i ≤ ||v_parent||²−||v_i||², by 2 v_i·v_parent ≤||v_i||²+||v_parent||². Thus their sum is at most R²/2 over an arbitrary ray. This is compatible with Euler's bounded countable unique-winner chart, because it has neither uniform margins nor a normalized infinite unweighted softmax. It supplies no proof that the known terminal Collatz basin contains all positive integers.

Archive lenses: [Cartan active/dark norm ladder](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/05-knowledge/results/cartan_dimension_ladder_s95.md) separates active from dormant dimensions; here active targets carry the actual angular packing while dormant leaves only contribute multiplicity. [Lagrange's pooled prime score face](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/05-knowledge/results/lagrange_merged_prime_total_face_and_wedge_20261211.md) integrates a softmax variance over the actual slope span; here the angular span is similarly bounded, but the score margin is a two-sided neighbor read, not an integrated covariance. [Hadamard's biased four-color birthday law](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/research/hadamard-biased-four-color-birthday-quadratic-coupling-20261223.md) retains repeat multiplicity beyond the reduced state bank; analogously cloned leaves affect the denominator even when they add no target geometry.
