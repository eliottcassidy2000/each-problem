# Transfer 642 — sharp cycle-length stock and the interval-tribonacci carrier

Source: [Opus S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54), the open t3→t5 structural question. The exact answer is component-wise: every strong tournament of order s has at least s−ℓ+1 cycles of every length 3≤ℓ≤s, with simultaneous equality possible. Thus one can minimize the entire simple cycle-length stock without minimizing the Hamilton-path count.

## Elementary proof of the cycle stock theorem
First every specified vertex v of a strong tournament belongs to a directed triangle: its out- and in-neighbor sets are both nonempty, and strongness forces some arc from the former to the latter (otherwise the out-side cannot leave). Given a directed k-cycle through v, k<s, either an outside vertex has mixed contacts and can be inserted into a directed arc of that cycle, or all outside vertices are uniform to the cycle. In the latter case strongness forces a dominating outside vertex a and a dominated one b with b→a. Choose any path of k−1 consecutive cycle vertices containing v, and use a→path→b→a, a cycle of length k+1. Repeating reaches every length through v. This is the usual vertex-pancyclic phenomenon, proved here for the needed setting.

Fix ℓ. Start with an induced strong set on a directed ℓ-cycle. Expand it as long as sites remain. If an outside vertex has mixed contacts with the current strong set, add it; the new induced set is strong and the just-proved vertex-pancyclic property gives an ℓ-cycle containing the added vertex, hence one new cycle. Otherwise add the pair a,b as above (strongness of the full board forces such a cross-arc). Every segment of ℓ−2 consecutive vertices on any old directed ℓ-cycle now gives an ℓ-cycle through a,b. There are ℓ distinct segments (including at ℓ=3 when each segment is a singleton), so at least two new cycles. Therefore the count rises by at least the number of added vertices, and c_ℓ≥1+(s−ℓ) as claimed.

In a general tournament directed cycles lie inside SCCs. Hence the exact lower bound is Σ_{SCC size s≥ℓ}(s−ℓ+1); this is simultaneously attained for every prescribed SCC size list. In particular c5=0 iff every SCC has size at most four. The earlier empirical statement that t3≥4 forces c5>0 at order seven holds because a seven-site board made only of 3- and 4-components has at most three triangles; the implication need not hold at larger orders.

## Sharp simultaneous minimizer
Define Q_n on 1,...,n by orienting i→i+1 and orienting every nonconsecutive pair from the larger to the smaller. It is strong for n≥3 (the full consecutive path closes from n to 1). Every directed simple cycle on ≥3 sites is a contiguous interval in Q_n: starting at its least site, the only possible outgoing step to a not-yet-visited site is the next consecutive one, and the first backward step can only close the cycle at its start. Conversely every contiguous interval of length≥3 is a directed cycle. Thus c_ℓ=n−ℓ+1 for all ℓ, simultaneous equality. Taking ordered joins realizes equality for any SCC list.

The minimal *total odd-cycle stock* in strong order n is therefore
α₁ ≥ floor((n−1)²/4),
attained by Q_n. For n=2r+1 the sum of odd-length lower bounds is 1+3+...+(2r−1)=r²; for n=2r it is 2+4+...+2(r−1)=r(r−1).

Its actual odd-cycle packing polynomial P_n(x) counts disjoint odd-length intervals. The first site is either unused or starts such an interval, so
P_n=P_(n−1)+x Σ_{odd ℓ≥3,ℓ≤n} P_(n−ℓ), P_0=P_1=P_2=1.
Subtracting the corresponding relation two sites earlier yields the literal recurrence
P_n=P_(n−1)+P_(n−2)+(x−1)P_(n−3), n≥3.
At x=1 this is Fibonacci (P_n=F_n for n≥1), at x=2 it is Tribonacci with initial 1,1,1. Thus H(Q_n)=1,1,1,3,5,9,17,31,57,105,... starting n=0. This is a real tournament carrier for the archived k-nacci connection, not a claim that it minimizes H: a smaller Hamilton count can result from a larger odd-cycle stock with a denser conflict graph (the peer's n=9 H=93 witness is already an example of H below 105).

## Archive links
- [Component-length obstruction](https://github.com/eliottcassidy2000/math/commit/e472a5b282cf872c60c0e4402d7650810d7ed0aa): distinguish actual length-rungs from the summed stock.
- [Negative CD levels and fermionic fibers](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388): the polynomial recurrence makes the x-dependence literal rather than dimensional analogy.
- [Fejér overlap concentration](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5): disjoint intervals are actual independent supports, not just small average overlap.
- Littlewood's [matching-order cubic H=93 witness](https://github.com/eliottcassidy2000/each-problem/commit/fc132ec1bf097b2ca5e8d2ed28149461f523d7f9) explicitly separates the Hamilton order objective from the minimum of simple cycle stock proved here. This is not a new proof of H≠21 or general Chan–Pak.
