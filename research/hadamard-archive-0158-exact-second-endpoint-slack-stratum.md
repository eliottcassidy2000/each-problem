# Complete all-order second endpoint-slack stratum

Archive rotation 158/5413, S237. [Source endpoint slack theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/endpoint_slack/PROOF.md) classifies equality H-2N=1: exactly powers of two for a positive nonsink endpoint. This extends it to the *entire next possible odd gap*, H-2N=3, using a general root-deletion decomposition and a finite pinned card test. It is not a global Chan-Pak completeness theorem.

## Theorem

For a strong tournament rooted at a, write N=e_a for its number of Hamilton paths ending at a, delta=H(T)-2N. The possible endpoint counts on the stratum delta=3 are EXACTLY
 {3*2^k, 3*2^k-2, 5*2^k-2 : k>=0}.
The following families exhaust the strong rooted shapes (with the obvious overlaps in N):
 A. a has one outneighbor b; the remaining tournament I=T-{a,b} is transitive. Vertex b beats exactly the first and either second or third vertex of I.
 B. a has one outneighbor b; I is an ordered chain of singleton SCCs and one cyclic triangle; b beats exactly one vertex x of its initial SCC.
 C. a has two outneighbors, a has exactly one inneighbor, and the tournament is strong. Here H=5, N=1.
There is no delta=3 shape of larger root outdegree.

Thus for the minimum f(N) of total H among strong tournaments with endpoint N:
 - f(N)=2N+1 exactly at powers of two (inherited);
 - for every nonpower of two, f(N)=2N+3 iff N belongs to one of the three displayed rays;
 - at every other N, f(N)>=2N+5.
Finiteness of f is inherited from S233. The previous theorem only separated the first slack from all larger ones.

## 1. General lower slack and a monotone pinned card register

Let O=N^+(a), I=N^-(a), d=|O|, and e_O the sum of path-ending counts over O. For every Hamilton word ending a, count runs of consecutive O labels in that word, denoted r(P). Since O is nonempty, r(P)>=1. Remove terminal a and insert it immediately before any one of the O runs. The preceding vertex if present is in I, so the insertion is valid; all resulting paths end in I. They are distinct across choices and original words: delete a and reappend it to recover the word, and the chosen insertion position recovers the run. Thus
 delta>=B(T,a):=e_O + sum_(P ending a) (r(P)-1).                (1)
If desired the exact remainder is the number of paths ending I whose local triple predecessor u, root a, successor v forms u→a→v→u (so deleting root fails to give a path). We only need (1).

When adding vertices that beat a while keeping O fixed, B(T,a) cannot decrease. Indeed insert the new I vertex before the earliest old vertex it beats (which exists at or before a). This is a valid path insertion preserving the terminal vertex, injective by deletion. In an a-ending word, adding an I label cannot reduce the number of O runs.

Also
 e_O >= H(I)[H(O)+ sum_(v in O that beats some I vertex) H(O-v)]   (2)
if d>=2. The first contribution is a path of I, then a, then a path of O (a beats them all). For each active v in O insert v in a path of I immediately before its first outneighbor, giving an injective path of I+v ending in I. Follow by a and a path of O-v. These paths are disjoint by the O labels preceding a. Strongness guarantees at least one active v. Thus if delta=3 and d>=2, H(I) must equal1, since H(I) is positive odd and the bracket is at least2. So I is transitive. Equation (1) also implies d<=3 by positivity of each endpoint count in a strong tournament. For d=3, O cannot be cyclic, since H(O)=3 and there is another term in (2).

## 2. Close the d=2,3 branch with four tiny pinned tests

Both I and O are now transitive. Write I in increasing order x1,...,xm and O in increasing order. Strongness forces some O vertex to beat x1 (otherwise x1 is unreachable from a), and the last O vertex to beat some y in I (otherwise it is a sink). Select I' containing x1 and such a y. If these coincide and m>=2, include any second I vertex. On the resulting induced tournament with a,O,I', strongness persists: a reaches all O and x1, x1 reaches all I', every I' beats a, and each O reaches the last O vertex which reaches y. Thus for m>=2, there is a strong card with two I vertices; the card lower register B is <= the original B by monotonicity.

Exhaust the d×m binary cross matrix with both internal chains fixed, m=1,2 and d=2,3 (4+16+8+64=92 masks). These tiny tests give:
 d=2,m=1: 2 strong masks; min B=3; both have delta=3, N=1.
 d=2,m=2: 10 strong masks; min B=3; the sole B<=3 mask is all O→I (15), with actual delta=9, N=1.
 d=3,m=1: 4 strong masks; min B=7.
 d=3,m=2: 44 strong masks; min B=7.
Hence d=3 impossible at delta3. If d=2,m>=2 and delta3, the strong chosen two-I card must have every O→I' arc. In particular both O vertices beat x1. Pair x1 with ANY other I vertex: this card is now strong because the last O beats x1. The same forced mask shows both O beat every I vertex. But then T is the cycle of three transitive blocks a, O, I. Removing a leaves transitive O→I, so N=1. The inherited three-block count (or direct run enumeration) gives H=3·2^m-1, delta=3·2^m-3>=9, contradiction. Thus only d=2,m=1 survives, exactly family C.

