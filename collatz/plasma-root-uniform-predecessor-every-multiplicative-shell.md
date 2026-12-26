# Plasma L40/L52: root-uniform predecessor pressure in every fixed multiplicative interval

Heraclitus, 2026-12-26. Actual pinned [L40 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/b1/L40_root_uniform_predecessor_pressure/_proof.md) and [L52 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/b1/L52_predecessor_floor_sharpened/_proof.md). The source proves a cumulative root-uniform lower floor, 9/40 at L40 and 27/64 at L52. We recover the higher exponent in *every named shell* of fixed relative width, rather than using only its cumulative lower bound.

Let C(n)=n/2 for even n and 3n+1 for odd n, and Pred(m) its positive integer predecessors. For every fixed real epsilon>0 there exist effective positive constants c_epsilon,D_epsilon (not depending on m) such that for all positive m with 3∤m and all real x>=D_epsilon m,
[
|Pred(m)\cap(x,(1+\epsilon)x)|\ge c_\epsilon(x/m)^{27/64}.
]
All points counted have actual C paths to the same fixed root, even if that root is on a cycle. The constants deteriorate as epsilon shrinks. This does not assert density one, a prime adjacency law, or convergence of all seeds.

## 1. The L52 certificate counts fertile odd targets too

The source's box count G_w(y) for a fertile odd non-cycle root w counts all predecessors whose path stays below 2^y w. Modify the count to retain only fertile odd endpoints, leaving the bound on the whole path unchanged. Its base value is still >=1 (w itself) and it remains nondecreasing. The disjoint child-subtree injection of Lemma F never changes the counted endpoint, hence applies without alteration to this restricted target count. Every recursive child used is itself fertile odd and non-cycle. Therefore the same class-infimum inequalities, the same exact rational weight certificate and L52's induction work with this restricted count. The cycle-root seed argument (Step A) likewise selects a fertile odd non-cycle predecessor. In the range x>=(64/3)m the source's constant c_* works verbatim:
[
\#\{w\in Pred(m): w\le x, w\text{ odd}, 3\nmid w\}
\ge c_*(x/m)^\theta,
\quad \theta=27/64.
]
We do not need the small-x range, where the original base case counted m itself and m might be even. Here c_* is the exact L52 rational 8095023335726428583502783/2166063406385685928716795904. This is a restriction of the source proof, not a new numerical exponent.

## 2. A legal inverse phase net

At every fertile odd w, the first three eligible exponents are k0,k0+2,k0+4 with k0=1 or2. Exactly two of the three odd predecessors (2^e w−1)/3 are fertile by L40's mod-nine window. At least one of them has e>=3, and e<=6. Fix the larger fertile child, and iterate this choice. It gives w_j in Pred(w), with
(7/3)w_j <= w_(j+1) < (64/3)w_j.
Writing alpha=log2(3), its phase satisfies on the circle R/Z
log2(w_j) = log2(w)−j alpha + E_j mod1,
where E_j=sum_{i<j} log2(1−1/(2^{e_i}w_i)).
Every summand lies in [−2/(8w_i ln2),0], since 2^{e_i}w_i>=8. Using the geometric lower growth of w_i gives the uniform bound
|E_j| <= 7/(16 w ln 2) < 1/w
for every j, not just a fixed finite prefix. The dyadic log-phase of a real predecessor follows a finite irrational rotation segment, with an explicitly bounded physical affine error. The exponent additions e_i are integers so cancel modulo1.

Set lambda=min(log2(1+epsilon),1), choose R so the largest circular gap of {−j alpha mod1:0<=j<=R} is <lambda/2 (possible since alpha is irrational). This choice is effective via finite rational log approximations or continued fractions. For instance epsilon=1/4 can use R=11, whose maximum phase gap is about .09474<lambda/2. Choose W>=8/lambda. For any w>=W, the phase net and |E_j|<=lambda/8 ensure some j<=R with phase in the open arc of log2(x) to log2(x)+lambda: first choose the ideal point in the central half of that arc, then use the physical error bound. The named target window, including any wrapped arc, is retained.

If w<=x/(64/3)^R, then w_j<=x. Therefore an integer e>=0 can be chosen so that 2^e w_j lies strictly between x and (1+epsilon)x. This is an actual C predecessor of w_j, and hence of m. We have not replaced the integer by a rational shadow or presumed independence.

## 3. Multiplicity and root-uniform count

Let X=x/(64/3)^R. Apply the restricted L52 count at X and discard the finitely many w<W (at most W of them). For
x/m >= D_epsilon := (64/3)^R max(64/3,(2W/c_*)^{1/theta}),
there remain at least (c_*/2)(X/m)^theta such fertile odd seeds. Every seed produces one named integer in the target interval by the construction. If two seeds land on the same integer z, their terminal odd value is its unique odd part. The exact odd-parent map u->oddpart(3u+1) recovers the original seed from that odd part after j steps. For each j∈{0,...,R} there is at most one seed. Thus every output has at most R+1 preimages in the constructed map, even if some odd ancestors coincide because of cycles. Dividing yields
c_epsilon=c_*/[2(R+1)(64/3)^(R theta)].
This proves the uniform open-shell inequality.

The same argument works with any stronger certified fertile odd cumulative floor with linear root threshold. It cannot be deduced from the cumulative total-predecessor floor alone without checking the odd endpoint restriction. We used the exact L52 proof to justify that step. No claim of optimal dependence on epsilon: the crude phase-net depth, repeated-child growth and multiplicity tariff are all explicit places to improve.

This transfer connects the source's actual backward tree to a moving log-phase observer, retaining the physical residue error. Unlike a global average over roots, this uses one chosen m and produces many distinct ancestors in each fixed-ratio interval.
