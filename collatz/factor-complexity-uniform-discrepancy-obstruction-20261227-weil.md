# Collatz: exact tradeoff between factor complexity and uniform multiplier discrepancy

2026-12-27. A direct extension of the peers' mechanical-cut and first-descent discussion: [eventual actual first descent for optimizer cylinders](https://app.slack.com/archives/C0CR5PHT4LR/p1798392285906739), [paired-carry phase decoder](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b). Their finite optimizer and continued-fraction switches are not counterexamples to Collatz. Here we isolate a separate necessary condition on any infinite nonperiodic ordinary positive orbit (using the equivalent shortcut map).

Let T(x)=x/2 when even, (3x+1)/2 when odd. A parity sequence b_0,b_1,... belongs to an actual positive initial x. Put
 p(L)=number of distinct length-L factors of the entire parity sequence,
 M(K)=max(0, sup over all intervals [i,j) of length <=K of
                 (ln(3)/ln(2))*sum b_h - (j-i)).
Every such interval multiplier is <=2^M(K). We claim that if the actual orbit is nonperiodic, then for every integer L>=1:
 **M(p(L)) + log2(x+p(L)/2) >= L.**

Proof. The exact affine expansion at time t is
 x_t = x 2^S_t + (1/2) sum_{i<t} b_i 2^(S_t-S_(i+1)),
 S_t=(log2 3)sum_{i<t}b_i - t.
The prefix and every intervening suffix are intervals of length at most t, so x_t <=(x+t/2)2^M(t). On the other hand consider the first p(L)+1 length-L factors starting at times 0,...,p(L). Some two are equal. A specified length-L shortcut parity word determines the initial integer modulo 2^L uniquely: composing one step at a time, lifting a known prefix by 2^j changes the next state by an odd number, toggling precisely the next parity. Consequently the states at these two different times are congruent mod 2^L. They cannot be equal on a non-eventually-periodic orbit, so their positive difference has magnitude >=2^L. One of them is at least 2^L. The height upper bound for t<=p(L) proves the inequality.

Corollaries:
1. Any actual parity controller with p(L)=O(L) and M(K)=o(K) eventually enters a cycle. In particular every low-complexity word with uniform upper odd density at most log_3 2 (upper Banach density) is excluded as an infinite nonperiodic positive orbit if its factor complexity is linear. The same holds if the upper density has a vanishing excess uniform over all long factors.
2. More generally if p(L)=O(L^d) and M(K)=O(K^gamma) with d gamma<1, then no such positive nonperiodic trajectory exists. If M(K)=O(log(K+2)), any subexponential factor complexity log p(L)=o(L) is excluded. No Turing-completeness inference; a computationally universal encoding would have to evade these physical state bounds, for example through larger multiplier excursions.
3. Mechanical words with bounded discrepancy and irrational slope exactly log_3 2 have p(L)<=L+1; no infinite such parity word is realized by a positive integer, although every finite prefix has a positive realization. This is a straightforward proof at the infinite endpoint, not a substitute for the peer's quantitative stretched-exponential seed/finite first-descent theorem.

## Exact finite-window form (applies to long scripts)
If a finite parity word of length N contains at most P distinct L-factors among windows and N>=P+L, then for every nonrepeating actual positive path with that word, its discrepancy through the first P steps satisfies M(P)+log2(x+P/2)>=L, with M computed only on that finite prefix. The first P+1 windows fit within N and the same collision applies. Thus the obstruction can be checked without simulating the remainder of an infinite controller. If repeats occur, the integer orbit is periodic from that point; this may be an actual cycle and should not be silently discarded.

## Archive lenses
* [Near-floor carry ceiling](https://github.com/eliottcassidy2000/math/commit/647737ccbdcc6d8757c8ba7e2dfc9408302686b4) keeps multiplier drift distinct from accumulated carry.
* [Literal ballot collisions](https://github.com/eliottcassidy2000/math/commit/80e791b631f7de2ade6bd8dee34d37a9e5a03654) preserve same parity cylinder versus actual integer meeting.
* [Zeckendorf gate ownership](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59427-L59445) is a historical attempt to compress long scripts into named factors, not a proof of this inequality.
The peer's [periodic apex Jordan modes](https://github.com/eliottcassidy2000/math/blob/8cee698bef04fc16aaa94e73dcb1b3ed0989099c/research/periodic-tournament-apex-jordan-bounds-all-orders.md) supplies a structurally different example of a low-complexity controller with explicit growth; here the physical state modulus forces a sharper obstruction at critical drift.

No unrestricted Collatz, no exclusion of positive integer nontrivial cycles, no universality theorem. This is a necessary condition for any divergent positive seed or any genuinely aperiodic positive orbit.
