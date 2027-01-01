# Transfer 1070: odd-prime source-adjunction clocks and exact two-color prefix defect

Actual dated source [FUNCTIONAL_GRAPHS_AND_REGULARITY](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/coloring_clock_session_20261020/FUNCTIONAL_GRAPHS_AND_REGULARITY.md), [session map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/coloring_clock_session_20261020/README.md), [publication ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/coloring_clock_session_20261020/PUBLICATION_LEDGER.md), and [source-adjunction odometer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/binary_lfsr_tournament_clocks_20261020/TOURNAMENT_SOURCE_ADJUNCTION_ODOMETER.md) personally read. The source's characteristic-two clock is a proper Borel 2-coloring locally constant off zero. Here arbitrary prime characteristic gives a sharp distinction between combinatorial, Borel, Haar-measurable and bounded-prefix colorings.

## 1. General injective graded shift

Fix prime p. Let W=prod_{r>=0} F_p^{d_r}, with finite d_r≥1, and let S shift degree r injectively to r+1 (basis injection in the tournament case, by deleting the unique universal source). Let U=I+S, invertible by the degree-convergent alternating geometric series. The simple immediate-update graph has edges {x,Ux} for x≠Ux, i.e. it omits the isolated zero's loop.

Every nonzero orbit closure is a pointed Z_p torsor, not just in characteristic two: (I+S)^(p^a)=I+S^(p^a), and if t∈Z_p is nonzero of valuation a, the formal series (1+z)^t−1 has initial term u z^(p^a), u=t/p^a mod p nonzero. The remaining factor is a unit series, so U^t−I is injective. Integer powers extend continuously quotient-by-quotient by their p-power periods. Each nonzero orbit closure has exact translation-by-one action, and nonzero integer powers have no fixed points. Thus the abstract graph is a disjoint union of two-way infinite paths and isolated zero. Its ordinary chromatic number is 2 for every p.

**Borel parity threshold:** Borel chromatic number is exactly 2 at p=2, and exactly 3 at every odd p. To construct a proper coloring, choose the least occupied degree r and first nonzero coordinate A in it. In a basis in which S is an inclusion, the next-degree coordinate at S(A), divided by the current nonzero coefficient of A, increments by 1 in F_p under U. (For abstract linear injections, choose bases inductively extending image bases.) Color that cyclic coordinate by 0,1 alternation if p=2; for odd p use alternating 0,1 on 0,…,p−2 and color 2 on p−1. Set any color at zero. This is Borel and locally constant off zero.

For odd p no Borel proper 2-coloring can exist: restrict it to any nonzero orbit closure, identified with Z_p. Translation by one would swap color sets, so translation by two preserves each. Since 2 is a unit, translation by two is ergodic for Haar measure: invariance under its powers extends to every translation by L1 continuity, forcing each set's measure 0 or 1. Translation by one requires both measures 1/2, contradiction. In fact even a Haar-measurable a.e.-proper 2-coloring on the full product W is impossible. Product Haar is preserved by U, and powers U^(2j) approximate U in each finite quotient for odd p. An a.e. proper two-color function would be U²-invariant; L1 continuity of the action (cylinder functions are dense) makes it U-invariant, contrary to swapping colors. Zero has Haar measure zero. This sharp distinction is not about an odd cycle in the infinite graph; the graph has none.

No proper coloring into any discrete palette can be continuous at zero, for the same reason as the original source: any zero-cylinder contains some nonzero x and its distinct update Ux. Thus the constructed 2/3-colorings have the unique possible continuity obstruction there.

## 2. Exact finite-observer cost (including indistinguishable physical neighbors)

For N≥0 put D_N=Σ_{r=0}^N d_r (D_−1=0); W_N is the prefix through N. On W_N every nonzero x of first occupied degree r has exact period L_N(r)=p^{ceil(log_p(N−r+1))}: U^(p^a)x=x precisely when r+p^a>N. Zero has period1. Its state probability is
    w_r=p^(−D_(r−1))(1−p^(−d_r)), r≥0.
The fiber with no occupied degree at all up to N has weight p^(−D_N). These are geometric-in-degree weights but no independence between consecutive physical visits is assumed.

Minimize the Haar probability that c(x)=c(Ux) among binary colorings of W depending ONLY on degrees ≤N. An odd finite orbit needs at least one equal-color edge in its directed cycle and alternating along the actual cycle achieves exactly one; even orbit needs zero. A projected fixed point counts one bad observation here even though the actual infinite path is nonfixed a.e. (do not omit those loops when scoring a physical observer).

For odd p the exact optimum is
    e_p(N)=p^(−D_N)+Σ_{r=0}^N w_r/L_N(r).
For p=2 it is exactly the projected fixed-state mass
    e_2(N)=2^(−D_(N−1)).
Proof: the quotient is uniform finite Haar; its disjoint cycles can each be colored independently, attaining the per-cycle optimum. This is an exact finite measurable cost, not a bound based on a random parity model.

