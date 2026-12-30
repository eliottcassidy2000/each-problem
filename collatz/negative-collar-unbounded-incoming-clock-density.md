# Negative collar: remove every incoming clock, including k=o(log Q)

This strengthens the [virtual survivor bound below 0.543 marked](https://github.com/eliottcassidy2000/each-problem/commit/7623ee6d78fbcc02dc9cda50590a7c43159315b2). The missing ingredient is a late-arrival image estimate, also used in [Worst-root inverse cost and smaller visitors to Collatz triples, §5](https://rstation.ai/problems/collatz/papers/229/v1). We give the argument explicitly.

Let x=2q·8^k−5, y=2q·9^k−5, k>=2. The actual accelerated Collatz corridor from x to y consists of 2k odd departures, or 3k shortcut steps. The event E_k(q) is that *some positive integer z<x ever visits y*, with no incoming clock restriction. Equivalently it visits some actual corridor site (if it visits y, that itself is a site; if earlier, append the rest). An even visitor can be replaced by its odd part before reaching the odd target y, so we may restrict to odd sources without changing this event.

**Theorem.** For every fixed k the natural density of E_k among positive q exists and equals the Haar measure of the actual-founder virtual bank M_k (negative endpoints whose off-cycle length s<=2k). Consequently more than 45.7% of q have no smaller visitor at ANY incoming clock on the entire actual corridor, including its even intermediate sites. Uniformly, for any integer-valued k=k(Q)>=2 satisfying k=o(log Q), the upper proportion of E_k in q∈[Q,2Q) is at most 0.543+o(1). This is an unrestricted incoming-clock, finite outgoing-corridor statement; it does not assert a divergent orbit or that no smaller visitor ever meets the orbit after y.

## Late arrivals

Let T be the shortcut Collatz map. For I=[1,Y] intersected with the integers, put R=T^L(I). Every site v∈I reached from I at a time at least L lies either in R or between two visits to R, within the last L steps before the next visit (since T^L(v)∈R). For each most recent r∈R, determinism fixes the next return, hence at most L+1 such sites. So the total number is at most (L+1)|R|.

Fix 1/2<β<log_3 2. Each length-L parity string is one residue mod 2^L, by induction. Words with at most βL odd departures have endpoint at most Y(3^β/2)^L+(3/2)^L, from their affine iteration and the bound on the geometric sum of offsets. The other words count at most 2^(L H_2(β)) (Y/2^L+1) starting integers, by the binomial entropy bound. Thus with an absolute ρ=max(3^β/2, 2^(H_2(β)−1))<1,

    |R| <= O(Yρ^L+2^L).

This finite inequality holds uniformly in Y,L; no assumption on ultimate convergence. The image-size argument is the short proof of the late-arrival bound in the cited paper.

## Fixed k: exact all-time physical density

For any fixed incoming shortcut clock cutoff L, there are only finitely many inverse odd-gap words. For a word of t<=2k accelerated steps there is no smaller physical visitor, by the [negative-lift collar inequality](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5). For a longer word, its initial 2k reversed gaps have actual negative founder (δ,h) with off-cycle s<=2k, and positive lift w=2^δ(x+5)−h. The remaining t'>=1 gaps with total exponent B give z=(2^(δ+B)/3^t')x+constant. Equality of the slope with 1 is impossible. Thus for all sufficiently large q on any fixed word's legality class the crossing inequality is exactly 2^(δ+B)<3^t'. Every word meeting that inequality and its congruence physically lifts for sufficiently large q, by positivity and the same affine formula. The coefficient of q in x is a ternary unit, so these finitely many words give their exact Haar union as natural density. The union over all L is precisely M_k.

For q<=Q, take Y=2·9^k Q, so every possible source and target is in I, and q→y is injective. The number missed by the clock L cutoff is <=O((L+1)(Yρ^L+2^L)). First let Q→∞ at fixed L,k, then L→∞. The resulting upper and lower densities squeeze to μ(M_k). Because M_k⊆M, the strict upper bound 0.543 applies. Also M_k increases to M as k→∞, since each finite founder has a fixed finite s; therefore the limiting all-time owner fraction over the growing sequence of fixed k densities is 1−μ(M)>0.457.

## Simultaneously growing k

For k=o(log Q), choose L=ceil(sqrt((k+log log Q)log Q)). Then L=o(log Q), k=o(L), and L→∞. For q∈[Q,2Q), x≥Q for large Q. The earlier elementary affine height inequality applies to all words with acceleration length <=L, as Q grows faster than (9/2)^L. Any smaller visitor through cutoff L therefore marks a cylinder in M with modulus dividing 3^L. At most 0.543Q+3^L q can do so, by exact CRT counting, and 3^L=o(Q).

Take now Y=4·9^k Q. The number of q with any late visitor is at most
    O((L+1)(9^k Q ρ^L+2^L))=o(Q),
since k=o(L) and L=o(log Q). Combined with the early bound this gives the asserted uniform estimate. The proof gives actual all-incoming-clock owners for unbounded corridor lengths, for example k=floor(sqrt(log Q)), not merely ever-longer bounded searches.

This is a different obstruction from Haar survival: it transfers the result to real positive integer trajectories with no restriction whatsoever on the rival's incoming time. A subsequent exit past y can still join a smaller orbit, as must happen on a terminating trajectory. Nothing here supplies a global counterexample to Collatz.
