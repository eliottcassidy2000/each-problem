# Hidden clocks in the inverse Collatz offset: all positive Rényi orders

This is a deduction from [Plasma's weighted inverse blocks estimate](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L426-L468), not an independent verification of that input. Compare the [alternating-zero geometric special case](https://github.com/eliottcassidy2000/each-problem/commit/2567fb570d9eb9e9ed253484962db11d81436b42) and [founder / hidden clock separation](https://github.com/eliottcassidy2000/each-problem/commit/8d6de79d339d4a281f0f46c49e530f979efc52aa). Here emissions can have memory and need not reveal the hidden transition. Below order one there is a distinct intermediate regime: clipping the input Rényi entropy at one trit is wrong.

## Statement

A stationary finite-state Markov chain with primitive transition matrix emits a positive integer gap G at each edge, independently given the state path, with a fixed distribution per transition and a finite exponential moment. Let p_n be the **visible** n-gap word law. Let Z_n be the residue modulo 3^n of

    Y = sum_{i≥1} 3^(i−1) 2^(−G_1−...−G_i).

Write ν_n for its law, L=log 3, using natural logarithms. Define

    P(s) = lim_n (1/n) log sum_w p_n(w)^s,   s>0,
    h = lim_n H(p_n)/n.

Then the following limits exist:

* q>1: lim H_q(ν_n)/n = min(L, P(q)/(1−q)).
* q=1: lim H(ν_n)/n = min(L,h).
* 0<q<1: lim (1/n) log sum_z ν_n(z)^q =
  min over q≤s≤1 of [(q/s)P(s)+(1−q/s)L].

Divide the last formula by 1−q to obtain entropy rate. Divide rates by L for ternary dimensions. At infinity take the limit of the first formula, since H_∞ ≤ H_q ≤ q H_∞/(q−1) and H_∞(ν_n) ≤ nL.

## Proof

**Boundary cost.** For every concatenation, p(uv) ≤ C p(u)p(v) for C the reciprocal of the smallest stationary state probability: the conditional distribution of the state at the cut is dominated by C times stationarity. Consequently the log word power sums plus s log C are subadditive. The sums are finite by exponential tails (each word mass is at most A^n exp(−a sum G_i) for some a>0). Existence of P follows, and it is finite, convex, hence continuous on s>0. Convergence is uniform on compact subintervals there by convexity (bound slopes using points outside the interval and use a finite mesh). Entropy rate exists by subadditivity.

**Parsing.** Encode each gap as E^G O. The word is uniquely parsed, consecutive O's never arise, and Y mod 3^n is exactly the offset in the cited theorem. Holding r gaps and their total fixed gives precisely the fixed letter counts that theorem needs; there is no bound on r until we choose one. Keep r fixed until the n limit. With b=floor(n/r) full blocks and one possible remainder, total gap sum ≤An allows at most binom(floor(An)+b+1,b+1) lists of block totals, costing O_A(log(2r)/r) in exponential rate. Larger sums have mass ≤exp(−Dn) for any prescribed D by taking A large, using the uniform conditional exponential moment.

**q>1.** For each list dominate by independent block laws times C^b, without conditioning or renormalizing the blocks. The cited q-norm bound, taking q-th roots, gives per full block a factor at most

    max( ‖p_r‖_q, exp(−rL(1−1/q)) ).

The remainder costs at most one. The additional common loss is exp(o(n)) at fixed A,r. Sum by the triangle inequality, choosing D>L, then let r grow. This gives the required upper bound for the norm exponent. The matching lower bounds are merging of atoms and the 3^n-cell count.

**q=1.** For fixed r call a visible block light if p_r(w)≤exp(−r(h−ε)). Its probability tends to one as r grows. Indeed for any fixed l, cut an r-word into l-blocks: its information is at least the sum of their marginal informations minus floor(r/l) log C. The stationary chain is mixing, so the average of the latter block informations converges to H(p_l) under disjoint sampling (truncate, apply the ergodic law, and use finite expectation). Since H(p_l)/l≥h and (log C)/l can be made arbitrarily small, this proves the assertion.

Choose r large with non-light probability below ε. As n grows all but o(1) mass has at most 2εb non-light full blocks and total gap sum ≤An. For each list of block totals also name which blocks are light, at cost ≤2^b. Apply the cited infinity estimate with the restricted marginal weights. Each light block costs ≤exp(−r min(h−ε,L)) and the rest at most one. The normalized retained law thus has min-entropy rate at least (1−2ε)min(h−ε,L) minus O_A((log(2r)+log C)/r). Concavity gives this lower bound for Shannon entropy in the limit r→∞ then ε→0. The reverse bound is deterministic projection and alphabet size.

**0<q<1: upper.** For q≤s≤1 use the power-mean inequality on 3^n sites and then subadditivity of the s-power under merging:

    sum ν_n^q ≤ exp(n(1−q/s)L) (sum p_n^s)^(q/s).

**Lower via visible loops.** Fix a state o. Primitivity gives a common bridge length a with chosen positive-probability paths (including fixed gap labels) o→i and j→o for all i,j. For each positive visible r-word w choose an endpoint pair i,j carrying at least p_r(w)/d² of its stationary mass, d the state count. Pad it by those two bridges. The resulting visible loop word has length R=r+2a in gaps, and probability from o back to o at least c p_r(w), for fixed c>0 independent of r,w. This uses the *sum* over internal paths with those endpoints, not one guessed hidden path. Distinct w remain distinct by their middle positions.

Take a probability type τ of rational weights on finitely many such w. Permuting m loops with counts mτ(w) yields N=m!/product (mτ(w))! distinct superwords with the same total gap sum and mR odd letters. Repeat this set independently t times. Each concatenation has true probability at least

    π_o exp(tm[log c + sum τ(w) log p_r(w)]).

Use the infinity bound on the **uniform** superword law. At fixed r, τ, m the largest resulting cell mass is at most exp(o(t)) max(1/N, exp(−mRL))^t. Thus its q-power sum is at least exp(−o(t)) min(N,exp(mRL))^(t(1−q)), by bounding each mass to power q−1 from below. Multiply by the q-th power of the true total lower weight N^t times the displayed per-word bound. The partial-length remainder can be dropped since refining a residue increases its q-power sum. Taking t→∞ and then m→∞ through multiples of the type denominator gives the lower rate

    [q log c + q(H(τ)+sum τ log p_r) + (1−q) min(H(τ),RL)] / R.

For a finite bank of positive w optimize over τ by continuity. Write the expression after removing q log c in the numerator as

    min_{q≤b≤1} [ b H(τ) + q sum τ log p_r + (1−b)RL ].

Its max-min equals min_b [b log sum p_r^(q/b)+(1−b)RL]. Indeed at a minimizing b use the Gibbs weights proportional to p_r^(q/b). They maximize at that b, and the derivative of the last display is H(Gibbs)−RL, so the same b minimizes the affine expression for these weights, including endpoint cases. Enlarge the finite bank to exhaust the law: convergence of power sums is uniform here by summability of p_r^q. Finally let r→∞, put s=q/b and use compact uniform convergence of word pressures. The bridge cost disappears. This proves the formula, including its interior minimizers.

## Two tests

1. Four visible states with odd gaps 1,3,5,7. Repeat the same state with probability 1/2, each other state with probability 1/6. Uniform stationarity does **not** imply iid gaps. P(q)=log(2^(−q)+3·6^(−q)). The output has full dimension through q=2, but D_∞=log 2/log 3. The one-gap marginal alone predicts full dimension at infinity. In the opposite test, emitting only gap 1 regardless of a random hidden transition gives zero rate at every order.
2. For G=1+2J with Pr(J=j)=p(1−p)^j, P(s)=s log p−log(1−(1−p)^s). At p=1/4 the alternating-zero result follows. At p=4/5 and q=1/4, the Gibbs geometric mean z_s=(1−p)^s/(1−(1−p)^s) crosses the trit threshold at the unique z with (1+z)log(1+z)−z log z=L. Indeed z_1=1/4, z_q>2, and the threshold lies between 1/2 and 1. The minimum is strictly interior. The output dimension is about 0.952225, strictly below both 1 and the input dimension (about 1.2732). Arbitrary projection need not realize this optimum: the weighted inverse-block theorem is essential.

Exact short check for test 1:

~~~python
from collections import Counter
from itertools import product
for n in range(1,7):
    M=3**n
    c=Counter()
    for w in product(range(4),repeat=n):
        e=y=0
        for i,j in enumerate(w):
            e+=2*j+1
            y+=3**i*pow(2,-e,M)
        x=0
        for j in reversed(w):
            x=(1+3*x)*pow(2,-(2*j+1),M)%M
        assert x==y%M
        c[x]+=3**sum(a==b for a,b in zip(w,w[1:]))
    assert sum(c.values())==4*6**(n-1)
    assert sum(v*v for v in c.values())==[16,216,2952,40680,544248,7213824][n-1]
~~~

The result concerns distributions of ternary offsets. It gives neither bounded stationary density, nor a count at one prescribed integer, nor the Collatz conjecture. No claim of priority.

Archive: [visible score projection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24084-L24086), [one-dimensional tiling schedules](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54767-L54768), [entropy of surviving cylinders](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58179-L58183).