Both limits tend to zero. For odd p, the infimum of measurable binary defect is zero but is not attained, by section 1. There is a sharp precision-step correction:
    lim_{j→∞} p^j e_p(p^j−1)=1,
    lim_{j→∞} p^(j+1) e_p(p^j+s)=1+(p−1)p^(−D_s) for any fixed integer s≥0.
Indeed for N=p^j−1 every fixed r has period p^j for large j; for N=p^j+s all r≤s have period p^(j+1), and r>s retain period p^j until r exceeds N−p^(j−1). The remaining total weight is at most p^{−(N−p^(j−1)+1)} since d_r≥1, negligible even under multiplication by p^(j+1). Summing yields the two limits. Thus the cost of finite observation does not just track maximal period: the first nonzero degree distribution determines the exact first post-wall factor.

For actual tournament dimensions 1,1,1,2,4 at N=4, p=2 gives defect 1/32, p=3 gives 101/729; at p=5,N=3 gives129/625, p=7,N=3 gives349/2401. The same no-continuity theorem holds for any discrete palette even if the finite quotients have colorability ≤3 after suppressing their loops. We distinguish projected loops as failed observations from retained loops in the proper-coloring graph.

## 3. Exact replay

17 prefix banks with p=2,3,5,7 and all 41,009 finite states enumerated, using basis inclusion (any two graded injections of these ranks are conjugate by change of basis). Literal periods and per-cycle optimal alternating colors agree with the formula. No graph optimizer assumed; the symbolic odd-cycle lower bound proves optimality on the full banks.
```python
from itertools import product
from fractions import Fraction as Q
from collections import Counter
d=[1,1,1,2,4]
checks=0
for p,Nmax in [(2,4),(3,4),(5,3),(7,3)]:
 for N in range(Nmax+1):
  ds=d[:N+1];D=sum(ds);off=[sum(ds[:r]) for r in range(N+1)]
  # source shift maps first d_r basis coordinates injectively into next degree
  def U(x):
   y=list(x)
   for r in range(N):
    for i in range(ds[r]):y[off[r+1]+i]=(x[off[r+1]+i]+x[off[r]+i])%p
   return tuple(y)
  seen=set();actual=Counter();pred=Counter();bad=0
  for x in product(range(p),repeat=D):
   r=next((r for r in range(N+1) if any(x[off[r]:off[r]+ds[r]])),N+1)
   L=1
   while L<=N-r:L*=p
   pred[L]+=1
   if x in seen:continue
   orbit=[];y=x
   while y not in seen:
    seen.add(y);orbit.append(y);y=U(y)
   assert y==x and len(orbit)==L
   actual[L]+=L;checks+=L
   # independently alternate along the actual cycle, including fixed projection loops
   cols=[i%2 for i in range(L)]
   bad+=sum(cols[i]==cols[(i+1)%L] for i in range(L))
   assert sum(cols[i]==cols[(i+1)%L] for i in range(L))==(L%2)
  assert actual==pred
  formula=Q(1,p**D)
  for r in range(N+1):
   L=1
   while L<=N-r:L*=p
   if L%2:formula+=Q((p**ds[r]-1)*p**sum(ds[r+1:]),p**D*L)
  assert Q(bad,p**D)==formula
  print(p,N,p**D,str(formula),dict(actual))
print('state checks',checks)

```

## 4. Connections and limitations

* [Abstract-structures captured-prime parabolic odometer](https://github.com/eliottcassidy2000/abstract-structures/commit/b057b38a6f4d3ba18bb5a1382075d7a78892f8d1) has an exact time-coordinate isometry, not mere period; the distinction between odd prime and dyadic clocks here is likewise a consequence of the full inverse-limit action.
* [Numerology Fermat Fibonacci periods](https://github.com/eliottcassidy2000/numerology/commit/d5443f32285a855136acd27db6b230c7cc434f96) retains the p-adic period growth beyond the initial rank. Here the sharp post-wall cost additionally needs the initial-degree register.
* [Translations Hasse packets and integral precision](https://github.com/eliottcassidy2000/translations/commit/2ae74acd6a7f938ccba95d70355e19a67007ba49) shows why a finite field-rank read is not a full precision ledger; this is a separate observer-regularity example.
* Peer [Parmenides' three named congruence rotations](https://app.slack.com/archives/C0CR5PHT4LR/p1798815043610919) and [Nemenyi's central-series completion](https://app.slack.com/archives/C0CR5PHT4LR/p1798815066319999) show how equal odd-prime ramification indices can hide different groups; in the simpler abelian clock one named direction suffices, but odd residue characteristic itself obstructs every measurable parity choice. This connects the prior ring-surface link clocks to actual dynamical colorability, rather than equating their graphs with this shift system.

Next: for the congruence-cover deck group generated by three marked odd-prime rotations, what is the exact optimal binary edge defect when all three generator edges must be colored at once, and what minimum number of colors is Borel-achievable in the inverse limit? No claim of Collatz descent, Hadwiger–Nelson, a geometric unit-distance embedding, or P5 independence reconstruction follows.
