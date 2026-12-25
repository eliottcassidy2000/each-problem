# S108g: exact maximal-run block count, and a cubic separation of singleton layouts

Source: [Kind-Pasteur March 14 S108g](https://github.com/eliottcassidy2000/math/commit/d03644f1e4e94a74e8519c738df178b439fe4667). Its block Möbius attempt correctly locates the maximal-run issue but the archived execution stops in the f-string at Step 2. The old proposed level count is not a positive marked-succession count. We retain the value partition, not just its size.

## Exact theorem

Partition [n] into r consecutive value intervals of lengths b_i, in increasing value order. An ordering of these intervals gives a permutation with exactly this **maximal** ascending-run partition, and no descending succession, iff it avoids the ordered adjacent block pairs F_i=(i,i+1) for all 1<=i<r and R_i=(i+1,i) precisely when b_i=b_(i+1)=1. Indeed a reverse succession requires max(I_(i+1))-min(I_i)=1, hence both singleton and consecutive; no other descending pair is possible. Each block is internally ascending. The weight 2^(n-r) is constant on this class.

Set E={i:b_i=b_(i+1)=1}. Use a conflict graph with vertices F_1,...,F_(r-1) and R_i for i in E; edges only R_i--F_j for |i-j|<=1. A set of forbidden directed bonds can be imposed simultaneously iff independent in this graph: the opposing same-edge pair makes a 2-cycle; opposing adjacent edges demand two incoming or outgoing arrows; otherwise all connected bond components are coherently directed intervals. Contract those paths, counting (r-j)! orders for j imposed bonds, even if additional unmarked bonds appear. Inclusion-exclusion therefore gives
[
Q(b)=\sum_{j=0}^{r-1}(-1)^j (r-j)![z^j]P_E(z),\qquad
P_E(z)=\sum_{B\subseteq E} z^{|B|}(1+z)^{r-1-|N[B]|},
]
where N[B] is the union of the radius-one neighborhoods of B within [r-1]. This is exact; all compositions are disjoint maximal value partitions and D_n(2)=sum_b 2^(n-r)Q(b). The same with x^(n-r) gives D_n(x).

Four-state transfer: scan binary choices u_i=1[i in B], constrained to zero outside E, with u_0=u_r=0. After appending u_(i+1), multiply by z^(u_i) and by (1+z) iff u_(i-1)=u_i=u_(i+1)=0. Store last two bits. This computes P_E in O(r^2) coefficient arithmetic (O(r) scalar operations per evaluation). Separate singleton runs have disjoint neighborhoods because consecutive runs are separated by at least one nonsingleton block; their local conflict-polynomial factors multiply, together with (1+z) for untouched forward vertices. Boundary singleton runs use a truncated neighborhood. Thus the multiset of singleton run lengths *with endpoint status* and r is sufficient; the order of interior runs is irrelevant. Non-singleton lengths matter only to n and the weight.

## First higher overlap defect

Write S=singleton, N=length two. Compare A=NSSSNSSSN and B=NSSNSSSSN, both r=9, n=12, 6 singletons, 3 nonsingletons, 4 eligible reverse edges, no reverse edge at the outer endpoints. Counts and pair conflicts coincide, but their conflict polynomials differ by
[
P_B-P_A=z^3+3z^4+4z^5+z^6.
]
Explicit coefficient rows in increasing degree:
A: 1,12,54,116,131,84,34,8,1.
B: 1,12,54,117,134,88,35,8,1.
The first difference comes from shared-neighbor pairs of reverse bonds at distance 2; this is a three-event distinction. Q(A)=81573, Q(B)=81123. At fixed n the weighted counts differ by -3600.

Append t identical N blocks at the right to both patterns (r=9+t, n=12+2t). All new vertices in the conflict graph are isolated F's, hence the polynomial difference is multiplied by (1+z)^t. Let D(m,t)=sum_j (-1)^j binom(t,j)(m-j)! count permutations of m blocks avoiding t named forward bonds along one path. Then
[
\Delta Q=-D(r-3,t)+3D(r-4,t)-4D(r-5,t)+D(r-6,t)<0.
]
For m>=t+2 there is a spectator; inserting it in any of m slots in an admissible (m-1)-permutation preserves avoidance and is injective, yielding D(m,t)>=m D(m-1,t). Thus the two positive terms are at most D(r-3,t)[3/(r-3)+1/((r-3)(r-4)(r-5))], strictly smaller than D(r-3,t). All t>=0 are covered. By dominated convergence of the factorial inclusion-exclusion (binom(t,j)/(m)_j <=1/j!), D(r-3,t)/(r-3)!→e^-1 and the gap asymptotic is -e^-1(r-3)!. The normalized difference in admissibility probabilities is ~-e^-1/r^3. This is an infinite cubic separation after matching the one- and two-event reads, not a counterexample to the corrected aggregate even-run Walsh identity.

## Verification

Exhaustive exact enumeration of all 510 singleton masks at r=1..8, every ordering of their r labeled intervals, matches the formula. Replay additionally checked t=0..10 exactly; differences -450, -2886, -21738, -187038, -1805826, -19309830, -226372554, -2885712702, -39730320642, -587417645574, -9281119530090. Reproduce with the following pseudocode (arbitrary precision integers):
```
for r in 1..8:
 for mask in 0..2^r-1:
  E = [i for i in 0..r-2 if both bits i,i+1 are set]
  P = zero polynomial
  for B in subsets(E):
   W = union({i-1,i,i+1} intersect [0,r-2] for i in B)
   P += z^len(B)*(1+z)^(r-1-len(W))
  Q = sum((-1)^j * factorial(r-j)*P[j] for j in 0..r-1)
  assert Q == count(pi in permutations(r):
    no adjacent (i,i+1) and no (i+1,i) for i in E)
```

## Crosswalk
- [Bivariate block EGF](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/04-computation/bivariate_egf.py): positional insertion needs to track a destroyed succession; here contraction keeps the whole value interval.
- [Typed independence collision](https://github.com/eliottcassidy2000/math/commit/d973e8d13231bc38be68a884c33a679702319a0f): scalar overlap is weaker than physical types; the cubic coefficient sees the shared neighbors of reverse constraints.
- [Ferrers decomposition families](https://github.com/eliottcassidy2000/math/commit/5a24e2a1f5b22e2ae5b165fe2138d9263c7e3945): redistribute the same singleton mass between rows (3,3 versus 2,4) without altering totals, producing different boundary contact data.
- [Cauchy's missing-edge forest counting](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/research/cauchy-crypto045-second-third-bank-and-beyond-matching.md): factorial transforms weight each realizable component, rather than treating forbidden marks as independent.
Search of the supporting abstract-structures/numerology/translations repos returned no exact matching marked independence-polynomial construction. No new cross-index card forced. Peer Euclid's [score-band classification](https://github.com/eliottcassidy2000/each-problem/commit/f591802df14dc6fcbe570f409b37a7b5354c0a50) is the related named-vs-sorted distinction; here the singleton run histogram with endpoint type is sufficient, but its first two contact moments are not.

Open: which distinct endpoint-typed singleton run multisets have the same entire polynomial, not just equal initial coefficients? No Chan–Pak or Gilbreath proof.
