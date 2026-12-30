# Uniform weighted inverse-tree growth, with off-cycle disjointness

This strengthens the [marked gain and polynomial fresh-visitor theorem](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4). The crude binary growth exponent log 2/log(64/3)=0.226498... can be replaced by the strictly larger number s=0.4365883933913..., uniquely specified by

    3^s (2^(-4s)+2^(-5s))/(1-2^(-6s)) = 1.

For every positive odd 3-unit u and every R sufficiently large, there are at least c R^s distinct positive odd 3-unit ancestors <R u under the ordinary accelerated Collatz map. The constant c>0 is absolute, and all are reachable by O(log R) odd steps. No assumption of Collatz convergence, cycle exclusion, or randomness of ternary residues.

## A two-state positive potential

From a unit odd u the legal odd predecessors are (2^a u-1)/3 for eligible a≥1, whose parity is fixed by i=u mod3. The three eligible exponents within a period of 6 have output residues rotating as 0,1,2 or a cyclic rotation thereof. This follows since increasing a by2 sends w to4w+1. Keep the two nonzero outputs and every later lift a+6j (repeats the same output mod3).

Assign each such edge virtual growth g=2^a/3 except for a≡1 mod6, where g=2^(a+1)/3. The actual positive predecessor is strictly less than gu; this adjustment makes every g≥4/3. Assign weights v(1)=1, v(2)=2^s. For i=1 the first three eligible exponents are 2,4,6. The smallest possible weighted sum over retained edges is attained when the residue sequence is 0,1,2: the two other rotations place either the same weight earlier, or the larger weight earlier. Explicitly, if x≥y≥z are the weights of the three exponent slots (without v), and r≥1, then y+rz≤x+ry and y+rz≤rx+z. Further periods multiply weights by 2^(-6s). Thus the total W(u)=sum g^(-s)v(child) is at least

    3^s (2^(-4s)+2^s 2^(-6s))/(1-2^(-6s)) = 1.

For i=2 the eligible exponents are 1,3,5; with the virtual adjustment at 1 the slot weights still decrease. The same minimum occurs in rotation 0,1,2, where neither retained exponent is adjusted. This bound is precisely 2^s times the previous one. Consequently W(u)≥v(i) uniformly. Existence and uniqueness of s follow because the displayed defining function is strictly decreasing from infinity to zero (sum of two geometric series of positive powers of constants <1); numerical root is for illustration only.

Make a probability distribution on children by p(u,w)=g^(-s)v(w)/W(u). For a path with cumulative virtual multiplier M the cylinder probability is ≤ M^(-s) v(endpoint)/v(start)≤2^s M^(-s). This is a real measure on an actual inverse tree of named predecessors, not an independence assumption about residue addresses.

## Stopping with a uniformly bounded overshoot

Write J=log g. Each J≥log(4/3)>0; at every node the conditional tail P(J>h)≤C exp(-s h) for h≥0 by the two geometric series and W≥1. Stop at the first cumulative log multiplier S≥log H. The stop is certain and its length is at most 1+log H/log(4/3). Conditional on a visited prefix below log H with residual d, the next edge causes an overshoot >log B with probability at most C B^(-s) exp(-s d). Along any path the positive residuals decrease by at least log(4/3), so their exponentials sum to at most 1/(1-(4/3)^(-s)). Summing conditional probabilities gives a uniform upper bound C' B^(-s) for the bad overshoot. Choose a fixed B so this is <1/2. At least half the probability is thus on stopping leaves having H≤M≤BH. Each leaf has mass ≤2^s H^(-s). There are at least 2^(-1-s)H^s good leaves. The stop is genuinely a prefix-free boundary, not a count of overlapping arbitrary depths.

If the start u is nonperiodic, different leaves are distinct actual integers: equal endpoints at equal depth force the same deterministic forward path; equal endpoints at different depths force u to be periodic. If u is periodic (or its periodicity is unknown), choose one nonperiodic unit predecessor u' among the first two legal unit choices of exponent≤6. Such a choice always exists since at most one predecessor lies on a cycle. Its size is <(64/3)u. When u itself is nonperiodic this choice is also valid. Apply the stopping theorem from u' with H=3R/(64B). Every good leaf has size < BH u'<Ru, and all are distinct. This proves the claimed uniform exponent and depth.

## Physical fresh-merger application

In the preceding marked theorem, for t≤X^(γ0−η), there are ≫_η X/t² novel x=6m+3 in [X,2X] with a unit odd side-entry source u<x/t visiting y=T(x) by a route not passing through x. Apply the uniform growth theorem with R=t: at least c t^s distinct odd unit starts <x visit y through u, so cannot have visited x. This is an actual lower bound on fresh odd visitor multiplicity at the first successor. The small-t range follows by reducing c. It preserves the full quadratic-gain physical density and does not use a stronger range of CRT.

Archive connections: [ballot carry and canonical density](https://github.com/eliottcassidy2000/math/commit/d22819f53f95aab4d3036714f3a0fe8fa3cf489d) (fixed-cost word entropy, unlike the stopped weighted bank), [uniform paired physical heights](https://github.com/eliottcassidy2000/math/commit/7c7a409a00c1243e88ebd71f8f68bab943dd6af3) (actual height versus nominal multiplier), [first pooled exit boundary](https://github.com/eliottcassidy2000/math/blob/d8020a23103c1d3806f9a5e464e3b94882da1d08/research/collatz-first-pooled-exit-prefix-lattice.md) (first-crossing instead of pooled endpoint). The result applies even if positive nontrivial cycles exist and does not prove every novel root has a fresh merger. It is a uniform inverse-tree lower bound, not an optimality claim.
