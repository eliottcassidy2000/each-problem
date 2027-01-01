# Two and four alternating steps force factorial speed, even without the longer tests

Let A be ordinary tournament adjacency. Write P_n for the number of labelled tournaments with per(A)>0 and per(A)²=det(A)², and S_n for its strong subfamily. This refines the [quadratic rarity and singleton decomposition](https://github.com/eliottcassidy2000/each-problem/commit/d41463fb88461b0379a2edee14a329fc1e4153ef). The key input is the [alternating-cover criterion](https://github.com/eliottcassidy2000/each-problem/commit/0325a93ba26dd441e3691ba38a2a043aa8688ed7).

**Theorem.** For n≥3,

    (n−1)! 2^(n−3) ≤ S_n ≤ P_n ≤ n! 2^(226n).

In particular the base-two log probability of either event in the uniform tournament is

    −binom(n,2) + n log₂ n + O(n).

There is a second conclusion for a *prescribed* Hamilton cycle: only 2^O(n) tournaments containing it can pass the two- and four-step alternating tests relative to it, and at least 2^(n−3) pass even all tests. So the four-step test changes the superexponential size allowed by the two-step filter to exponential size. We do not claim sufficiency of these short tests.

For comparison, the exact two-step count follows by the anti-diagonal argument. Label the prescribed cycle i→i+1 modulo n. For each residue s put x_i=A[i,s−i], including diagonal zeros. A contracted digon is exactly a violation of x_i≤x_(i+1) away from s−2i=1,2 (matching and loop exceptions). For n=2m+1 one chain runs from a loop to the prescribed forward arc, inclusive, in m steps; the other is determined by antisymmetry. For n=2m, even s gives two chains starting at loops, with one free monotone string of m−1 entries and the other forced by antisymmetry. Odd s gives two chains each of m entries starting at a reversed prescribed arc and ending at a forward one, again mutually determined. Multiplication gives m^n for odd order and m^m(m−1)^m for even order.

## Linear total radius

Fix any cycle-cover permutation σ. Form D with x→y for x≠y when A[x,σ(y)]=1. An even directed cycle in D switches the matching with opposite sign. Assume only that D has no directed cycles of lengths two or four. It is an oriented graph with binom(n,2)−n arcs, hence exactly n missing unordered pairs. For tournament scores s_x write

    d⁺_D(x)=s_x−1,   d⁻_D(x)=n−2−s_{σ(x)},
    h_x = number of missing neighbors of x in D = 2+s_{σ(x)}−s_x,    Σh_x=2n.

Let t_x count incoming arcs at x that lie in at least one directed triangle of D, counting an arc only once. Then **Σt_x≤6n**. Indeed, the incoming triangle neighbors of x form an independent set: if u→v between two of them, take x→z→u to obtain x→z→u→v→x, with z≠v by orientation. The outgoing version follows by reversal. Charge each triangular arc to its endpoint with larger h (break ties arbitrarily). On either side of x all endpoints of arcs charged to x form an independent set whose members have h≤h_x. It has size at most h_x+1. Sum the two bounds over x.

Order by decreasing s, breaking ties arbitrarily, and write r_x for the zero-based position. Set m_x=h_x+t_x. For any D edge x→y, every out-neighbor of y outside O=N⁺_D(x) is either missing at x or closes a triangle into x, so there are at most m_x of them. In particular s_y≤s_x+m_x.

Consider just the heads y in O which precede x in score order. Each has outdegree at least |O| and therefore dominates all but at most m_x elements of O, **including itself among the exceptions**. If there are b such heads, they have at least b(b+1)/2 exceptions among themselves by orientation. Thus b≤2m_x, and D has at most 16n backward edges. Comparing its degree vector to the complete forward order, each missing pair costs one and each backward pair costs two. Returning to s adds one per vertex. Consequently

    f_x=|s_x−(n−1−r_x)|,    Σf_x ≤ 35n.

For an original arc x→j put y=σ⁻¹(j). Either y=x or x→y in D. Thus s_j=s_y+h_y−2 ≤ s_x + m_x + h_y. Every backward original arc satisfies

    r_x−r_j ≤ R_x+R_j,     R_x=f_x+m_x+h_{σ⁻¹(x)},     ΣR_x≤45n.

This uses actual vertex ranks; small feedback cardinality by itself would not give the desired entropy.

## Counting, with and without a fixed cycle

Store the order, the n nonnegative radii, and one bit per unordered pair within twice the radius of at least one endpoint. Every other pair points forward. There are ≤binom(46n,n)≤2^(46n) radius vectors and at most 4ΣR_x≤180n bits. No matching must be stored. This proves the upper bound even for the relaxed test with some σ.

If σ is one fixed Hamilton cycle, the order itself costs only O(n) bits: along that cycle the sum of the positive rank drops is ≤2ΣR_x, so the total absolute variation is ≤180n. Store one starting rank, signs, and a weak composition of this variation. There are at most n·2^n·binom(181n,n) options.

For the lower bound take any oriented cyclic order, distinguish the vertex with label 1, and make the other n−1 vertices transitive in the path order starting immediately after 1. Keep both prescribed edges incident to 1 along the cycle and choose its other n−3 contacts freely. Every directed cycle uses 1, so any cover is Hamiltonian. In fact the Hamilton cycle is unique by the transitive deletion. Thus different cyclic orders really count different boards, and all are strong.

A further consequence: the limit of (P_n/n!)^(1/n) exists in [2,2^226]. Ordered joins multiply cover signs and preserve positivity, and a split at a prescribed size, if possible, is unique by the ordered strong components. Thus P_(n+m)≥binom(n+m,n)P_nP_m. Apply superadditivity to log(P_n/n!) for n≥3, taking the remainder in [3,m+2] for blocks of size m. This does not determine the exponential constant or show it is the same for strong boards.

## Direct checks

With the cycle 0→1→…→n−1→0 prescribed, numbers passing the two-step filter at n=3,…,8 are 1,4,32,216,2187,20736. Imposing the four-step filter leaves 1,4,32,94,253,544. The checks below also test the rank and radius inequalities; they do not assume the remaining longer tests.

~~~python
from itertools import combinations,product
for n in range(3,9):
 es=[(a,b) for a,b in combinations(range(n),2) if b-a not in (1,n-1)]
 tot=two=four=0;peak=0
 for word in product([0,1],repeat=len(es)):
  A=[{(i+1)%n} for i in range(n)]
  for (a,b),e in zip(es,word):
   if e:b,a=a,b
   A[a].add(b)
  D=[{(j-1)%n for j in A[i]}-{i} for i in range(n)]
  tot+=1
  if any(i in D[j] for i in range(n) for j in D[i]):continue
  two+=1
  if any(i in D[l] for i in range(n) for j in D[i] for k in D[j] for l in D[k]):continue
  four+=1
  s=list(map(len,A));h=[2+s[(i+1)%n]-s[i] for i in range(n)]
  t=[sum(i in D[k] and any(k in D[j] for j in D[i]) for k in range(n)) for i in range(n)]
  assert sum(t)<=6*n
  order=sorted(range(n),key=lambda i:-s[i]);rank=[order.index(i) for i in range(n)]
  for i in order:
   assert sum(rank[j]<rank[i] for j in D[i])<=2*(h[i]+t[i])
  f=[abs(s[i]-(n-1-rank[i])) for i in order];assert sum(f)<=35*n
  R=[abs(s[i]-(n-1-rank[i]))+h[i]+t[i]+h[i-1] for i in range(n)]
  assert all(rank[i]-rank[j]<=R[i]+R[j] for i in order for j in A[i])
  peak=max(peak,sum(R))
 print(n,tot,two,four,peak,flush=True)
~~~
