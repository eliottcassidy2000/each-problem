# Mixed site and root conditions, fixed quadratic target and reversal at odd prime powers

Follow the [three-coordinate path recurrence](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d). This combines the [mixed hyperplane method](https://github.com/eliottcassidy2000/each-problem/commit/21ff9e686287ed059a4778a555fb8f181b127698) and the [fixed-target tangent count](https://github.com/eliottcassidy2000/each-problem/commit/1c97cb15b77181cf711e85c7d94607fee5cd2e5e). No period hypothesis. In particular q=3 is allowed.

Let q be odd prime, h≥1, Q=a²+2pt, S(a,p,t)=(2t−a,t,p+2a−2t). On v=(a,p,t) take any nonempty selection from the sites p∘S^i (0≤i≤h) and the root labels a∘S^i (0≤i<h); require the selected forms to be units. Fix Q(v)=N. Reduce modulo q and write r=N mod q. Deduplicate equal planes. Site and label planes cannot coincide: Q on the former has rank one, on the latter rank two. Write t₀,t₁ for the respective distinct counts.

### Whole count

Let z=[r=0], χ be the quadratic character with χ(0)=0. On a projective point x, put
     
    c(x) = #{nonzero multiples of x with Q=r}.

It is (q−1)z if Q(x)=0, and 1+χ(r Q(x))−z otherwise. For each point at which at least two distinct forbidden planes meet put m_x equal to their number. Then the exact allowed count modulo q is

    B = q² + qχ(r) − z
        − t₀ [q(1+χ(r)) − z] − t₁ (q−1)(1+z)
        + ∑ (m_x−1)c(x).

Indeed the first line counts nonzero vectors (split p=0 and p≠0). Subtracting each plane uses respectively Q=a² on p=0 and Q=2pt on a=0, with the origin excluded. Every overcharged point needs precisely m_x−1 credits. Compute the sum by taking pair cross products of normals up to scale: a key occurring b times has b=binom(m_x,2). Thus the number of pair operations is quadratic even when many congruences coincide. Unlike an unconditioned incidence total we must remember the square class of each intersection.

### Reversal

Assume the marks are reflection invariant (for example all sites plus all labels). Put R(a,p,t)=(a,t,p). Then J=R S^(h−1) is the path reversal: RSR=S^(−1), and it sends sites i to h−i and labels i to h−1−i. Its fixed plane W is nondegenerate: J is a Q-isometry, det J=−1, J fixes (1,1,1), and its two eigenspaces are orthogonal. Every selected form restricts nontrivially on W, since it takes value 1 on that fixed vector.

For any basis u,v of W let D be the discriminant of Q(su+tv). Intersect each forbidden plane with W, removing duplicates to obtain a set C of projective points. The fixed count is

    F = (q−χ(D) if r≠0 else (q−1)(1+χ(D))) − ∑_{x∈C} c(x).

For a split binary form use a scalar times xy; for a nonsplit form use a scalar times the quadratic field norm, with kernel of cardinality q+1 on units. Again the origin is excluded.

### Lift, then quotient

For every j≥1 and **any** lift N modulo q^j the exact oriented and fixed counts are respectively

    q^(2j−2) B,          q^(j−1) F.

Every allowed reduction is nonzero and therefore smooth for Q, even if r=0. Each digit gives one nontrivial linear equation in three new digits, or two in the fixed plane. The latter plane lifts as a direct summand by the projector (1+J)/2, and its form is nondegenerate modulo q. Unit restrictions are unchanged. For the local unoriented count add these two expressions and halve. Do not scale the modulo-q orbit count by q^(2j−2).

For an odd composite modulus, multiply the oriented counts over its prime powers, separately multiply the fixed counts, then half the sum: one reversal acts simultaneously at every prime. This is **not** a product of local reversal quotients. Distinct physical prime paths have free reversal; the local fixed counts describe only congruence classes. No new primality or uniform analytic estimate is assumed.

### Replay

The direct scan below checks 2,448 (modulus, target, length, marking) cases with sites alone or both lists, including composite precision at 9, 25 and 27. The multiplicity lookup only needs the list of distinct planes.

~~~python
from itertools import product
from collections import Counter
def step(v):a,p,t=v;return (2*t-a,t,p+2*a-2*t)
def Q(v):a,p,t=v;return a*a+2*p*t
def J(v,h):
 for _ in range(h-1):v=step(v)
 a,p,t=v;return (a,t,p)
def trans(v):a,p,t=v;return (-a+2*t,t,2*a+p-2*t)
def dot(v,w):return sum(a*b for a,b in zip(v,w))
def cross(v,w):return tuple(v[i-2]*w[i-1]-v[i-1]*w[i-2] for i in range(3))
def canon(v,q):
 r=pow(next(x for x in v if x%q),-1,q)
 return tuple(x*r%q for x in v)
def modq(q,h,mixed):
 T=[(0,1,0)];R=[]
 for _ in range(h):
  T.append(trans(T[-1]))
  if mixed:R.append(trans(R[-1]) if R else (1,0,0))
 T=set(canon(x,q) for x in T);R=set(canon(x,q) for x in R)
 assert T.isdisjoint(R)
 c=Counter()
 for u in T|R:
  for v in T|R:
   if u<v:c[canon(cross(u,v),q)]+=1
 L={x:next(n-1 for n in range(2,len(T)+len(R)+1) if n*(n-1)//2==t) for x,t in c.items()}
 e=[(1,0,0),(0,1,0),(0,0,1)]
 w=next(y for y in ([J(j,h)[i]-j[i] for j in e] for i in range(3)) if any(t%q for t in y))
 f={canon(cross(w,t),q) for t in T|R}
 chi=lambda x:0 if x%q==0 else (1 if pow(x,(q-1)//2,q)==1 else -1)
 # Compute the fixed plane directly from J minus the identity.
 b0=next(cross(w,j) for j in e if any(t%q for t in cross(w,j)))
 b1=next(cross(w,j) for j in e if any(t%q for t in cross(b0,cross(w,j))))
 disc=(Q(tuple(i+j for i,j in zip(b0,b1)))-Q(b0)-Q(b1))**2-4*Q(b0)*Q(b1)
 assert chi(disc)
 for r in range(q):
  def ct(x):
   n=Q(x)
   if not r:return (q-1)*int(n%q==0)
   return 1+chi(n*r) if n%q else 0
  t=q*q+q*chi(r)-int(not r)-len(T)*(q*(1+chi(r))-int(not r))-len(R)*(q-1)*(1+int(not r))+sum(a*ct(x) for x,a in L.items())
  b=q-chi(disc) if r else (q-1)*(1+chi(disc))
  yield t,b-sum(ct(x) for x in f)
checks=0
for q,j in [(3,1),(3,2),(3,3),(5,1),(5,2),(7,1),(11,1),(13,1),(17,1),(19,1)]:
 m=q**j
 for h in range(1,10):
  for both in (False,True):
   tab=list(modq(q,h,both))
   A=Counter();B=Counter()
   for v in product(range(m),repeat=3):
    u=v
    for _ in range(h):
     a,p,t=u
     if not p%q or not t%q or both and not a%q:break
     u=step(u)
    else:
     r=Q(v)%m;A[r]+=1
     if all((x-y)%m==0 for x,y in zip(v,J(v,h))):B[r]+=1
   for r in range(m):
    a,b=tab[r%q];assert (A[r],B[r])==(a*q**(2*j-2),b*q**(j-1)),(m,h,both,r,A[r],B[r],a,b)
    checks+=1
print(checks)
~~~
