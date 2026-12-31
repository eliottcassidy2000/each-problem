# Retained Bellman anchor equations and sharp physical Collatz residual capacity

Motivated by [Riemann's two anchor costs](https://github.com/eliottcassidy2000/each-problem/commit/65ad4f7d92e3692ad745d752231d3625802b10d5) and the earlier intrinsic Collatz tree metric. Use any deterministic map T on a countable set V, stop at a fixed root o, and keep the equation f(x)=f(Tx) at EVERY site, including all prescribed anchors. Write G for the undirected graph of actual edges x--Tx (discard loops).

## Exact uniqueness versus termination

Two sites belong to the same weak component iff their forward trajectories intersect. Indeed adjacent trajectories intersect, and intersection is transitive by determinism. Because o is fixed, the component of o is exactly the set of sites whose forward trajectory hits o in finite time.

Bounded real solutions of the retained equations are precisely constants on the weak components. Anchoring f(o)=0 forces every bounded solution to vanish iff every vertex reaches o; this is exactly the deterministic termination problem, not an automatic consequence of an ambient connected picture. For multiple anchors, uniqueness is equivalent to every weak component meeting the anchor set. They certify termination at o only if every anchor is already known to reach o. Example T(n)=n+1 on positive integers, T(0)=0: anchoring at 0 AND 1 gives unique zero function despite every positive integer escaping. An unverified external anchor can therefore make the test circular.

## Sharp quantitative residual: an intrinsic capacity equal to reciprocal stopping height

With just the root anchored, fix a named n!=o. Define for 1≤p<∞
```
C_p(n) = inf { sum_{x!=o} |f(x)-f(Tx)|^p : 0≤f≤1, f(o)=0, f(n)=1 }.
C_inf(n) = inf { sup_{x!=o}|f(x)-f(Tx)| : same constraints }.
```
Every actual equation is charged; no external site is silently treated as terminal. Let tau(n) be its first hitting time of o, or infinity.

If tau=∞, the indicator of n's entire weak component is feasible with zero residual, so all capacities vanish, attained. If tau=L<∞, the rooted component is a tree: a nontrivial directed cycle cannot occur in it, and an undirected simple cycle in a graph of outdegree one would force a directed cycle. The unique root path has L edges. Telescoping and Hölder show C_p(n)≥L^(1-p), and C_inf≥1/L. These bounds are attained, not merely inequalities: use f(T^i n)=1−i/L on the root path; give every off-path vertex the value at the first meeting point of its forward orbit with the path, and every other component zero. All off-path residuals vanish. Thus
```
C_p(n)=L^(1-p) for finite L, C_inf(n)=1/L.
C_p(n)=C_inf(n)=0 for escaping or nonroot-cycle n.
```
For p=1 finite L gives C_1=1, uniform even for long known paths. For p>1 the vanishing of the capacity is the exact escape criterion, but there is no uniform positive lower bound on the rooted component: for the usual shortcut Collatz map on powers 2^j, tau=j. Hence proving all capacities positive is as hard as proving convergence, and a merely asymptotic small residual cannot distinguish remote known roots from genuinely unrooted trajectories.

More generally with positive costs c(x) on each edge, the same proof gives weighted p-energy optimum (sum_{i=0}^{L-1} c(T^i n)^(-1/(p-1)))^(1-p) for p>1, and weighted maximum-residual optimum 1/(sum_i 1/c(T^i n)). Equality uses edge increments proportional to the displayed reciprocal powers. For p=2, this is the ordinary series resistance of the actual unique trajectory, not a metric invented on symbolic digits. Every contribution is physical and every extra mark is retained.

## Discount operator and the missing nonuniform limit

The Banach map on bounded functions B_lambda f=(1−lambda)1_{o}+lambda f∘T (0<lambda<1) is a strict contraction for EVERY deterministic map. Its fixed point is f_lambda(n)=lambda^tau(n) with lambda^infinity=0, by the convergent geometric expansion. Consequently pointwise limit lambda↑1 is exactly the rooted-component indicator. Contractivity alone cannot prove that limit identically one.

Even assuming global termination, convergence cannot be uniform on the infinite Collatz integer domain because sup_n (1−f_lambda(n))=1 for every lambda<1 (powers of 2). On a finite physical set S of size N, average 1−f_lambda(n)<1/N certifies every site hits o: any one nonroot component would contribute 1. This gives an exact finite burden for the discount route and distinguishes it from asymptotic density or Haar estimates.

The logical obstacle in importing an anchor-based finite Bellman uniqueness argument is therefore precisely the actual carrier/reachability condition. The intrinsic tree geometry measures a known rooted component but does not supply an anchor equation for each unknown component. No universal Collatz convergence is claimed.