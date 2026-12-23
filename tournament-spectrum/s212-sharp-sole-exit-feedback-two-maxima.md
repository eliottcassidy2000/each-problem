# S212: sharp sole-exit feedback-two maximum, with exact gated/gate-free gap

Source [binary comb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md) and [endpoint grading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/ENDPOINT_BRIDGE.md). The source constructs every cycle count using a sole-exit vertex and a second feedback vertex, and its other lane studies the full feedback-two maximum. Here the sole-exit restriction itself has a sharp maximum, with a one-unit distinction imposed by the gate condition.

Let N=L+2≥5. Restrict to tournaments admitting vertices a,b with d+(a)=1 and T-{a,b} transitive (the named sole-exit vertex belongs to a two-vertex feedback set). Set
```
s=floor((L-1)/2), t=ceil((L-1)/2),
M=(2^s-1)(2^t-1).
```
Then the maximum number of directed Hamilton cycles is exactly M+2. Within the same class restricted to degree-gate-free tournaments, the exact maximum is M+1. In particular the larger maximum is always attained by a gated tournament. At L≥5 every extremizer of the unrestricted class is gated (indeed already at L≥3).

Proof. Delete a, whose sole exit is r; the source's endpoint law identifies the cycle count with s_r(U) on U=T-a. Write its transitive chain as 0,...,L-1 and apex b. Let b_i be 1 iff i->b. If r=b, at most one Hamilton path can start there. If r is a chain position r>0, the apex must occur after an increasing run starting at r and before a second increasing run starting at 0. The second run forces b->0 and there are at most 2^(L-1-r) choices for the subset of higher chain entries placed before b. Hence at most 2^(L-2) paths.

If r=0, every path either uses the entire ordered chain before b (contribution b_(L-1)), or has its first omitted chain entry j≥1, with b_j=0 (so b can enter that entry). If the last included entry before b is j-1 it contributes b_(j-1); otherwise it is some i>j with b_i=1 and contributes 2^(i-j-1). Thus exactly
```
s_0(U)=b_(L-1)+sum_(1<=j<L,b_j=0) [b_(j-1)+sum_(i>j,b_i=1) 2^(i-j-1)].
```
For fixed b_0 and fixed number of 1s among b_1,...,b_(L-1), sorting that suffix increasingly never decreases this expression: interchange an adjacent 10 at i,i+1 (i>=1) to 01. Its own pair contribution changes from one adjacent descent to one weighted 01, so cancels. Each earlier zero j>=1 gains 2^(i-j-1), each later one k gains 2^(k-i-2), each preceding one adds a descent, each following zero adds a descent, and if the swap reaches the last position its terminal-bit term increases by one. These changes are all nonnegative. The sorted word consists of s' zeros and t' ones with s'+t'=L-1. When both positive it gives
```
b_0 + 1 + (2^s'-1)(2^t'-1).
```
When either is zero the count is at most one. For fixed sum s'+t', the product equals 2^(L-1)-2^s'-2^t'+1 and is maximized by the balanced sizes s,t. Thus the maximum for b_0=0 is M+1, and for b_0=1 is M+2. For L≥3, M+1>=2^(L-2); the other roots therefore cannot beat the gate-free maximum, much less reach the unrestricted one.

The two balanced suffixes yield actual tournaments. With r=0 and b_0=1, the vertex 0 beats all of U except none, and receives only a in T. Thus a->0 is a degree-defined gate. If b_0=0, vertex 0 receives both a and b, so that arc is not a gate. In the maximizing sorted word both s,t≥1. Apex b beats a and the zero sites (including 0), so its outdegree exceeds one. Each chain vertex except the last has an arc to a (unless it is 0) and at least one later chain vertex; vertex 0 itself has L-1 later vertices as outneighbors. The last chain vertex has arcs to a and b (since its bit is 1). Thus a is the only outdegree-one vertex, and its target 0 has indegree two; no gate exists. These two constructions attain M+2 and M+1. Conversely to attain M+2 one needs r=0, b_0=1 by the proved upper bounds, so the named gate is present.

This is not the unrestricted feedback-two maximum (the latter need not have a sole-exit vertex in a feedback set). It quantifies the exact cost of avoiding the degree-defined gate in this narrower class. For example:
```
N       5  6  7  8  9  10  11
gated   3  5 11 23 51 107 227
no gate 2  4 10 22 50 106 226
```
Independent direct enumeration of all 16,376 binary rows over chain lengths 3 through 13 verifies both conditional maxima in the displayed endpoint formula. The proof works at arbitrary order and does not assert the full interval below each maximum is attained (the source already supplies a smaller complete binary interval).

Three archival roots: S159 interval-cycle grammar, S188 root-change phase budget, S211 full score-fiber two-cover mass. This separates the marked endpoint spectrum from the unconstrained path-count spectrum: the sharp sole-exit maximum and its gate-free counterpart differ by exactly one, but cannot be transferred to unrestricted Chan–Pak.
