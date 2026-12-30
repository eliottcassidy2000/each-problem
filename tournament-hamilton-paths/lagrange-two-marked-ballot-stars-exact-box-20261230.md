# Champion counts plus two marked pairwise stars: exact box-and-sum feasibility

Extension of the peer's [one-contender rectangle](https://github.com/eliottcassidy2000/each-problem/commit/1fba165bac52112e625566716567ef78667d5f0d). This is a theorem for arbitrary strict complete ranking ballots, independent of any particular benchmark's raw data.

Let N ballots rank n>=2 contenders. Prescribe nonnegative integer champion counts c_i summing to N. Mark two contenders a,b. Put r=# ballots with a ahead of b. For every other j put p_j=# ballots with a ahead of j, q_j=# ballots with b ahead of j. No comparisons between unmarked contenders are prescribed.

## Exact theorem

The data are realizable by N strict complete rankings if and only if:

    c_a <= r <= N-c_b,
    c_a <= p_j <= N-c_j,   c_b <= q_j <= N-c_j,

and for every j outside {a,b}, form the integer interval

    l_j = max(0, r+c_j-N+q_j-p_j),
    u_j = min(c_j, r-p_j+q_j).

We require l_j<=u_j for each j and the single global budget

    sum_j l_j <= r-c_a <= sum_j u_j.

Thus the second marked star introduces one shared integer balance, not a full ranking polytope. It is an O(n) exact feasibility test; the rectangle is sharp after retaining the named split of champion classes.

## Proof

Let x_j be the number of a>b ballots among the c_j ballots crowned by j, for each unmarked j. The c_a a-champion ballots all have a>b and the c_b b-champion ballots all have b>a, so

    0<=x_j<=c_j, sum x_j=r-c_a.

For the comparisons to a given j, ignore its own champion ballots: on those both a and b lose to j. Of the remaining U=N-c_j ballots let

    A=r-x_j,
    B=N-r-c_j+x_j,

be the counts with a>b and b>a, respectively. The two directions permit just these comparison pairs (a>j,b>j):
    a>b: (0,0),(1,0),(1,1);
    b>a: (0,0),(0,1),(1,1).

In the a>b group, every a-champion ballot forces the first coordinate 1; in the b>a group the b-champion ballots force the second 1. This gives p>=c_a, q>=c_b, both<=U, and p-q<=A, q-p<=B. The last inequalities are exactly x_j<=u_j and x_j>=l_j after including 0<=x_j<=c_j.

Conversely assume these bounds. Choose actual integer x_j in the given intervals adding to r-c_a: start at all lower endpoints and distribute residual units up to the upper endpoints. Allocate the champion classes into a>b and b>a groups accordingly. For each unmarked j separately put

    p_A=min(A,p_j),  q_B=min(B,q_j),
    p_B=p_j-p_A,    q_A=q_j-q_B.

Then p_A>=c_a, q_B>=c_b by the bounds. Also 0<=p_B<=q_B (p_j-A<=q_j and p_j<=A+B), and 0<=q_A<=p_A by the dual inequalities. Within the A group select p_A ballots on which a beats j, including all a-champion ballots; choose any q_A of those for b beats j. Within the B group choose q_B ballots for b beats j, including all b-champion ballots, then choose p_B of those for a beats j. Own-champion j ballots are excluded from all these choices. This constructs exactly the desired comparison pair at each ballot.

Choices for different unmarked j do not clash: relative to the two marked contenders a,b, each j belongs in one of the three open rank intervals (above both, between, below both). In every ballot place its champion first and arrange the remaining names arbitrarily within their assigned intervals. On a- or b-champion ballots the required coordinate forces no unmarked contender ahead of that champion; on j-champion ballots that j is already assigned above both. Hence all champions and both stars are recovered by literal total orders. This proves sufficiency, integrally, with no fractional-ballot relaxation.

## The one global sum really is needed

Take N=2, four contenders a,b,c,d, c_c=c_d=1 and c_a=c_b=0. Prescribe r=1, p_c=p_d=1, q_c=q_d=0. Each separate opponent rectangle is feasible: each interval is [0,0]. But x_c+x_d must equal r=1, impossible. Physically a must beat the nonchampion unmarked name in each ballot, while b loses to that name; this forces a>b on both ballots. Merely checking the two individual stars would miss the obstruction.

## Independent exact replay

Enumerated all ballot multisets for n=3,4 and N=1..4, and independently checked every integer champion-count and two-star profile in the range 0..N. There were 20,683 ballot multisets and 135,114 profile comparisons. All observed profiles and all feasible ones match exactly.

    n   N    literal ballot multisets   observed feasible profiles
    3   1             6                           6
    3   2            21                          21
    3   3            56                          56
    3   4           126                         126
    4   1            24                          20
    4   2           300                         184
    4   3          2600                        1068
    4   4         17550                        4557

Pseudocode: list all n! permutations, enumerate nondecreasing index words of length N, compute champion and named-star counts and store their tuples. Independently enumerate weak compositions of N into n champion counts, r in [0,N] and all (p_j,q_j) in [0,N]^2. Compare exact membership against the inequalities above. This avoids treating ordering of unlabeled ballots as extra data.

## Archive bridges

- [Named star marginals can hide three-read feedback](https://github.com/eliottcassidy2000/math/commit/98b2aeffdcafc131fe878711bbdc7446e9895622): the missing common register matters even when individual starred marginals match. Here the exact common register is x_j and its total.
- [Noisy anonymous ballot panels](https://github.com/eliottcassidy2000/math/commit/eda1e0ac3644d5277f6f0381eaf3b6cdd79d01bb): named feasible observations and their error budgets are distinct; the present criterion is exact noiseless feasibility before any correction.
- [Archived pairwise ranking toolkit](https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355): full comparison information and a partial star observer are different. The present direct construction avoids having to infer comparisons between unmarked names.

This solves the two-marked-star case. With three marked contenders, their order in individual ballots has six possible permutations and a genuine joint three-way coupling; the single interval balance need not persist.