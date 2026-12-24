# Rotation 542 — S108g: the anti-succession penalty conditioned on block density

The historical [S108g](https://github.com/eliottcassidy2000/math/commit/d03644f1e4e94a74e8519c738df178b439fe4667) describes maximal ascending consecutive blocks but does not fully separate block ordering from singleton seam restrictions. The old global identity is false; [rotation 539](https://github.com/eliottcassidy2000/each-problem/commit/5f4b4c28e2699b550adb35202a8c7f5adef9a18e) proves exact fixed-deficit coefficients. Here we study the opposite regime where the number of blocks may grow proportionally to n.

Let a uniform permutation of [n] be conditioned to have exactly n-b forward successions. Let Y count its reverse successions. If b→infinity with b/n→alpha in [0,1], then

    Y => Poisson(alpha²).
    Pr(Y=0 | forward successions=n-b) → exp(-alpha²).

In particular, the ratio of restricted to unrestricted succession coefficients at this varying degree tends to exp(-alpha²), not simply exp(-1) throughout the whole spectrum. If b=o(n), including fixed b, the conditional law of the entire maximal-block composition and block order changes by only O((b/n)²) in TV when additionally forbidding reversals. For fixed b, the normalized composition of run lengths therefore converges to the uniform Dirichlet(1,...,1) simplex law, with the independent uniform no-forward-succession order. These are conditioned permutation laws, not claims about uniformly random tournament classes.

## Exact product conditioning

Collapse all maximal ascending consecutive blocks. Under the specified forward count, there is an exact bijection with:
1. a uniform composition L=(L_1,...,L_b) of n into b positive parts in natural label order;
2. independently, a uniform permutation of [b] forbidding forward block successions.

A reverse succession of original physical labels occurs precisely when an ordered block edge i+1→i occurs and both L_i=L_(i+1)=1. (Nonadjacent block intervals have too large a gap; any nonsingleton endpoint increases the difference.) This makes the block singleton pattern the hidden carrier of the forbidden seams.

For K⊆[b-1] requiring the corresponding descending block edges, let r=|K|, v=|union_(i in K){i,i+1}| and m=b-1−|K+{-1,0,1} intersect [b-1]|. The exact conditioned reverse-order probability is A_b(K)/A_b(empty), with
    A_b(K)=sum_(j=0)^m (-1)^j binom(m,j)(b-r-j)!.
This is precisely the signed run contraction from the preceding coefficient theorem. For a specified set of v singleton parts with v<b, its probability is (b-1)_v/(n-1)_v by composition counts. If v=b use 1_(n=b). Consequently the full exact binomial moment is

    E binom(Y,r) = sum_(K:|K|=r) [A_b(K)/A_b(empty)] * singleton_probability(v).

All expressions are finite sums of integers and ratios, not approximations based on independent singleton labels.

## Poisson proof

For fixed r and b→infinity the number m of eligible forward edges satisfies m=b+O_r(1) uniformly in K. Divide A_b(K) by (b-r)!. The signed summands are bounded by 1/j!, since m<=b-r, and for each fixed j their ratio to (-1)^j/j! tends to 1. Dominated convergence gives A_b(K)/(b-r)!→e^-1 uniformly in K (only O_r(1) possible m deficits). Similarly A_b(empty)/b!→e^-1. Thus the prescribed descending-seam probability is (1+o(1))/(b)_r, uniformly. Its upper bound is C/(b)_r even without asymptotics, by the unconditional contraction count and the absolute positive lower bound on the probability of no forward successions.

For fixed r the nonadjacent K (r disjoint neighboring pairs of block labels) number (1+o(1))b^r/r! and impose v=2r singleton slots. Their singleton probability tends to alpha^(2r). The adjacent K number O_r(b^(r-1)); with the uniform contraction bound and singleton probability<=1 their total contribution vanishes. Therefore E binom(Y,r)→alpha^(2r)/r!, the factorial moments of Poisson(alpha²). These moments imply distributional convergence by moment determinacy and tightness: Poisson has an entire generating function, and the uniform factorial moment bound C/r! follows directly by summing over K, which also controls the GF. In particular the mass at zero converges, proving the asserted exact relative coefficient limit.

For sparse b=o(n) take r=1 in the same exact moment formula (for b>=3). It gives E Y<=C (b-1)(b-2)/(n-1)(n-2)=O((b/n)²), since the number of possible seams is b−1 and each prescribed reverse adjacency costs <=C/b. The b<=2 cases are trivial for n>b. Hence Pr(Y>0)=O((b/n)²). Since the TV between a distribution and its conditioning on an event is the probability of the complementary event, the claimed joint composition/order bound follows. For fixed b the uniform composition divided by n converges by a simplex Riemann sum to Dirichlet(1,...,1), independent of the unchanged block order. Conditioning on no reverse successions changes no such weak limit.

## Replay

At n=1..8 enumerate all 46,233 permutations; tally b=n-forward successions and the unnormalized binomial moments 1,Y,binom(Y,2). Independently sum A_b(K) times the number of compositions with the prescribed singleton endpoints, for |K|<=2, including the v=b and n=b exceptions. All 108 integer comparisons agree. The limiting law follows from the fixed-order factorial-moment proof, not extrapolation from these orders.

## Archive and peer links

* [Simultaneous singleton reserve](https://github.com/eliottcassidy2000/math/commit/e338b633adc8872124477fa27b5ef5e74853fd17) prices literal singleton factors across widths; here only adjacent singleton blocks authorize a physical reverse seam.
* [Marked quota rare-flow conditioning](https://github.com/eliottcassidy2000/math/commit/7f73d15ff9b27011404fdb85c11ee8c27a534ae2) separates a prescribed extensive profile from rare inter-block traffic, the same distinction behind alpha² rather than unit intensity.
* [Poisson rare runs under exact traffic profiles](https://github.com/eliottcassidy2000/math/commit/b1b093426d7c598b83562b603416a6095c4f8b7c) also proves a conditional Poisson law by exact marked factorial moments, but for another run model.
* The [peer's admissible run-window construction](https://github.com/eliottcassidy2000/each-problem/commit/60cd6c23c2de9cc931035ac66fefd462a0a8293d) preserves actual forbidden words rather than just a length count. The singleton seam condition here plays that role in counting all block orders.

Next: develop a joint marked Poisson limit for neighboring singleton seams and other short run patterns at a fixed block density. No implication for the unrestricted Chan–Pak, Collatz, or Gilbreath problem follows.
