# Transfer 1087 — uniform lattice scores have a giant strong block and two geometric end tails

Source [Kind-Pasteur March 22 S20bf](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee), reconciled index 823, raw 824. The archive conflates sorted score sequences, named lattice points, volume and tournament isomorphism classes. Its Cayley/permutohedral insight leads to an exact whole face-stratum law, and a limit law different from uniform random tournaments.

## 1. All lattice points and the forest polynomial

For integer q≥1, let P_n(q)=Σ_(i<j) q[e_i,e_j]. An integer point is realizable as named scores by assigning each pair an integer share x∈[0,q], with complementary share q−x. Indeed start with any real assignment in the zonotope fiber. The graph of fractional edge variables has minimum nonzero degree at least two because every incident sum must be integral. Perturb around a cycle with signs preserving sums until at least one edge reaches an integer; iterate using nearest integers as bounds. This proves integer realization. At q=1 these are precisely the named tournament score vectors; q is a dilation, not a fractional alphabet parameter.

Write L_n(q)=#(P_n(q)∩Z^n). Then the graphical zonotope forest polynomial is
L_n(q)=Σ_(forests F on [n]) q^|E(F)|.
Here is a direct proof to avoid treating volume as a lattice count. Translate to a sum of root segments [0,q(e_i−e_j)]. Select a nonzero primitive root v. Delete its segment, or project all other segments along it in the quotient lattice (contract the graph edge). On each integral quotient point in that projection, the old zonotope intersects its line in a nonempty closed interval. Adding [0,qv] adds exactly q integer points to that line, even if the original interval contains no integer. Thus L_G=L_(G−e)+q L_(G/e). Contracted roots are again primitive between identified vertices, or zero loops which contribute nothing. This is exactly the forest deletion-contraction recurrence, including parallel edges and base case edgeless. The leading coefficient n^(n−2) is the lattice-measure volume (Euclidean volume divided by the covolume sqrt(n) in the sum-zero lattice; the convention multiplying by (n−1)! is different). It is not the number of lattice points at q=1.

Let U(z)=Σ_(k≥1) k^(k−2) z^k/k!, with the one-vertex convention 1. Labeled forests as sets of trees give the exponential generating function
L(z,q)=Σ_(n≥0) L_n(q) z^n/n! = exp(U(qz)/q).

## 2. Interior and exact number of score blocks

The score inequalities are s(S)≥q binom(|S|,2) for every nonempty proper S, and total q binom(n,2). They characterize P_n(q): a linear support functional sorted by its coefficients decomposes into prefix sums and the total, so these inequalities imply the same support bound as the vertex obtained by assigning every pair's full q to the larger coefficient. Therefore all proper inequalities strict is equivalent to relative interior (n=1 by convention).

Every collection of tight proper subsets is a chain. Indeed for incomparable S,T, the lower bounds for union/intersection exceed the sum of those for S,T by q|S−T||T−S|>0, contradicting equality of sums. Their successive differences give a uniquely ordered partition of the labels. Tightness forces every cross pair to give its entire q to the higher-scoring block. The within-block scores, after subtracting those fixed external wins, are interior points of the corresponding smaller permutohedron. Conversely any such list of labeled interior scores yields exactly that chain: equality at a block boundary, no other equality inside. This is a literal finite decomposition into faces, not an identification of a score point with a whole face. At q=1 the blocks are precisely the strongly connected components (ordered from sink to source) of EVERY realization of the score, since a tournament is strongly connected iff no proper subset loses every cross arc.

Let I_n(q) count interior points, I(z,q)=Σ_(n≥1) I_n(q)z^n/n!. Nonempty ordered partitions with interior data give
L(z,q)=1/(1−I(z,q)), hence I(z,q)=1−exp(−U(qz)/q).
Thus I_n(q)=Σ_F (−1)^(c(F)−1) q^|E(F)|, where c is number of components. More importantly the entire named score-block histogram is
L_(n,r)(q)=n! [z^n] I(z,q)^r.
For r=0 use only n=0. This gives the bivariate series 1/(1−y I(z,q)) without enumerating tournaments. It differs from the f-vector of the polytope itself, which weights all faces once regardless of how many lattice points lie in them.

Exact finite checks: at q=1, n=3..6 named points are 7,38,291,2932, not the source's sorted counts 2,4,9,22. The block histograms for r=1..n:
n=3: (1,0,6)
n=4: (6,8,0,24)
n=5: (51,60,60,0,120)
n=6: (560,632,540,480,0,720).
At q=2,n=4: (79,62,36,24), total 201. At q=3,n=4: (314,176,72,24), total 586.
All 38,792 integer edge-share assignments at q=1,n=1..6 and q=2,3,n=1..4 were enumerated, deduplicating by **named** score. Sorting each named score and checking the tight prefixes gives the exact forest/sequence histogram. The result also shows that the quotient by permutations is a score-orbit object, not the tournament metagraph: at n=5 the source itself has nine sorted scores but there are twelve unlabeled tournaments. Hamilton paths are not poset linear extensions for a cyclic tournament.

