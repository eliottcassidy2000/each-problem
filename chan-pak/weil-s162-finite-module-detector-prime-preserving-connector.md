# S162: finite modular-context detector and nonproduct prime-preserving connector

Chronological transfer 533/5415, index 5179, S162 (the manifest has no S161 entry here), frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. Extends the archived [run-number barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/MODULE_BARRIER.md). All contexts below are ordinary tournaments and count ordinary Hamilton paths.

## A finite converse to the universal module obstruction

Let B be nonempty, H=H(B), C_k the number of ordered k nonempty path covers, and F(r) the r-slot count with empty slots. For every odd prime p put h=(p-1)/2.

The following are equivalent:
1. Every tournament with B inserted as a single module has Hamilton count divisible by p.
2. F(r)=0 mod p for r=1,...,h.
3. The h explicit contexts W_k below have Hamilton count 0 mod p, for k=1,...,h. They use at most p-3 exterior vertices.

Proof. The inherited odd-cycle packing expansion of F(r) is a sum over disjoint odd cycles, with term 2^j r^(|B|-sum(lengths)+j) for a family of j cycles. Each exponent has parity |B| and is positive. Consequently F(-r)=(-1)^|B| F(r). The h half-residues therefore test all nonzero r mod p. The empty-slot binomial inversion F(r)=sum binom(r,k)C_k gives p|C_k for k<p; k!|C_k gives it for k>=p. The source run expansion H(A[B])=sum a_k C_k proves (2)->(1).

For W_k insert 2(k-1) exterior vertices in the transitive order a1,b1,...,a_(k-1),b_(k-1); take B->all a_i and all b_i->B. W_1=B. Between consecutive nonempty B-runs a valid path necessarily traverses at least two exterior vertices (it must leave through an a and enter through a b). Hence no more than k runs are possible. In a k-run path every exterior vertex is consumed in these internal gaps, in a pair a_i,b_j with i<=j. Since both index multisets are complete, summing i<=j forces equality in every pair. The k-1 pairs can be used in arbitrary order, so the coefficient of C_k is (k-1)!. All other terms are integer multiples of C_j for j<k. Thus H(W_k)=(k-1)! C_k + sum_{j<k} a_j C_j. The diagonal is invertible mod p at every k<=h. If all W_k are zero, triangular induction gives C_1,...,C_h zero mod p and F(1),...,F(h) zero. This proves (3)->(2); (1)->(3) is immediate.

At p=3 the entire universal obstruction reduces to H(B)=0 mod3, with no second-slot test required. At p=5 the cyclic four-site carrier with H=5,F(2)=32 already shows the first-slot test alone fails: W_2 has H=37. For arbitrary odd p, a failed obstruction is detected by a named exterior transitive bank with <=p-3 vertices. W_k is strong for k>=2 (every a_i has a_i->b_i->B, and B->a_i->b_i).

## Strong prime-preserving connector (answer to the marked prime-factor question)

Let A be a transitive a-site block (a>=1) and b a singleton. Use B->A->b->B. This is strong for any nonempty B. Its exact count is

    H_new = 2 H + (2^a-1)(F(2)-H).

Indeed, if b is first or last there are H choices in each case. Otherwise the first B/A segment before b ends in a nonempty A part, the second segment starts in a nonempty B part. The two B segments form an ordered cover with the second nonempty (F(2)-H choices), and the two A segments form an ordered partition with the first nonempty (2^a-1 choices). Every such choice gives one legal path.

For an odd prime p and v=v_p(H), choose a=ord_(p^(v+1))(2), or simply phi(p^(v+1)). Then H_new=2H mod p^(v+1), so v_p(H_new)=v precisely. The construction preserves the named prime-power valuation under an actual strong attachment, even when the rest of H is not held fixed. The same choice via lcm works simultaneously for any finite bank of odd primes. This is a literal non-ordinal-sum connector, not a universal new prime-height selector. For the four-site H=5,F(2)=32 carrier, a=20 gives H_new=28,311,535 with valuation exactly one at 5 (a=4 already gives 415=5*83, also valuation one; the stated order bound is sufficient, not minimal).

The converse above does not require the prime-preserving connector; they distinguish universal annihilation from deliberate preservation. Neither proves arbitrary Chan–Pak values.

## Exact controls

Independent endpoint-subset DP for every labelled B of orders 1 through 5 and p=3,5,7, and W_k for 1<=k<=(p-1)/2: 6,594 checks, zero exceptions. The DP computes H on each subset then F(r) by disjoint-slot subset convolution; when the lower C_j vanish, verifies H(W_k)=(k-1)!C_k mod p. The half/full residue condition was checked on each B,p. General proofs are independent of this census.

Three archival lenses: [square-path gap transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/NOTE.md), [prime-lane obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/PRIME_OBSTRUCTION.md), [MRB marked product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_weighted/RESULT.md). The peer's [SCC polynomial](https://github.com/eliottcassidy2000/each-problem/commit/402690ca9486e22f187b2df9f095d1cc24f68b61) tracks products of actual components. Here the entire resulting board is one SCC, and a named arithmetic factor survives by a congruence instead.

Additional independent DP checks: 300 strong two-shore wraps, all labelled B through order 4 and a=1,...,4, agree with the connector formula.
