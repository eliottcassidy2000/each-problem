# S510: exact Farey clock and the marked regular-cell criterion for initial speeds

Source [S510 sparse marked chamber walk](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-a000568-marked-chamber-walk-s510.md). It measures the small image of initial consecutive runner clocks in A000568. Here we count every *named* phase chamber exactly and characterize those regular chambers that contain the marked safe time. This is for initial speeds only, not an unrestricted LRC theorem.

Let n≥3 and v_i=i, i=0,...,n−1, observer label 0. For a strict half-turn cell set α=2t∈(0,2). The orientation of every pair i<j depends only on k=j−i; the edge i→j occurs iff floor(kα) is even. The excluded walls are exactly α=a/k with k≤n−1 reduced. Hence:

**Theorem 1.** The initial runner clock has exactly 2Σ_{q=1}^{n−1} φ(q) open named half-turn chambers. No named tournament is revisited in a different open chamber, despite many unmarked isomorphism collisions.

Proof. The wall set is two translates of the Farey sequence of order n−1. Each half contributes Σφ open intervals. The named arcs give all bits floor(kα) mod 2 by using pairs (0,k). The first bit determines floor(α), since α belongs to (0,2). If α<1 the consecutive floor increments are 0 or 1; if α>1 they are 1 or 2. Thus the parity of each increment determines it uniquely within the respective pair, reconstructing the full vector of integer floors. Those floor conditions intersect in a single interval, which is precisely the containing Farey cell. So distinct cells cannot give the same named board. No geometric sampling assumption is used.

## Exact regular-cell criterion at odd order

Take n odd. A named initial phase tournament is regular iff its entire sign vector obeys
```
floor(kα)+floor((n−k)α) is odd, 1≤k≤n−1.
```
Indeed let w_k be 1 for a forward arc of difference k and 0 otherwise. The consecutive outdegree difference d_(i+1)−d_i=1−w_(i+1)−w_(n−1−i), so all degrees equal iff w_k+w_(n−k)=1. This is exactly the displayed parity equation.

**Theorem 2.** For odd n, a named open half-turn cell is regular **iff** it contains t=a/n for 1≤a<n with gcd(a,n)=1. Each such regular cell contains exactly one such time. Consequently there are exactly φ(n) regular named cells, all of whose non-witness times are unsafe for the stationary observer.

Proof. Put q=floor(nα) and r={nα}. If r=0, the strict phase condition forces gcd(q,n)=1 (otherwise some k<n gives an integer kα). Then all sums of floors equal q−1; regularity is equivalent to q even. Thus α=q/n with even q, i.e. t=a/n for a unit modulo n.

If 0<r<1, the pair sum of floors is either q−1 or q; it equals q−1 iff {kα}>r (equality would make (n−k)α integral, which is a wall). For regularity:
- q even: every fractional part {kα} exceeds r. Decrease α to q/n by r/n. For k<n the decrement kr/n is strictly less than r, so none of the floors changes and no Farey wall is met.
- q odd: every {kα} is below r. Increase α to (q+1)/n by (1−r)/n. The increment k(1−r)/n is strictly below the distance to the next integer, so again the same strict cell persists.

In both branches the new endpoint is even numerator over n. Its strictness implies reduced denominator n. Conversely at each such even-numerator rational all paired floor sums are odd, and the signs persist throughout its open cell. Two distinct reduced rationals with denominator n cannot lie in the same Farey interval of order n−1: inserting denominator n in the Farey sequence adds at most one mediant in each previous interval. Equivalently this follows from adjacency of reduced rational fractions in F_n. Hence each regular cell contains exactly one such rational, and there are φ(n).

Finally at initial speeds, stationary safety at 1/n implies every pair of distinct runners is separated by at least 1/n: their speed difference lies in 1,...,n−1, and those very same frequencies are tested at the origin. Summing the n circular gaps then forces every gap to equal 1/n. Thus the safe times are *exactly* t=a/n with gcd(a,n)=1. For odd n each is inside a strict half-turn chamber (denominator n exceeds n−1 after doubling). Each regular named cell therefore supplies just a single equality witness, no positive safe aperture. All the other named cells are entirely unsafe.

## Exact replay

For each odd n from 3 through 101 we enumerated all reduced fractions a/k∈[0,2] with k≤n−1, sorted by integer cross multiplication, took the exact rational midpoint of consecutive fractions, and formed the n−1-bit floor vector. Every strict word was unique; every regularity bit was equivalent to exactly one even-numerator unit fraction of denominator n inside the cell; regular count matched φ(n). Examples:

|n|open named cells|regular cells|
|---:|---:|---:|
|3|4|2|
|5|12|4|
|7|24|6|
|9|44|6|
|11|64|10|
|13|92|12|
|15|128|8|
|101|6088|100|

The n=5 and n=7 cell totals independently recover S510's archived counts 12 and 24. This is a *named* clock enumeration, not an unmarked A000568 or rooted-isomorphism count.

## Three archive bridges

- [S500 marked wall deck](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c): the first-hit wall labels are sufficient in this highly special initial difference set; the parity integration above proves injectivity rather than relying on a sum of wall counts.
- [S506 odd carousel local-mask capacity](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103): arbitrary physical configurations in that class have exponentially many masks; a simple consecutive row instead has a thin arithmetic path and one exact safe point per regular chamber.
- [S509b universal strict clock](https://github.com/eliottcassidy2000/each-problem/commit/3d69cb533799d9ba7caf8ec40d413a5263a38b47): named sparsity is a property of low-speed initial rows, not all runner movies. The upper velocity scale of a universal movie and the exact Farey size of this first row bookend the projection model.
- [Peer exact spine-bias ensemble](https://github.com/eliottcassidy2000/each-problem/commit/a246b5277d540e389c580c7c58d0784e972942a0): the ordered consecutive spine retains a different marked register; here the entire difference-sign bank reconstructs the Farey cell rather than merely its conditional average H.

The exact regular-cell witness criterion is special to odd initial segments and is not a proof that any prescribed primitive integer row must reach a regular or safe chamber.
