# Full finite-tree law and exact subcritical random-seam retention for two lanes

Direct response to [the isolated-star lower bound](https://github.com/eliottcassidy2000/each-problem/commit/b55a99b0694d3597460fc283bbc4f2ca87cdf7ef) and [the sparse common-seam problem](https://github.com/eliottcassidy2000/each-problem/commit/6215c30f86249d3742957ebbe20dc7d636d7a9f8). The same physical energy argument handles every fixed tree, not just stars. At subcritical and critical Kd→λ<=1 this suffices to determine the exact two-lane retention coefficient. No independent-edge assumption is made.

## Setting and inherited hypotheses

Use the same widened simultaneous good shells and near-maximizers A as in [Poisson isolation](https://github.com/eliottcassidy2000/each-problem/commit/db73318e5b0bc106df325c4ebbcbe93aa7d521db). Fix q>=2, N=qM, R=|A|, d=R/N. Consider only the first two disjoint lanes of length M. Put n=R/q (a real scale, with each lane size (1+o(1))n), and let J be the number of odd moduli between M and M+H. The potential bipartite graph G has edge x—y iff its positive difference is one of these moduli, which is also its literal label. Under the inherited estimates:

- every vertex has degree <=(1+o(1))m, m=dJ→∞;
- all but o(n) vertices in both lanes have degree (1+o(1))m;
- every interval of length O(H) contains O(m) occupied sites, and each enlarged physical bin of that length has additive energy O(theta*m³), theta=o(1).

The last bound follows from the source quarter-power estimate at physical-bin level by a fixed enlargement, exactly as in the star proof. All constants can depend on the fixed tree size but not on N. Select K independent uniform labels, with Kd→λ∈(0,∞). Keep a potential edge iff its label was selected at least once. This graph is not an independent-edge model.

## 1. Every fixed bipartite tree appears with its tree weight

Let T be a fixed nonempty finite tree with named lower/upper coloring, v=k+1 vertices and k edges. Count physical embeddings into G respecting that coloring. There are (1+o(1)) n m^k injective labeled embeddings. Upper bound by rooting anywhere in its required lane, then growing along tree edges. Lower bound by the same construction, ignoring repetitions and atypical vertices: restricting each choice to a typical parent gives (1−o(1))m options; possible embeddings which touch one of the o(n) atypical vertices are o(n)m^k by re-rooting at its position; repeated vertices cost O(1/m) using bounded maximum degree at every extension. This is valid for fixed tree size even if local degrees are correlated.

Call an embedding admissible if all chosen labels are different and none causes an additional unwanted edge at any selected vertex. Every nonadmissible embedding has a specified chosen edge x—y, a different selected vertex v' and another occupied point z' in the opposite lane, with equal literal differences y−x=z'−v' (or its reversed-lane version). The case where the chosen edge itself is repeated is included. Incident labels are injective at a fixed physical vertex, so a genuine conflict has three distinct selected vertices and four distinct points in this parallelogram.

The whole tree lies within O(kH) of its root in residual lane offset because each tree edge changes residual offset by at most H; z' lies in the corresponding enlarged bin too. Bin the root offset at scale H. In each enlarged bin the number of such ordered quadruples is at most sqrt(E(lower)E(upper))=O_k(theta*m³). Choose any assignment of the conflict quadruple to those roles (constant number); the remaining v−3 selected vertices have O_k(m^(v−3)) possibilities by the uniform interval occupancy. Summing over O(M/H)=O(n/m) bins gives O_k(theta*n*m^k) inadmissible embeddings. Thus almost all embeddings are admissible. This argument uses the same named difference-energy bound as the star proof, but works for conflicts involving a vertex anywhere in the tree.

Divide by the color-preserving automorphism count aut(T) to count potential distinct copies. For an admissible copy let U be the union of all its incident labels, size <=v(1+o(1))m. The event that every k chosen label is sampled exactly once and all other samples avoid U has probability

    (K)_k/J^k * (1-|U|/J)^(K−k)
       >= (1-o(1)) (lambda/m)^k exp(-lambda v).

It guarantees an isolated component of the exact tree shape, with no unintended edge. Therefore for each fixed colored tree,

    liminf E[number of isolated components of type T]/n
       >= w(T) = lambda^(v−1) exp(-lambda v)/aut(T).

An isolated vertex is the k=0 instance. No claim about counts of cycles is needed.

## 2. For lambda<=1 this lower bound exhausts the entire vertex mass

Consider a two-type Poisson Galton–Watson tree, with alternating colors and mean offspring lambda and root color fixed. For any finite rooted colored tree its probability is lambda^(v−1) exp(-lambda v)/aut(rooted T), by multiplying the Poisson probabilities and accounting for permutations of equal child branches. Summing over root marks of a colored unrooted T gives number of vertices of the root color times w(T). The branching process is finite almost surely for lambda<=1: its extinction equation s=exp(lambda(s−1)) has only s=1 in [0,1] (also at lambda=1, by strict convexity). Therefore, summing across the two root colors,

    sum_T v*w(T)=2.

The actual two lanes have total (2+o(1))n vertices. For any finite set of shapes, the isolated component counts give the stated lower limits. Since no physical vertex belongs to two connected components, exhausting the finite-tree list shows the expected number of vertices outside a sufficiently large finite list is arbitrarily small relative to n. It also forces convergence of each fixed-shape expected count to its w(T). This avoids assuming exact equality in the isolation probability, which was only a lower bound. All other components, including cycles, account for o(n) vertices in the double-limit sense at every lambda<=1.

For the independence number alpha of the selected two-lane graph, the same exhaustion gives

    E alpha/n -> sum_T alpha(T) w(T).

Indeed selecting maximum independent sets in the listed components gives the lower bound; allowing every vertex of every remaining component gives the upper. Concentration follows exactly as in the star proof: changing one sample affects at most e(m1)+e(m2) physical edges and changes alpha by at most that quantity. The inherited thin second moment and Efron–Stein give Var(alpha)=O(K theta d R²)=o(R²). Hence the expected limit holds with high probability.

## 3. Closed formula from the tree messages

For a rooted tree, let p_message=1 if forcing the root into an independent set improves the best value relative to forcing it out; otherwise 0. Dynamic programming shows this is 1 iff no child sends 1. For a finite tree each directed edge carries the message of the component on its tail side after cutting that edge. The exact identity is

    alpha(T) =
      #vertices with no incoming positive message
      + #edges with positive messages in both directions.

To prove it, root the tree anywhere. The usual recursion counts 1 for each vertex whose children send no positive message. Including the parent message removes that count precisely if the two opposite directed messages are both positive. Sum these corrections over edges.

In the finite Poisson branching law let p be the probability of a positive root message. Each child independently sends it with probability p and the offspring count is Poisson(lambda), so

    p=exp(-lambda*p).

There is a unique solution in [0,1]. The same probability p is the limiting vertex contribution above; there are two root colors, giving 2p per n. For the edge term, split the marked edge of a colored tree into its two rooted trees. The edge-rooted weight factors as lambda times the two independent rooted Galton–Watson weights. This follows directly from the factor lambda^(v−1) exp(-lambda v) and the color-preserving automorphism count of a tree with a marked edge. Hence the mutually positive edge contribution per n is lambda*p².

**Theorem (same good-shell assumptions, 0<lambda<=1):**

    alpha/(R/q) -> 2p+lambda*p² in probability,  p=e^(−lambda*p).

At lambda=1, p=0.5671432904..., and the exact retained coefficient is 1.4559380927... before R/q, improving the isolated-star coefficient 1.399810.... For q=2 this is the actual optimum full random-bank retention fraction 0.7279690463... and deletion fraction 0.2720309537... . For q>2 it remains a rigorous lower bound for the whole parent by using only the first two lanes. Lambda=0 follows as a limit or directly by the vanishing expected edge count.

For lambda>1 the finite-tree weights no longer exhaust the whole vertex mass; this proof only evaluates the finite components there. The exact higher-density random-bank threshold, adversarial bank minimization, fixed-length asymptotic and both signed means remain open. The result is a two-lane matching/independence law for a label-correlated physical graph, not a citation of an independent-edge approximation.

## 4. The entire finite-tree contribution above criticality

For lambda>1 let s in (0,1) be the extinction probability, s=exp(lambda(s−1)), and p solve p=exp(−lambda*s*p). A Poisson(lambda) branching process conditioned to be finite is Poisson(lambda*s): the probability of k children conditional on extinction is proportional to e^(−lambda)lambda^k s^k/k!, whose normalizer is s. Thus the finite-tree vertex mass is 2s per n and the finite-tree edge mass is lambda*s² per n by the split-edge product argument. The exact finite-tree weight sum of independence sizes is 2s*p+lambda*s²*p², and its lower-lane vertex sum is s. Starting with the full lower lane and replacing its vertices in each finite isolated tree by a maximum independent set gives a nonnegative contribution for every tree type. The proved lower bounds on component counts and the same concentration of alpha yield

    liminf alpha/n >= 1−s+2s*p+lambda*s²*p², in probability.

This extends the star construction for all fixed positive lambda and agrees with the exact law when s=1. It does not evaluate independence inside a possible large component or establish equality for lambda>1. It also does not show that the lambda→∞ regime forces the full simultaneous-cleanup tariff, since the physical hypothesis and limit here fix lambda first.
