# Klein S397: logarithmic repair of domination versus transitivity

Source: https://github.com/eliottcassidy2000/math/commit/f7babe6a2a1848220f4dfce9661adc71aa39704d . Historical THM-1850 proves gamma+tr≤n+1 but leaves its equality and a sharper deficit scale.

Let A be any transitive subtournament, a its source, k=n−|A|, and B={x outside A:x→a}. Then gamma(T)≤1+gamma(T[B]) (empty set has domination zero). Indeed a dominates A and every outside vertex not in B. A dominating set in B closes the only uncovered part. The greedy maximum-outdegree recursion chooses one vertex and leaves at most floor((b−1)/2) vertices, so gamma(T[B])≤floor(log2(b+1)). Consequently
gamma(T)≤1+floor(log2(n−tr(T)+1)).
Moreover gamma+tr=n+1 iff T is transitive, or tr=n−1 and there is no universal source. For k≥2, the original n−tr+1 bound cannot be tight: if b,c are outside a maximum A with b→c, drop c from {a}∪(V−A), giving size k. For k=1 the bound says gamma≤2, and gamma=1 precisely for a universal source; k=0 is tautological. This corrects the inconsistent archive headline that equality occurs only for transitive tournaments.

The 3-cycle has k=1,gamma=2, while the order-four strong tournament is another example. Directed transitive source-plus-complement is a marked cover: similarities to Zeckendorf defect support or rooted stars are structural, not a Collatz result. The bound applies without a join or score-regularity assumption.

Exact labelled census through n=6: (n,boards, equality original, of these k=1) 1,1,1,0; 2,2,2,0; 3,8,8,2; 4,64,56,32; 5,1024,640,520; 6,32768,8880,8160. Tested gamma by subset domination, tr by iterative source deletion. This also checks the strengthened logarithmic bound on every board.
