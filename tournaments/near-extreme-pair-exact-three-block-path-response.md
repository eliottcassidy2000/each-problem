# Transfer 1147 — exact replacement of the scalar nesting heuristic
Source https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c (S110).

Let T have distinct vertices a,b of scores 1 and n−2, with inner vertex set I=T\{a,b}. Write H(S) for the number of directed spanning paths of S, including H(empty)=1. For nonempty S let H_{X,Y}(S) denote paths with first vertex in X, last in Y. Allow wildcard endpoint *; on empty S set any boundary filter to 1 where the associated external arc is absent.

Case a→b: necessarily b→I→a and the exact all-order response is
H(T)=H(I)+Σ_{L⊆I}H(L)H(I\L).
Indeed a→b consecutive splits I into prefix/suffix; if b comes before a they must be the global endpoints with all I in between. This is a positive two-path-cover term, not a linear anti-correlation in inner H.

Case b→a: let x be a's unique outneighbor in I, y be b's unique inneighbor in I. Classify by the two possible orders of apices. For a before b, the middle segment M must contain x and y and begin at x, end at y; the prefix and suffix are unrestricted because x,y already in M. Its count is
Σ_{M⊆I, x,y∈M} H_{{x},{y}}(M) Σ_{L⊆I\M} H(L)H(I\(M∪L)).
For b before a, use ordered partitions I=L⊔M⊔R. Prefix L, if nonempty, ends at y; suffix R, if nonempty, begins at x; nonempty M starts outside {y} and ends outside {x}. Empty M allowed because b→a. Thus the count is
Σ_{L,M,R} H_{*,{y}}(L) H_{I\{y},I\{x}}(M) H_{{x},*}(R),
with each empty block contributing 1. Add these two terms. These are bijective concatenation formulas recording all named contacts, independent of how large the inner board is.

The proposed scalar formula in H_inner and the a,b arc already fails at n6. In the score list (1,2,2,3,3,4), lex masks 32678 and32614 have b→a, a=5,b=1,x=0; respective y=3,4; both inner H=5, yet outer H=25,29. Even both x≠y does not repair the observer. A third witness mask32743 has x=y=0 and H=23. Thus at least a named port/path-cover register is needed. The n5 formula is a genuine small-size coincidence of port constraints; no pointwise monotonic inference in n. The peer's common-port strong wrapper family https://github.com/eliottcassidy2000/each-problem/commit/81e8aae388494ec016b35549bc3ffdc9bdc3456e supplies a useful contrast: there ordered stacks preserve specific cover inventories, not just the scalar H.
