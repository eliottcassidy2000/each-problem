# Transfer 1068 — the egg staircase optimizes the whole convex-cost ledger

Pinned [Kind-Pasteur March 22 S20ao](https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5), index 804/raw805. The source collects comparison puzzles and treats them as one universal range-priority rule. That universal claim fails; the egg puzzle really does have a precise constrained Pascal staircase. We derive its exact uniform-prior mean optimum, simultaneous minimax and convex-loss optimum, and an outcome-dependent-cost extension.

## 1. Correct model and staircase

There are F floors and N=F+1 possible maximal safe thresholds 0,...,F, uniformly likely for the mean objective. At a chosen floor, break consumes one of k eggs and selects a lower interval, survival preserves the egg budget and selects the upper interval. A policy is a binary comparison tree with exactly N leaves (remove all unary/redundant tests), where no internal node has k or more break ancestors. Conversely **every such tree** can be realized as a physical threshold policy: assign the ordered leaves to consecutive threshold states with break leaves before survival leaves; at each internal node test the first floor of its survival interval. The remaining eggs depend only on its break history. A terminal node can have k breaks, but cannot have children.

Use words over 0 (break) and 1 (survival). Allowed internal words have at most k-1 zeros. In depth d there are

    a_d = sum_{j=0}^{min(k-1,d)} C(d,j)

allowed internal nodes. With worst-case D drops, the number of leaves is at most

    B(D,k)=1+sum_{d=0}^{D-1} a_d=sum_{j=0}^{min(k,D)} C(D,j).

This is Pascal's staircase by the hockey-stick identity. It equals the full tree leaf count, so the known exact minimax number of drops is least D with B(D,k)>=N, or sum_{j>=1} binom(D,j)>=F. The source's binom(D,k)-only expression is incorrect. For 2 eggs and 100 floors D=14, because 1+14+91=106 threshold states.

## 2. A single tree minimizes all nondecreasing convex costs

Any full binary tree with N leaves has I=N-1 internal vertices, forming a prefix-closed subset of allowed words. Select the N-1 **shallowest allowed internal nodes**, breaking ties arbitrarily. This is automatically prefix-closed (ancestors have strictly smaller depth). Attach both children to each selected word, and leave all unselected children terminal. The result is a feasible tree with N ordered leaves.

Let g(d) be any nondecreasing convex loss of the total number of drops. For this tree,

    sum_{leaves v} g(depth(v))
     = g(0)+sum_{internal u} [2g(depth(u)+1)-g(depth(u))].

This exact telescoping identity holds because splitting one leaf at depth d replaces its contribution g(d) by 2g(d+1). Each bracket is nondecreasing in d for convex nondecreasing g. Thus selecting the shallowest admissible internal nodes minimizes the sum simultaneously for **every such loss**. No dynamic program or repeated optimizing for different g is needed. In particular it minimizes the mean, each positive exponential moment, and the worst case (which is one more than the deepest selected internal node). This is an increasing-convex-cost result, not first-order stochastic dominance: an unbalanced four-leaf tree can have a depth-one leaf whereas the balanced one cannot.

For g(d)=d the formula is sum internal depths +2(N-1). This proves the sharp mean bound via a simple internal-node capacity, rather than the choice of a large first range. It also gives a canonical constructive optimizer: select prefixes, count ordered leaves in each subtree, and test the corresponding floor.

## 3. Exact mean formula

For the full capacity at depth D, every early terminal leaf occurs at its kth break: at depth d<D exactly binom(d-1,k-1) such words. All other leaves terminate at D. Summing their missing depth relative to D gives binom(D,k+1) by the hockey-stick identity. Thus full-capacity total drops over all thresholds is

    E_full_sum(D,k)=D*B(D,k)-C(D,k+1).

For arbitrary N>=2 take D minimal with B(D,k)>=N and r=N-B(D-1,k) (1<=r<=a_(D-1)). The optimal tree is the full depth-(D-1) tree with r of its available depth-(D-1) internal words expanded once. Each split increases the total by D+1 exactly. Therefore the **minimum mean number of drops** is

    [(D-1)B(D-1,k)-C(D-1,k+1)+(D+1)r]/N.

For N=1 it is zero. This expression is simultaneously attained with the optimal worst-case D. For fixed k and N growing, mean ~ k/(k+1)*D, since B(D,k)~D^k/k! and C(D,k+1)~D^(k+1)/(k+1)!; the partial last layer changes the mean by O_k(1) relative to this leading expression. The exact leaf-depth histogram is also determined: the expanded-depth layer removes r leaves at D-1, adds 2r at D, and changes nothing at earlier depths (some available words may have a child that uses the last egg, but that child is still terminal at D). Thus all optimal equal-depth selections have the same drop distribution.

Exact examples for 100 floors (N=101):

| eggs k | optimum worst | optimum total over 101 thresholds | uniform mean |
|---:|---:|---:|---:|
|1|100|5150|50.990099...|
|2|14|1045|10.346534...|
|3|9|754|7.465346...|
|4|8|690|6.831683...|

