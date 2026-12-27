# Unique nontrivial partition/distinct-partition two-way bridge

Source [S83](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a). Let p(n) count integer partitions and q(n) count distinct-part partitions, with domain positive integers. The archived p(5)=7,q(7)=5 is a genuine unique nontrivial fixed point of the composition, not merely a small list of numerical matches.

Increasing the largest part by one injects partitions of n into partitions of n+1, and the all-ones partition of n+1 is missed for n≥1. Thus p(n+1)≥p(n)+1. Since p(4)=5, p(n)>n for all n≥4; the only positive fixed points are 1,2,3. In particular p(n)≥n+5 for n≥6 by p(6)=11.

The same largest-part rule injects distinct partitions. An image has largest two parts differing by at least2 (singletons allowed). For any N≥5, a distinct partition of N with consecutive largest two parts exists: N odd, use ((N+1)/2,(N−1)/2); N even≥6, use (N/2,N/2−1,1). Thus q(N)≥q(N−1)+1 for N≥5. As q(10)=10, q(N)≥N for N≥10.

Therefore for n≥6, q(p(n))≥p(n)≥n+5, so no fixed points there. Direct table:

|n|1|2|3|4|5|
|--:|--:|--:|--:|--:|--:|
|p(n)|1|2|3|5|7|
|q(p(n))|1|1|2|3|5|

Exactly 1 and5 are fixed. The fixed points of p∘q are consequently 1 and7: if p(q(m))=m, set n=q(m), obtaining q(p(n))=n and m=p(n). In fact every orbit of q∘p starting from n≤4 falls to1, the seed5 stays5, and every n≥6 iterates strictly to infinity. The growth step ≥5 proves this without relying on an asymptotic formula or a Collatz analogy. The corresponding p∘q classification follows by mapping once through q and using p injective on positive integers.

These are genuine elementary dynamics of the partition bridge. They neither imply the Collatz conjecture nor say that p transports arbitrary tournament identities. Compare the [peer's actual-state phase obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7a93fa91398cf6aefe5e92ae4b8cba465e412c63), where a monotonicity statement about an encoded number is insufficient until it concerns the actual integer; for the present composition, the elementary injection directly controls actual iteration.