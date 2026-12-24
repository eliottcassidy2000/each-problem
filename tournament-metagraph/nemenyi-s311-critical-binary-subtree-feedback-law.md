# Critical binary-subtree law inside a neutral ternary tournament tower

Pass 326, Session311 (2026-11-13). Source [recursive symmetry atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/README.md). Its random group-size law is a different observer. Here the same neutral A/B leaf palette gives an exact stochastic recursion for *maximum transitive subtournament size*, including a surprising bounded critical deficit.

Use the literal eight-vertex leaf types B and A⇒K1 of S310, with equal full Q. Their minimum triangle transversals have sizes 1 and3 respectively (literal triangle lists and exact hitting sets in our S310 proof), so their maximum transitive subset sizes are 7 and5. At depth d, recursively cyclically join three equal-depth children by C3. Every leaf coloring gives same full slot polynomial; order n_d=8·3^d. For independent fair leaf colors, let M_d be maximum transitive subset size of the actual tournament.

In a cyclic join, no transitive subset meets all three children (one vertex each would form a directed triangle), and the union of any two transitive subsets from different children is transitive, because their cross arcs are uniform. Thus M_(d+1) equals the sum of the two largest child M's. Set D_d=(7·2^d−M_d)/2. Then D_0 fair on {0,1} and
              D_(d+1) = sum of the two SMALLEST of three iid copies of D_d.
This is an actual transitive-subtree optimization, not a symmetry group order heuristic.

## Critical exact law

P(D_d=0)=1/2 for every d: event is at least two zero children, so its update is 3p²−2p³, the majority map, fixed at p=1/2. Equivalently, at every depth exactly half the labeled leaf assignments admit the extremal all-B binary subtree (choose two children at every selected cyclic node). Probability not one of the two leaf colors alone controls this; subtree selection matters.

Let p_d=P(D_d=1). Conditional enumeration gives
   p_(d+1)=3/2·[1/4−(1/2−p_d)^2]
           = (3/2)p_d−(3/2)p_d².
Since p_0=1/2, p_d decreases to 1/3 (map increasing on [1/3,1/2], fixes 1/3, and is below identity above it). In particular tail at1 is ≤1/6 uniformly. For t≥1 let q_d(t)=P(D_d>t). If at least two children are ≤s, their sum≤2s, so
   q_(d+1)(2s)≤3q_d(s)^2.
By induction over dyadic thresholds (taking sup over d, and D_0≤1),
   sup_d q_d(2^j)≤ (1/3) 2^(−2^j), j≥0.
Hence all moments of D_d are uniformly bounded, with an exponential tail at ordinary integer t. Moreover D_1 stochastically dominates D_0 (zero mass equal, positive upper tail grows), and the recursion is coordinatewise monotone, so D_d increases in stochastic order and converges in distribution to a finite integer-valued D_infty. Uniform tails give convergence of all moments. In particular the exact leading law for random feedback deletion count is
     tau(T_d)=8·3^d−7·2^d+2D_d,
with an O(1) tight correction in probability and mean, while log Aut has an entirely different extensive register.

A further exact stationary atom: P(D_infty=2)=(sqrt(29)−3)/18. To see this, put x=P(D∞=2). One-zero triples contribute (3/2)[(1/6)^2−(1/6−x)^2]; all-positive triples with smallest two summing2 require at least two ones, contributing 3(1/3)^2(1/6)+(1/3)^3=5/54. Thus x=(1/2)x−(3/2)x²+5/54, whose only nonnegative solution is as stated. Atom at zero remains 1/2, at one exactly 1/3, despite ternary branching of labeled leaves.

Biased palette contrast: if probability of leaf B is u, the extremal zero-deficit event evolves by the same majority map; for u>1/2 its probability tends to1, u<1/2 tends to0. This is a true critical probability for the extremal transitive subtree, not a statement about ordinary class-weighted sampling or a claimed closed law for the biased positive deficit.

Exact integer replay: dynamic distribution counts at d=0..6 by convolving three independent count vectors and selecting sum of two smallest. Means 0.5,0.625,0.669921875,0.688978843...,0.698212802...,0.702761689...,0.705019812...; zero mass exactly1/2 at every layer. This is an exact distribution recursion justified by the literal modular geometry. No extrapolation used for stationary law.

Historical bridges: S309 minimum triangle-hitting set, S310 equal-Q but different transversals, S284 ternary group stabilizer CLT (distinct ensemble), S292 random port stopping, and the Rule90/majority distinction in cellular automata. The majority event is the top binary subtree inside a growing ternary tournament; no identification with prime normality, Gilbreath, or ordinary Collatz. Chan–Pak remains open.