For the source's reduced-word correspondence, staircase SYT counts begin 1,2,16,768,292864 at n=2,3,4,5,6: its table is shifted by one from n=3 onward. The hook length for staircase position (i,j), 1≤i≤n−1, 1≤j≤n−i, is 2(n−i−j)+1. The formula binom(n,2)!/∏ hooks counts adjacent-swap shortest paths on transitive orientations, not arbitrary possible arc-by-arc additions. The Eulerian h-vector and face counts in the source concern the geometric permutohedron, not Hamilton-count multiplicities.

## 3. A limit theorem for uniform named lattice points (NOT uniform tournaments)

Fix q≥1. Put ρ=1/(eq) and a=1/(2q), p=e^−a. Using the rooted-tree equation T=x exp(T), the unrooted tree identity U=T−T²/2 (or directly xU'(x)=T and integration) gives U(1/e)=1/2. The rooted-tree solution tends to 1 as x increases to 1/e.

Set A_n=[z^n] U(qz)/q times ρ^n. Stirling gives A_n~(q√(2π))^−1 n^−5/2, and Σ A_n=a. For fixed k≥1, (A^{*k})_n/A_n→k a^(k−1). Here are elementary tail details: splitting a convolution at indices ≤H, ≥n−H and its middle, the middle relative to A_n is at most a constant times Σ_(j>H) A_j because at least one index is ≥n/2 and the regularly varying coefficients there are bounded by a constant times A_n. First n→∞ then H→∞ gives the two-fold formula; induction yields the fixed-k version with convolution sequences having the same asymptotic tail. Also A*A≤C A pointwise, so A^{*k}≤C^(k−1)A for all k; this justifies summing the coefficient series for exp(cU(qz)/q) for any fixed real c, including negative c. It follows that for any finite linear combination g of such exponentials, [z^n] g(U(qz)/q) ~ g'(a) A_n ρ^−n when g'(a)≠0 (otherwise the ratio tends to zero).

Therefore
L_n(q) ~ e^a q^(n−1) n^(n−2),
I_n(q) ~ e^−a q^(n−1) n^(n−2).
Uniformly sampling a NAMED lattice score point, the probability of an interior point tends to e^(−1/q), and the number R_n of score blocks converges to
Pr(R=r) = r p²(1−p)^(r−1), r≥1.
Indeed g(u)=(1−e^−u)^r is a finite linear combination of exponentials, with derivative r e^−a(1−e^−a)^(r−1); divide by the L coefficient. The limiting probabilities sum to one, proving convergence in distribution. In particular at q=1 the limiting strong fraction is e^−1 and the mean of the limiting block law is 2√e−1; it is not a Poisson count of forest components.

There is a stronger giant-block interpretation. The coefficients B_j=I_j(q)ρ^j/j!, j≥1, are nonnegative, sum 1−p, and have the same power-law tail as p A_j. Fix the left and right numbers l,r≥0 and fixed small block sizes j_1,...,j_(l+r) with total s. For large n the ordered remaining block has size n−s, uniquely largest. The probability of this event is
(n! product I_j/j! * I_(n−s)/(n−s)!)/L_n → p² product B_j.
Summing over fixed end counts and sizes gives total mass p²/(1−ΣB_j)^2=1. Hence a single block contains n−O_P(1) vertices; the counts to its left and right converge to **independent** geometric counts of failures before success p, and the small block sizes given those counts are independent with mass B_j/(1−p). The mean of the limiting total small size is 2/q, since ρ I'(ρ)=p/q; this is the mean of the limiting variable, not a claim of convergence of finite-n expectations. At q=1 the distinction from uniform random tournaments is decisive: all score fibers weighted equally, not by their vastly different numbers of orientations.

## Archive lenses

- [Shannon's named forest multipartite tree sampler](https://github.com/eliottcassidy2000/math/blob/ac1018409fb2ea3bd902dfe3246bd77640ce6764/research/shannon-forest-multipartite-tree-root-color-law.md): actual labels and the exact tree bijection justify its uniform law; the forest polynomial here gives a lattice count, not a uniform tournament sampler.
- [RMQ/LCA hook weights versus multiplicity](https://github.com/eliottcassidy2000/math/blob/ac1018409fb2ea3bd902dfe3246bd77640ce6764/05-knowledge/results/session56_rmq_lca_connections_20261025/CONNECTIONS.md): Cartesian tree shapes and their different permutation preimages illustrate exactly why a uniform quotient needs a different law.
- [A000568 tree-sector center recursion](https://github.com/eliottcassidy2000/math/blob/ac1018409fb2ea3bd902dfe3246bd77640ce6764/research/erdos-a000568-tree-sector-two-endpoint-center-recursions.md): rooted/unrooted dissymmetry under different parity constraints is a separate marked tree dictionary; the present labeled unrooted U yields independent two-sided geometric tails, not unlabeled automorphism counts.

Supporting-repository searches for a duplicate gave none. The next test is whether the two-tail law can be combined with Hamilton multiplicative ordinal joins to estimate the uniform-score (rather than uniform-board) Hamilton distribution, with the unknown conditional count on the giant block kept explicit. No Chan–Pak or other open conjecture is proved.
