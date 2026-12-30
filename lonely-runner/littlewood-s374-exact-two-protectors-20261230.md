# Exact protection number two for the anchored one-hole quotient ladder (S374)

[Archived S374](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-feedback-cycle-s374.md) searched one-swap repairs of the fourteen-runner near-miss. The answer is now all orders.

## Theorem
Let n=2m>=6, r=m-1 and V={1} union {mk: 1<=k<n, k!=r}. At the fixed threshold 1/n, the least number of extra positive integer speeds needed to eliminate every safe point of V is exactly two. In particular no single replacement of any runner in V can be a counterexample at this threshold (even a replacement of the anchor).

Use the [exact S373 chambers](https://github.com/eliottcassidy2000/each-problem/commit/8f106d33d83f3d7ebc6e9cc820a96bf97642085f). For x={mt}, both the unit fractions x=a/n and both inner endpoints x=a/r +/- 1/(2nr), gcd(a,r)=1, are safe among the quotient runners. Each has at least two consecutive lifts t=(j+x)/m satisfying the anchor. Suppose an extra speed w covers every safe t strictly, i.e. ||wt||<1/n.

1. Two consecutive lifts of x=1/n imply ||w/m||<2/n=1/m, so m divides w. Write w=mk.
2. At x=1/n, ||k/n||<1/n implies n divides k. Write k=n*l.
3. At the two inner endpoints a/r +/- 1/(2nr), the phase difference is l/r. Both can be covered only if ||l/r||<2/n<1/r; hence r divides l. Then the center k*a/r is integral, and the inner endpoint phase is +/- l/(2r). Its distance is <1/n only if l/r is even. So k is a positive multiple of 2nr.
4. A whole S373 chamber has x-length (2(n-r)-J)/(2nrJ), with J<=2r+1. Its image under k therefore has length at least (2(n-r)-J)/J >=3/(2r+1)>2/n. It cannot be contained in a single connected open forbidden arc of length 2/n. Contradiction.

Two speeds suffice: add mr, restoring the complete quotient ladder of speeds m,2m,...,(n-1)m, and mn, which strictly kills every remaining quotient unit fraction a/n. This is a fixed-threshold cover with n+1 moving speeds, not a disproof for the changed runner count. Since removing a speed can only enlarge the safe set, the one-replacement corollary holds. At n=14, the two explicit additions are 42 and 98. This precisely explains why the old one-swap hunt could not succeed.

Supplementary exact replay: for even n=6,...,120, test all w from 1 through floor(2/(n*L))+1, where L is the largest S373 t interval; no single w covers all marked endpoints below that cutoff. 300,280 speed checks; above the exact interval-width cutoff one whole chamber cannot be covered. The proof above is independent of this supplemental scan.

## A reusable joint two-tail interval bound
If an existing core has a safe interval I of length L and two extra positive speeds a,b, the maximum bad length for speed a on I is (2q/n+min(u,2/n))/a where aL=q+u, q integer and 0<=u<1. This is because complete periods each cost 2/n and the residual interval meets at most min(u,2/n) of one circular bad arc. Hence the maximum is <=(2/n)L+(2/n)(1-2/n)/a. The same holds for b, so there is a common safe point whenever
(1-4/n)L > (2/n)(1-2/n)(1/a+1/b).
This retains the joint interval clearance and does not assume phase independence. At n=14 and the peer's proven 12-core interval floor L=2/1001, any 11-speed subset of [1,22] can be extended to a 12-speed core inside [1,22], so it inherits that floor. Two arbitrary distinct tails both >=172 are therefore jointly safe: 5/7*(2/1001)>6/49*(2/172). The intermediate tail ranges require separate work. Source: [12-core exact theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/262dd8d531eb4d9e40375d2edfe4e4eb3f1b13ae).

Archive lenses: [scalar unique blocker](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59889-L59898), [marked two-slot excision](https://github.com/eliottcassidy2000/each-problem/commit/04c2d61c645b5165ba7466ce7c8568865887efb1), [pair phase fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88). The two inner endpoints behave like a named congruence detector: first a cyclic phase, then its branch difference, then the absolute width. General LRC remains open.
