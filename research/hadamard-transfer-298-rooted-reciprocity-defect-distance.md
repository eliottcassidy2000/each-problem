# Transfer 298 — rooted reciprocity defect has exact detection depth
Source [kind-pasteur S10](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), THM-016, proves Claim (B) by induction on a tournament and notes partial digraphs can fail. This was a separate identity from OCF. Our earlier [signed position proof](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4) treated a tournament exterior and two possibly defective ports; now allow defects anywhere in the entire digraph.
## Exact defect resolvent
Let A be any zero-diagonal adjacency matrix over a commutative ring. Define symmetric pair defect E=A+A^T−(J−I). For a binary digraph each E_ij is −1 for missing pair, 0 for ordinary tournament pair, +1 for bidirectional pair. In the squarefree vertex ring, X=diag(x_i),
```
M=(I−XA)^−1X; F=1+1^TM1;
Y=(I+XA)^−1X=−M(−X);
Z=(I+XA−XE)^−1X=(I−YE)^−1Y.
```
Since I−XA^T=(I+X)(I+XA−XE−XJ), the rank-one inverse formula yields
```
M^T=Z+Z1 1^TZ/(1−1^TZ1),  hence  M^T1=F Z1.
```
Also Z−Y=Z E Y. Therefore the following is an exact polynomial identity (all inverses have constant term one):
```
M^T1−F Y1 = F Z E Y1.
```
The coefficient of x_S in root component v on the left is precisely
```
h_end(S,v)−Σ_(R⊆S,v∈R)(−1)^(|R|+1) H(S\R) h_start(R,v),
```
the historic THM-016 discrepancy, with H(empty)=1. For E=0 this vanishes, giving the archived Claim B even over general commutative rings. For a defective board the entire failure is the marked factor E, not a generic truncation error. Scalar summation likewise yields F(X)F(−X)−1=F 1^T Z E Y1. If defect entries are confined to a marked set W, Z=Y+Y_{·W} E_W (I−Y_W E_W)^−1 Y_{W·}; hence the correction can use the |W|-dimensional port inverse, rather than treating every exterior vertex as defective.
## Binary graph: exact first failure order
For an ordinary binary digraph (possibly missing or bidirectional pairs), let W be the endpoints of its defective pairs. Let l be the shortest directed A-path distance from root v to W, with infinity if unreachable. **The minimum size of an induced set S containing v for which Claim (B) fails is precisely l+2**, or infinity if l is infinite.
Proof: expand Z as the path matrix for weights E−A, using squarefree variables, and Y as the path matrix for weights −A. In any contributing monomial of (F Z E Y1)_v, the Z path reaches an endpoint of a nonzero E entry, then the E edge transfers to its other endpoint, which begins a Y path. A path to W must make its first entry along genuine A arcs (with negative weights), because E has both endpoints in W. Thus it needs at least l steps. The defect transfer requires a further distinct vertex; a contributing squarefree monomial has degree at least l+2. An unreachable W contributes nothing exactly.
When l is finite, choose a shortest directed path v=v_0→...→v_l=a in W and a defective neighbor b of a. All earlier vertices are outside W, so b is new. On the support S={v_0,...,v_l,b} of l+2 vertices, only the pair a,b is defective; the minimum-degree terms must have F constant, a Z path of length l and Y a singleton. No smaller Z path can reach W. Every surviving term has the common sign (−1)^l E_ab and weight 1, because all l path edges enter W for the first time at the last vertex. At least the chosen path contributes, so the coefficient is a nonzero integer. This proves equality of the first failure size. For l=0 one defective pair already witnesses failure. The integer noncancellation is not asserted over finite characteristic (there the exact resolvent still holds).
In particular a root can be completely blind to defects in an unreachable component, yet if it reaches a defect through a thin directed corridor its first failure is delayed by precisely that corridor length. This is stronger than the two-site global diagnostic: Claim (B) can hold on all small rooted cards of a defective graph for a quantified structural reason.
Sharp delay family: a directed path into a defective edge, with all other pairs ordinary and oriented backward over gaps (v_i→v_(i+1) on the corridor, v_j→v_i for j≥i+2); append b with backwards arcs to every earlier corridor vertex and defective pair a,b missing. Root v_0 reaches W first at distance l, hence exact witness size l+2. There are no other defective pairs. This realizes every finite l≥1; for l=0 use a missing pair.
## Replay
Exhaustive all 4,165 labeled zero-diagonal binary digraphs n=1..4 and 131,857 rooted induced-card checks, independent Hamilton path DP and signed subset summation. Every first nonzero card order matches graph distance. Rooted-board counts: first failure size 2:14,484; size 3:1,490; size 4:72; no failure:539.
## Cross-links
- [orbit edge decomposition](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f): the distinction between a nominal flip and a physical edge licenses keeping the actual defect pair, not aggregating missing and double contacts.
- [tournaments as proof engines](https://github.com/eliottcassidy2000/math/commit/22e32dc5e5379b6507438486813a76bcdf22d235): an exact witness is preferable to a scalar invariant; here minimal defect detection order is the literal graph distance.
- [fragmented cover-gap stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2468-from-death-star-2026-07-18-death-star-s57-cont2-the-stab.md): a near-identity on small windows can miss a deferred obstruction. The delayed-defect family makes this issue exact.
- [Gauss heterogeneous seam depth](https://github.com/eliottcassidy2000/each-problem/commit/17cb5b453a26b8d5ef7c24bb81343104fea68a2f): fixed physical local structure can defer a detected mismatch arbitrarily far; here the depth itself is a directed-distance integer, not a valuation.
- [Euclid full asymmetric bank](https://github.com/eliottcassidy2000/each-problem/commit/96cbd0ec83c4502bca2608863ee220cedf44cbcf): one minimum-valuation column identifies its whole quotient. Here a shortest named defect path identifies the first failing rooted card, not the corrected scalar path count at all supports.
Next: mixed-characteristic version in which coefficient cancellation can hide the shortest witness; finite-rank E resolving all higher corrections. No OCF equivalence or major conjecture inferred.
