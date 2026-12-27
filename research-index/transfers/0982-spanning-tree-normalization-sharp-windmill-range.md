# Transfer 982 — the arbitrary spanning-tree normalization has a sharp full uncertainty interval

Source [Kind-Pasteur March 21 S19g, conductivity index κ](https://github.com/eliottcassidy2000/math/commit/6d528e234f9672b6471776d0f5c402d9fe868cb8), raw719/index718. For a connected graph G, spanning tree T and fugacity x>=0, κ_T(G,x)=I(G,x)/I(T,x) is a valid relative partition function. It is not generally a graph invariant without a prescribed tree rule and the suggested 3/4 material threshold fails even for a single fixed graph. These are graph probability/electrical idealizations, not empirical material classification.

## Exact universal cycle-budget interval

Fix x>0, let p=x/(1+x), c=1-p²=(1+2x)/(1+x)², and let β=|E(G)|-|V(G)|+1. Then for every spanning tree T,

    c^β <= κ_T(G,x) <= 1,

with both inequalities strict if β>0 for a finite connected simple graph. (β=0 gives1.) Proof: construct G from T by adding β missing edges, one at a time. Adding uv keeps exactly the configurations in the old hard-core measure that do not occupy both u,v. Conditional on every other site's occupancy, u and v are independent because they are nonadjacent before adding the edge. If both available, their individual occupancy probabilities are p, else the joint event has probability0. Thus P(both)<=p². Multiply the exact ratio over the sequential additions. Strictness below holds because an endpoint has at least one neighbor in the connected old graph whose occupied-singleton event has positive probability, blocking it. Strictness above follows because {u,v} alone before the edge addition is a positive-weight independent set. This extends immediately to site-dependent fugacities with lower factor product_{added uv}(1-p_u p_v). No arbitrary correlation-independence assumption is needed.

The lower and upper bounds are SHARP simultaneously for two spanning trees of the SAME connected graph at every β>=1.

## Literal windmill family

Let G_(β,k) consist of β triangles sharing one central hub h, with distinct peripheral pairs (a_i,b_i), plus k additional independent leaves attached to h. There are N=1+2β+k vertices and cyclomatic number β. In any spanning tree of this graph, exactly one of the three edges of each triangle is omitted. Let j be the number of triangles in which an edge incident to h is omitted (rather than a_i b_i). Conditional on hub occupancy, the partition functions are exactly

    I(G)= (1+x)^k (1+2x)^β + x,
    I(T_j)= (1+x)^(k+2(β-j)) (1+2x)^j + x(1+x)^j.

The first term counts configurations with hub unoccupied. In G both peripherals are joined; in T_j, β-j pairs are free and j pairs still joined. With hub occupied, T_j leaves the j distal vertices free and blocks all other sites. There are binom(β,j) 2^j distinct spanning trees of this type.

I(T_j) decreases with j: the forward difference is

    I(T_(j+1))-I(T_j)
      = x²[(1+x)^j - (1+x)^(k+2(β-j-1))(1+2x)^j] <=0.

Hence κ_T is increasing in j, from the star normalization to the all-two-edge-path normalization. For fixed β, let k→infty. At j=0 the ratio tends to c^β, and at j=β it tends to1. For x=2, c=5/9, which is strictly less than3/4 already at β=1. More concretely β=1,k=1 gives a triangle with one pendant leaf: I(G,2)=17. One spanning tree is the star with I(T,2)=29, while another is P4 with I(T,2)=21. The two ratios 17/29≈.586 and 17/21≈.810 classify the SAME graph on opposite sides of the proposed .75 threshold. For arbitrarily large β the star ratio approaches zero exponentially while the other tree gives nearly one.

## A genuine electrical counter-observer

Treat the windmill graph as an ordinary network of unit resistors. Between a_1 and b_1, effective resistance is exactly2/3, since the direct resistance1 is parallel to the two-edge path via h of resistance2. Every other ring and pendant leaf meets this network only at h; each carries zero net current in the unique voltage solution on that branch (all vertices take the hub potential). Therefore the terminal conductance stays exactly3/2 independently of β,k, and cannot distinguish which spanning tree is used in the partition normalization. Thus even in an explicit classical resistor model, a fixed two-terminal electrical quantity coexists with the full limiting κ ambiguity. The index does not by itself determine literal conductivity.

## If a random spanning tree is chosen, average and typical involve different rates

The uniform random spanning tree of this windmill chooses its omitted edge independently and uniformly in each triangle. Thus J~Bin(β,2/3). For fixed x>0 and β→infty, uniformly in j and all k>=0,

    κ_(T_j)=c^(β-j)[1+O_x(((1+x)/(1+2x))^β)].

To see this, divide numerator and denominator by their hub-unoccupied terms; the extra denominator ratio is bounded by x((1+x)/(1+2x))^β, and the numerator by the same quantity. Consequently

    E κ = [(2+c)/3]^β(1+o(1)),
    E log κ = β/3 * log c + o(1),
    (log κ - β log(c)/3)/(|log c| sqrt(2β/9)) -> standard normal,

using ordinary binomial concentration/CLT. For x=2 the mean rate is (23/27)^β whereas the typical (geometric mean) rate is (5/9)^(β/3). The arithmetic mean is exponentially larger by strict concavity of log. Thus prescribing uniform-tree averaging yields a real graph invariant but does not remove the distinction between average and typical normalizations.

There is a useful broader construction: begin with a star with many dummy leaves and m specified leaves, add an arbitrary simple seam graph F on those m leaves. For k dummy leaves tending to infinity the star normalization tends exactly to I(F,x)/(1+x)^m, since the hub is suppressed and the named leaves become independently occupied Bernoulli(p). Any independent-set event on the chosen seam graph is realizable by this common hub construction. The matching seam gives the universal lower cycle-budget endpoint.

## Replay and cross-index

Exhaustively enumerated all 771 connected labeled graphs of orders2..5, all of their spanning trees, at fugacities1,2,3 (24,405 graph/tree/fugacity tests), by counting all vertex subsets with exact integer weights. Every tree ratio was1 and every positive-cycle-budget inequality was strict. Sharpness and windmill distribution follow analytically, not from extrapolating the census.

- [Recursive tree effective-resistance covariance](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/euclid-crypto125-rule30-recursive-tree-effective-resistance-covariance.md) keeps the actual electrical carrier and the uniform-tree law separate; this construction shows why an arbitrary spanning tree cannot be substituted for either.
- [Fermat bridge ladder and spanning-tree law](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/fermat-minimal-order-bridge-ladder-spanning-tree-law.md) compresses a gate with an exact effective resistance; pendant branches here are a different, literal zero-current compression.
- [Nemenyi retirement spanning-tree ratio](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/nemenyi-ternary-retirement-exact-spanning-tree-ratio.md) distinguishes matching graph sizes and normalized ratios; the windmill holds the entire graph fixed while varying only normalization.
- [Transfer981 endpoint approximation](https://github.com/eliottcassidy2000/each-problem/commit/9e1cb3b78eee8300ea343dbdfcf4f417facd1c4e) has two scales for approximating seam mass; [Ramanujan's high-fugacity extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798359418427789) retains the rare endpoint cell. The new hub model has an exact conditional independent law, but mean and typical tree choice are still different.

Searched abstract-structures (spanning tree ratio; rate-limited), translations (spanning tree independence), numerology (3/4 spanning tree), each-problem (spanning tree ratio), no indexed results on successful queries. No classification of real compounds or general conjecture proved.
