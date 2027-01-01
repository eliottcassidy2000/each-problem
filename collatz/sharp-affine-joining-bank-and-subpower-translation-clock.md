# Subpower translations and a sharp two-parameter clock for affine Collatz joining

Use the shortcut T on the 2-adics, even x going to x/2, odd x to (3x+1)/2. Compare Haar y with x=3^d y+b, d integral (of either sign), b in Z[1/3]. The integer translation family includes the [physical affine cylinders](https://github.com/eliottcassidy2000/each-problem/commit/cb43bb86abf8ab47118286237086c213f45dfb0e) motivated by [Plasma's equal-image and product-measure argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L634-L747). This result concerns typical joining time, not the shortest successful word.

Let k be the least nonnegative integer such that 3^k b is integral, and M the first equal-clock merger. Absolute constants suffice for t>=1:

    P(M>t) <= C min(1, ( |d| + sqrt(1+k+log(1+|b|)) ) / sqrt(t) ).

Here |b| is real magnitude. Moreover for any integer m>=1 and d, the **average over integer b=0,...,2^m-1**, and hence also the worst case on this bank, is

    Theta( min(1, (|d|+sqrt(m))/sqrt(t)) ).

The lower estimate is not per translation. This improves the log-shift loss in the [uniform growing-shift bound](https://github.com/eliottcassidy2000/each-problem/commit/d1253e7c46f003d8a7b452fb320302999ea45df9), which we use only *after* the translation has been cooled. The new step is control of real affine offsets at a selected slope hit **after an initial delay**, not independence of the two trajectories.

## Joint history and the first slope return

At each time n the joint history is determined by the n-bit residue of y; each stream alone determines that residue since slopes are odd units. Conditional on the history the next marginal parities are fair (not necessarily independent), and each current endpoint separately has fresh Haar law. These facts follow by dyadic lifting and persist at finite stopping times. Write D_n=d+K_x(n)-K_y(n) for the exponent gap of the two slopes. It is a martingale with increments bounded by one. Exact equality at time n off D_n=0 costs at most one y per cylinder and has Haar measure zero.

We recall the [killed slope walk argument](https://github.com/eliottcassidy2000/each-problem/commit/1fd4105bbe4c670722ba65b08c84dd319fd8e86b). At nonzero gap j, the endpoint difference is (3^j-1) times a fresh Haar coordinate plus a known 2-adic integer. Its valuation equals the number of matched parity steps before a mismatch. Conditional expected duration through that mismatch is at most 3+v2(3^|j|-1) <= 5+v2(|j|), since the tail beyond the valuation of the slope difference is geometric. Each mismatch direction is conditionally fair, because whether it occurs is known from the previous history before the fair bit is read. The jump process is simple symmetric walk, stopped on reaching zero.

Starting distance a, expected visits to j>0 in absolute value before hitting zero are 2 min(a,j) (solve the killed walk first on [0,H] and let H increase). Thus expected **physical** time before that hit with distance at most r is O((r+1)^2), uniformly in the initial state, using sum_{j<=r} v2(j)<=r. The first hitting time has tail <= C min(1,a/sqrt(t)): stop instead at 0 or H=ceil(sqrt(t)), for a<H. The chance to hit H is a/H and the expected duration is O(aH) by the same occupation bound.

## Delayed observation

Run the two parity streams on real formal seeds b and 0, calling the results U,V. The actual endpoints are the formal values plus the corresponding slopes times y. Each formal coordinate Z evolves by Z'=A Z+e/2 where A=3^e/2 and e is that stream's next bit. Take alpha=1/2, rho=E A^alpha=(1+sqrt(3))/(2 sqrt(2))<1. Conditional alpha-moments contract up to an additive constant. First wait B deterministic steps, the least B>=0 with rho^B |b|^alpha<=1. Both moments are now uniformly bounded.

Next wait for k further ones in the x stream (skip for k=0), at time S. E S=B+2k. At S the two real alpha-moments are still uniformly bounded. Here and below use the following stopped estimate, restarting from a chosen history:

* The contribution of the initial value has expected alpha-power at most its starting alpha-power: products of A^alpha are nonnegative supermartingales, so truncate the stop and apply Fatou.
* For the immigration terms, expand at the stop, use subadditivity and group by lag r, the number of multipliers after the added bit. At a possible insertion time n, just before the bit, the event of stopping exactly r+1 steps later implies a **predictable** condition: the remaining count of ones is between 1 and r+1. Drop the future stopping condition and bound the added term by 1. Conditional on the history at n, the next r multipliers after that bit contribute rho^r in expectation, by marginal fairness at each step. Summing over n, the expected number of pre-stop positions in the indicated remaining-count range is <=2(r+1) by geometric waiting. Thus the bound is summable, for either stream.

Now take R the first time at or after S with D_R=0. Apply the same stopped estimate to [S,R). This time an insertion r+1 steps before the hit requires 1<=|D_n|<=r+1 before insertion, with n<R. Its expected occupation is O((r+1)^2) uniformly, by the killed slope calculation. The sum against rho^r is finite. In particular

    E |U_R - V_R|^alpha <= C.

This is the key terminal bound: an unrestricted supremum over immigration at arbitrary times would not suffice. The slope cancels, and the offset U_R-V_R is an integer: k ones clear the power-of-three denominator, and the resulting dyadic rational lies in Z_2. By the [uniform integer-shift result](https://github.com/eliottcassidy2000/each-problem/commit/d1253e7c46f003d8a7b452fb320302999ea45df9), the conditional remaining tail is <= C log(e+|U_R-V_R|)/sqrt(t). Its expectation is O(t^(-1/2)).

Finally E|D_S|<=|d|+sqrt(E S) by the stopped martingale square bound (truncate, then Fatou). Price S by Markov, R-S by the slope bound, and the final delay as above, each at one third of t. For t>=1+B+2k this proves the upper estimate; smaller t are trivial after changing constants. Integer roundings at bounded t are immaterial.

## Matching bank obstruction

Take b uniform over the stated bank, independent of y. Put l=min(m,t) for integer t. The two initial residues modulo 2^l are independent uniform, hence the two parity words through l are independent fair. Thus D_l has law d plus the difference of two independent Bin(l,1/2) counts. Its second moment is d^2+l/2; its fourth moment is at most a constant times the square of that quantity by expansion of independent bounded centered summands. Applying Paley-Zygmund to D_l^2 gives absolute positive probability of distance >= c(|d|+sqrt(l)). Conditional on b and the joint prefix, a nonzero distance a has not yet merged (outside null singletons). It must hit zero in at most t-l further jumps to merge by t. The reflection formula for simple symmetric walk gives survival at least c min(1,a/sqrt(t-l+1)): the surviving mass is a central interval of 2a sites of the unrestricted walk, and central binomial probabilities on attainable sites within one standard deviation are bounded below by a constant times 1/sqrt(t-l+1). Physical holds only increase survival. This proves the matching average bound.

## Actual starts

For integer b and d>=0 the merger on an entire cylinder implies physical synchronization of every positive pair there. On y=1,...,X with x>0 the exceptional fraction (denominator X) is at most the upper estimate plus 2^t/X. Take t=floor((log_2 X)/2). This gives density-one joining uniformly per pair of parameters whenever d=o(sqrt(log X)) and |b|<=X^o(1). With nonnegative translations the bank lower bound also transfers at this finite horizon up to O(2^t/X): off-slope coincidences at t account for at most one exceptional singleton per residue, and earlier mergers remain merged.

In particular any label invariant under synchronous coalescence is asymptotically independent in total variation of the starting residue modulo any q=X^o(1). Indeed take an independent uniform shift in 0,...,q-1. Adding it randomizes the residue exactly, changes the label with probability o(1) by the per-shift upper bound, and changes the starting law in TV by at most q/X. This strengthens the shift range in the [growing-modulus consequence](https://github.com/eliottcassidy2000/each-problem/commit/1c6602c45b63f52e45673f95c76aef477cbd3bbb).

None of these estimates is a simultaneous union bound over all shifts, a claim of positive density of one basin, or a proof of Collatz.
