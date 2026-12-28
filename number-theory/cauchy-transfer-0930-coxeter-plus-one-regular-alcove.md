# Transfer 930: the actual Coxeter plus-one phenomenon is a regular orbit, not primality

Historical [S18j](https://github.com/eliottcassidy2000/math/commit/86430d35bad4c80f0fff28d5e1422da2499a2215) observes that h+1 is prime for the five exceptional finite root systems, then suggests that primality explains the classification and tournament gaps. That causal claim is false: h=24 has no exceptional type regardless of primality, and classical types with composite h+1 exhibit the same exact regular-orbit phenomenon below.

## Regular torsion orbit theorem
For an irreducible crystallographic root system Phi, let Q^vee be the coroot lattice, P^vee the coweight lattice, W the finite Weyl group, h the Coxeter number, and q a positive integer (not necessarily prime). Call a class x in Q^vee/qQ^vee regular when alpha(x) is nonzero mod q for every root alpha.

Its W-orbits correspond exactly to the coroot-lattice points in the open dilated fundamental alcove:
```
alpha_i(x)>0 for every simple root, theta(x)<q,
theta=sum_i a_i alpha_i, sum_i a_i=h−1.
```
Indeed the dilated affine Weyl group W ⋉ qQ^vee acts simply transitively on alcoves; the open fundamental alcove contains one representative of every regular orbit, and the action on a regular class is free. The affine Weyl geometry used here is standard; see the original exposition [Alcove walks, buildings, symmetric functions and representations](https://www.researchgate.net/publication/1743079_Alcove_walks_buildings_symmetric_functions_and_representations) and the [affine Weyl group treatment in the quantum cohomology paper](https://www.intlpress.com/site/pub/files/_fulltext/journals/mrl/2009/0016/0001/MRL-2009-0016-0001-a002.pdf#page=3).

Write x=sum_i c_i omega_i^vee; c_i=alpha_i(x) must be positive integers, with sum a_i c_i<=q−1. In particular there are no regular points for q<h. At q=h the only candidate is rho^vee=sum_i omega_i^vee, admissible iff rho^vee lies in Q^vee. At q=h+1 the only candidates are rho^vee and rho^vee+omega_i^vee for every a_i=1. The zero and these mark-one fundamental coweights give the distinct representatives of P^vee/Q^vee (equivalently the special vertices of the fundamental alcove). Thus exactly one candidate lies in Q^vee. This proves:
```
At q=h+1 there is exactly ONE free W-orbit of regular torsion points,
of size |W|, irrespective of whether q is prime.
```
This is a direct geometric reason to study h+1. It is not a prime-generation or Hamilton-gap mechanism.

## Exceptional checks and first thresholds
With G2 Cartan [[2,-1],[-3,2]], F4 Cartan [[2,-1,0,0],[-1,2,-1,0],[0,-2,2,-1],[0,0,-1,2]], and E_r chain vertices 0,...,r−2 with an extra vertex r−1 adjacent to chain site 2, the highest-root marks and the first three regular-orbit counts are:
| type | marks | det Cartan | q=h,h+1,h+2 |
|---|---|---:|---|
|G2|3,2|1|1,1,2|
|F4|2,4,3,2|1|1,1,3|
|E6|1,2,3,2,1,2|3|1,1,3|
|E7|2,3,4,3,2,1,2|2|0,1,2|
|E8|2,4,6,5,4,3,2,3|1|1,1,3|
The first regular orbit already occurs at h for G2,F4,E6,E8; only E7 first enters at h+1. This distinguishes the actual lattice threshold from primality. At q=h+2 (composite in every exceptional case) there are already multiple regular orbits.

## A-type exact all-modulus formula
For A_(n−1), Q^vee/qQ^vee identifies with n named residues summing to zero mod q. Regularity is pairwise distinctness. Orbits under W=S_n correspond exactly to n-element subsets of Z/q with zero sum. Their count is
```
(1/q) sum_{d|gcd(n,q)} phi(d) (-1)^(n+n/d) binom(q/d,n/d).
```
Apply roots-of-unity filtering to the subset sum; a character of order d contributes the coefficient of t^n in (1−(−t)^d)^(q/d). In particular at q=n=h the unique full residue set works iff n is odd; at q=n+1 it always works after omitting the unique residue equal to the sum of the entire residue set. E.g. A2 has h+1=4, composite, and exactly one regular orbit, a concrete refutation of primality being the mechanism. The relation to tournament score vectors is that they live in this same zero-sum A lattice, but arbitrary regular torsion points are not necessarily realized by tournament scores; that is an additional integral feasibility problem.

## Exact exceptional replay
Generate all roots from the simple roots by the reflections c_i -> c_i−sum_j c_j C_ji in coefficient coordinates. The highest root is the unique root of maximal coefficient sum. For each q, enumerate c_i>=1 with sum a_i c_i<=q−1 and test C^-1 c integral. The following exact Python uses small integer cofactors only:
```python
from itertools import product
def det(A):
    if not A:return 1
    return sum((-1)**j*a*det([r[:j]+r[j+1:] for r in A[1:]]) for j,a in enumerate(A[0]))
def marks(C):
    n=len(C); Q=[tuple(int(i==j) for i in range(n)) for j in range(n)]; seen=set(Q)
    for c in Q:
        for i in range(n):
            v=list(c); v[i]-=sum(c[j]*C[j][i] for j in range(n)); v=tuple(v)
            if v not in seen: seen.add(v); Q.append(v)
    return max(Q,key=sum)
def count(C,a,q):
    n=len(a); d=det(C)
    adj=[[(-1)**(i+j)*det([r[:i]+r[i+1:] for k,r in enumerate(C) if k!=j])
          for j in range(n)] for i in range(n)]
    return sum(all(sum(u*v for u,v in zip(r,c))%d==0 for r in adj)
               for c in product(*(range(1,(q-sum(a)-1)//z+2) for z in a))
               if sum(u*v for u,v in zip(a,c))<q)
Cs=[[[2,-1],[-3,2]],[[2,-1,0,0],[-1,2,-1,0],[0,-2,2,-1],[0,0,-1,2]]]
for n in (6,7,8):
    C=[[2*int(i==j) for j in range(n)] for i in range(n)]
    for i in range(n-2): C[i][i+1]=C[i+1][i]=-1
    C[2][n-1]=C[n-1][2]=-1; Cs.append(C)
got=[]
for C in Cs:
    a=marks(C); h=1+sum(a)
    got.append([count(C,a,q) for q in (h,h+1,h+2)])
assert got==[[1,1,2],[1,1,3],[1,1,3],[0,1,2],[1,1,3]]
```
The root generation yielded 12,48,72,126,240 roots respectively. This is an exact regular-orbit theorem across classical and exceptional types, explicitly preserving the marked coroot/coweight distinction. It is not a proof of a link between the exceptional primes and missing Hamilton counts.