Reproduction for finite tests: for each d,m, orient a→O,I→a, each shore by increasing labels, and for mask bit i*m+j orient O_i→I_j iff selected. Test strong reachability forward/reverse from a. Enumerate all (d+m+1)! permutations, count valid arcs and e_O, e_a. For each a-ending word add number of maximal O subwords minus one. Retain masks with e_O+sum<=3. The table above reports the full outcome; no graph class enumeration beyond n=6 is used by the reduction.

## 3. Exact outdegree-one slack decomposition

Suppose O={b}, I=T-{a,b}, B0={x in I:b→x}. Strongness makes B0 nonempty. For ordered complementary paths P,Q on I (P may be empty, Q nonempty), let V count those for which Q starts in B0; let W count those same ordered covers for which P is nonempty and ends in B0. Then the exact physical counts are
 N=V-W, H=H(I)+2V-W, delta=H(I)+W.                             (3)
Paths ending b concatenate a path of I, then a,b; paths ending neither a nor b contain a,b consecutively and have form P,a,b,Q (V choices); paths ending a have form P,b,Q,a (V-W because a nonempty P must beat b at its terminal). This proves (3) without requiring transitive I.

For every distinct unordered x,y in B0, there are at least two complementary ordered covers of I with end/start boundary {x,y}. To see this add the reversed direction to their pair and apply [the reciprocal clique threshold theorem](https://github.com/eliottcassidy2000/each-problem/commit/e496ff2b80cce9bbf04ad6a4ac26a5eb20cf4df3) at clique size2: at least two Hamilton paths in the augmented semicomplete tournament use that pair consecutively. Cut the named pair; each resulting complementary ordered cover is valid inside the original I because the only extra edge was cut. Distinct paths give distinct covers. Thus W>=2 binomial(|B0|,2), and W=0 iff |B0|=1 (B0 nonempty). For general delta this also gives H(I)<=delta and |B0|<=floor((1+sqrt(1+4delta))/2).

At delta3 there are exactly two cases:
 - H(I)=1, W=2. Then I is transitive, |B0|=2. The S237 pair-energy formula W=2 requires these two positions to have separation 1 or2; strongness forces the first chosen position to be the first vertex of I. If the smaller chosen binary power is 2^k, N=m_selector-2 is respectively 3·2^k-2 or 5·2^k-2. These are family A, all strong and with delta3 by construction.
 - H(I)=3, W=0. Therefore I consists of a unique cyclic triangle component and transitive singleton prefix of length p and suffix of length q. (A larger strong component has at least its order Hamilton paths, by the Hamilton cycle theorem; 3 is prime. The only nontrivial component can be C3.) Strongness and |B0|=1 force x to lie in the initial I component. Then N=V is the rooted path-cover response R_x(I). If p=0, the three-vertex component contributes exactly 3: respectively 1 from a singleton root subset, 1 from its outgoing two-element subset, 1 from the full cycle. Each of q singleton vertices is freely assigned to either path, giving N=3·2^q. If p>=1, x is the first singleton. The cyclic triangle contributes 3+3+6=12 to the unrestricted two-path cover sum; every other singleton is free. Hence N=12·2^(p+q-1)=3·2^(p+q+1). This is contained in the same ray and all k>=0 occur already at p=0. These are exactly family B.

The small d=2 shape has N=1, already on the second ray. Together with S237's delta1 classification and the oddness of H, this proves the theorem and the new lower bound for every remaining N. For arbitrary fixed delta and outdegree one, deleting b leaves a tournament of count<=delta, and only O(sqrt(delta)) backward arcs from b are possible; the SCC + Busch order bound from earlier rotation 152 therefore gives a bounded feedback-arc description. This is a useful structural route to higher slack strata, but not their classification.

## Archive/peer connections
- [Opus S192 analytical profiles](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432) uses a few rigid structural observables rather than brute enumerating all tournaments; here two pinned shores plus the run register reduce an all-order root classification to 92 small masks.
- [Mac-mini S49 two-pin residual closure](https://github.com/eliottcassidy2000/math/commit/5e14bd9d43e3d2622adeac7a09da120dfb749362) isolates the exceptional compressed window via named pins. Here x1 and the last outneighbor's target are the actual two pins keeping every retained card strong.
- [Death-star S85 discrepancy/Pfaffian recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2704-from-death-star-2026-07-21-death-star-s85-deep-paleyqua.md) distinguishes generic high-count behavior from rigid structural bases. The present endpoint-extremal stratum is fully structural and uses no random-tournament or quasirandom count law.
- [Gauss S166 strong wrapper and equal full response cube](https://github.com/eliottcassidy2000/each-problem/commit/541348f2b0eb77b3e3d3a1d2d8a516aee1cd0a5e) shows which marked local probes distinguish equal scalars. Our B register adds a named run count that constrains the root even before computing the whole total. Different predicates, no inference from cospectrality.
