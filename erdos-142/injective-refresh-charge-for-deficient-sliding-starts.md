# Sliding progressions cannot all saturate: an injective refresh charge

This complements the official [#142 sliding shortfall upper bound](https://github.com/0thernes/erdos-142-frontier-dossier/blob/98b2abf9fe8f4608e1fd79570b5126626229a6c2/lab/square_increment/Sliding.lean) and the [square-window packing certificate](https://github.com/eliottcassidy2000/each-problem/commit/39633bee9e75d100bf6d73d5a13dabab7b596975). It is an unconditional lower bound on the number of actual deficient starts, not a bound on either signed mean.

Let A be any AP-free subset of [0,N), R=|A|, and let n≥2. Write C_a(y)=|A∩{y,y+a,…,y+(n−1)a}| on full in-range starts y. Let Z_a be the number of those starts for which C_a(y)<r₃(n), and Γ(s)=|{x:x,x+s∈A}|. Then for every a≥1 with na<N,

    Z_a ≥ R(1−(2na+1)/N) − 2Γ(na).

To prove it, put s=na and choose an integer seam t uniformly in [0,N). Discard all x∈A with |x−t|≤s, and all x∈A having a neighbor x±s also in A. At most 2Γ(s) points are discarded for the second reason, and the expected count for the first is at most (2s+1)R/N. For each undiscarded x<t−s, the windows at x and x+a are in range, and shifting forward loses x but gains the missing x+s. Charge the deficient start x+a<t. For each undiscarded x>t+s, compare starts x−s and x−s+a: the shift loses the hole at x−s but gains x, making x−s>t deficient. Each map is injective and the two sets of outputs have disjoint sides of the seam. The charge therefore counts distinct starts, and taking the expectation proves the claim. The pointwise implication uses AP-freeness only for the upper cap r₃(n).

Now let Q=ceil(N/n). For every H with nH<N,

    mean_{1≤a≤H} Z_a ≥ R [1−(n(H+1)+1)/N−(r₃(Q)−1)/H].

Indeed the Γ(na) sum counts pairs from the same residue class mod n, and every class is an AP-free interval lift of length at most Q. Thus the sum is at most R(r₃(Q)−1)/2. If N/n→∞ and H=floor(sqrt((N/n) r₃(Q))), the bracket is 1−O(sqrt(r₃(Q)/Q)), using r₃(Q)=o(Q). The proof supplies a nonnegative charge-loss bound for each a, so Markov also gives Z_a≥(1−o(1))R for all but o(H) scanned steps, uniformly over all A. For example one can take a loss tolerance of order (r₃(Q)/Q)^(1/4).

Even at N=n² and on exact extremizers, this is a constraint on local saturation. It does not alone improve the global square window: the formal upper estimate includes boundary allowance (N+2n)r₃(n), and a single unit loss at each of these starts does not pay that allowance. The next issue is whether a large positive fraction of these named deficits has depth more than one, or whether the boundary debit can be canceled by matching the two sides of a seam.