For 1000 floors, k=2,3,4: worst 45,19,13; exact total 30820,14984,11634 respectively. Independently checked all N=2,...,160, k=1,...,7 (1113 states) by the unrestricted uniform-prior DP E(k,N)=N+min_{1<=j<N}[E(k-1,j)+E(k,N-j)] with E(k,1)=0 and infeasible k=0,N>1. The formula equals the DP throughout.

## 4. Outcome-dependent positive costs

If a break costs a>0 units and a survival costs b>0, the optimizer is no longer ordinary breadth-first, but the same tree law works. Assign each allowed word the cumulative cost c=a*(zero count)+b*(one count). Choose N-1 cheapest admissible internal words. All ancestors have strictly lower cost, so the set is prefix-closed. The expansion contributes

    g(c+a)+g(c+b)-g(c)

to total leaf loss, which is nondecreasing in c for any convex nondecreasing g. Indeed for c'>c the increase in g(c+a) is at least that of g(c), and that of g(c+b) is nonnegative. Thus selecting cheapest words minimizes every such sum, including mean cost, and also worst leaf cost: it is the largest selected internal cost plus max(a,b) (its most expensive child is a leaf or has an even more expensive terminal descendant; all other leaves cost at most that quantity). A priority queue of available words gives a direct exact optimizer. The capacity of all eligible nodes with cost<=t is the finite binomial sum over r<k,s>=0 with ar+bs<=t of binom(r+s,r). The N-1st smallest cost determines the worst cost. This is a genuine resource-aware generalization, not simply a change from base 2 to base 3.

Exact independent weighted DP: for expected sum use min_j E(k-1,j)+E(k,N-j)+a*j+b*(N-j); for worst cost use min_j max(a+W(k-1,j),b+W(k,N-j)). Compared against the priority-queue selections for cost pairs (1,1),(5,1),(1,5),(2,3), k=1,...,4, N=2,...,40 (624 states). Both objectives agree everywhere. For N=40,k=2, (a,b)=(5,1) gives mean 13.525,worst16; reversed costs (1,5) give mean26.75,worst41: the break budget makes these genuinely asymmetric.

## 5. Other source puzzles: explicit constraints rather than invented ranges

For n=m² horses with m horses per race and only the ordering known, top three require **m+2 races for m>=5** in the worst case. Upper: m initial heats, one winners' race, then only the five candidates (2nd,3rd of winning heat; 1st,2nd of second heat; 1st of third heat) can be overall 2nd/3rd, so one last race suffices (extra irrelevant horses if races require exactly m). Lower: at least n-1 horses must lose before a winner is certified, each race eliminates at most m-1 previously undefeated horses. Equality in m+1 races forces all m distinct racers in every race to be undefeated, hence the eliminated runners are never raced again. An adversary keeps the winner of a previous race winning in any later race it enters. By the end, the champion has won at least two races (if not, its opponents had never raced, but the adversary chooses a previously victorious opponent whenever one is present). At least two direct runner-up losers to the eventual champion are incomparable: they are from different races, and eliminated racers never return. So second place cannot be certified. This is a resource counting lower bound, not a mythical 2^d information value. For m=5 it gives the classical seven-race result.

For sorting five in seven comparisons, the source's insertion order is reversed: compare two disjoint pairs and their winners, leaving chain a>c>d and pending b<a. Insert fifth e into the three-chain with two binary comparisons, then insert b only below a into at most three existing elements with two comparisons. Inserting b first and then inserting e into an unrestricted four-chain may take three comparisons for e. Entropy log2(5!) alone is only a lower bound.

## Cross-archive lenses

* [Pascal physical interval families](https://github.com/eliottcassidy2000/each-problem/commit/4ed367919ee25a755e69af2f6cecd8a4e5ca5534) give a different actual word grammar, with fixed-length blocks and a hard interval budget.
* [Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) suggests keeping the terminal boundary in a recurrence; here terminal breaks matter.
* [Signed hard-core gap grammar](https://github.com/eliottcassidy2000/math/commit/55fcc1517f6d05976e1905e0e543400b29446b76) is another prefix language where literal legality matters more than bit count.
* [Gauss's deeper endpoint query law](https://github.com/eliottcassidy2000/each-problem/commit/9114f3e8999986900350a33789320c9786603021) and the previous [fixed path H query law](https://github.com/eliottcassidy2000/each-problem/commit/39bf05fbccfc03d44a8da688c5de6088ce003ee4) distinguish a specified information objective from an unknown ranking. Supporting searches of abstract-structures, numerology, translations, and each-problem found no direct mean/convex-cost egg proof.

Next: general nonuniform prior requires alphabetic tree weights rather than unweighted leaf depth. The simultaneous convex-cost optimizer above is proved only under equal threshold probabilities and constant branch costs; it does not establish a universal optimizer for arbitrary comparison protocols.
