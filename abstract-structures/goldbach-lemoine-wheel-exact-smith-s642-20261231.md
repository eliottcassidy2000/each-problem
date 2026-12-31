# S642: exact Smith form of the Goldbach/Lemoine same-pair wheel

Source https://github.com/eliottcassidy2000/math/commit/ed85d44bdd51d5a6c1e2b232dc011740ad117c55 (actual SESSION-LOG and pair-projection argument). The archived mapping E=p+r,O=p+2r is invertible in prime-pair space. Here the literal finite CRT version gets a sharp link to the LRC doubling-orbit ledger: its Smith form depends on the parity of ord_l(2), not just the count of surviving local pairs.

For an odd prime l write M_l(E,O)=1 if both O−E and 2E−O are nonzero modulo l, zero otherwise; row and column labels E,O lie in F_l. This is the local unit-survivor bipartite adjacency, not actual prime incidence. Let d=ord_l(2), c=(l−1)/d. The exact Smith invariant factors are
- d even: 1 repeated l−1−c times, one (l−1)/2, and c zeros;
- d odd: 1 repeated l+1−c times, 2 repeated c−2 times, and one 2(l−1), no zeros.
When a displayed factor equals 1 it merely augments the unit count. Since l−1 is even, odd d implies c even≥2, so the multiplicities are valid.

## Proof

Write the input variables v_O. Put s=Σ_{O≠0}v_O. The output row E=0 is exactly s; for E≠0 it is v0+s−v_E−v_{2E}. Subtract row0 from each of the other rows (unimodular), leaving equations
  s; and v0−v_E−v_{2E} for E≠0.
Doubling permutes the nonzero labels in c disjoint length-d cycles. In each cycle retain w=v_E at one vertex, eliminate d−1 other variables using successive unit pivots. The recurrence v_next=v0−v_now alternates. If d is even the closure is identically zero and the sum of that cycle is (d/2)v0. If d is odd the closure is v0−2w and the sum is ((d−1)/2)v0+w.

There are l−1−c unit pivots so far. In the even case the remaining single nonzero row is s=((l−1)/2)v0, with c completely free w variables and c zero closure rows. This is the asserted Smith form, including its literal alternating cycle kernel.

In the odd case the residual rows are v0−2w_i (i=1..c) and ((l−1−c)/2)v0+Σw_i. Pivot on v0, eliminate it using w1. Introduce z_i=w_i−w1 for i≥2 by a unimodular column change. The remaining equations are −2z_i and (l−1)w1+Σ_{i≥2}z_i. Pivot on z2 in the latter equation, then clear the remaining z_i terms using their ±2 rows. This gives the diagonal 2(l−1) and c−2 entries2, with two further unit pivots. All diagonal factors divide their successors.

Thus rational rank drops by c exactly in the even-order case, but odd-order cases can have substantial integral 2-primary loss despite full rational rank. At l=3 rank2 (Smith 1,1,0); at l=7, Smith 1^6,12; at l=11, Smith 1^9,5,0; at l=31, d=5,c=6, Smith 1^26,2^4,60. This is a literal common structure between the Goldbach/Lemoine two-coordinate wheel and the doubling action of the LRC shell ledger, not a claimed equivalence of conjectures.

For a squarefree odd guard modulus W, the complete two-coordinate incidence is the tensor product of these M_l by CRT; integral unimodular row and column transforms tensor. Therefore rank is the product of local ranks; over any field use the same local factors, reducing their integer diagonal entries. Over Z the integer diagonal tensor values can be converted to canonical Smith invariant factors by sorting their valuations prime by prime (with the kernel zeros appended). This preserves the named two-coordinate chart and explicitly diagnoses the characteristic where it loses information.

## Independent exact replay
```python
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
for p in list(s.primerange(3,57)):
 d=s.n_order(2,p);c=(p-1)//d
 M=s.Matrix(p,p,lambda i,j:int(j!=i and j!=(2*i)%p))
 D=smith_normal_form(M,domain=s.ZZ)
 actual=[abs(int(D[i,i])) for i in range(p)]
 pred=([1]*(p-1-c)+[(p-1)//2]+[0]*c) if d%2==0 else ([1]*(p+1-c)+[2]*(c-2)+[2*(p-1)])
 assert actual==pred
```
Executed on all fifteen odd primes 3..53; every complete Smith list agrees.

Prior archive lessons: https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa (skew residue chart), https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (rank versus gluing), https://github.com/eliottcassidy2000/each-problem/commit/cff108c81c425b6e42bfce636118eb42f6b9dbd1 (Goldbach product aliases). No inference about unrestricted Goldbach, Lemoine, Euler or LRC follows; prime incidence is not determined by unit incidence.
