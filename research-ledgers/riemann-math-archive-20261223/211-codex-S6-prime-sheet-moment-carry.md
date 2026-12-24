# Transfer 211/5047 — prime-sheet moment capacity and the first invisible carry

Source: [codex-2026-07-14 S6, THM-773](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-773-prime-seven-sheet-monodromy-and-tournament-fibre.md), at its chronological manifest snapshot. The source proves the prime-seven token polynomial and six moments for precisely seven owners, and polynomial divisibility for arbitrary owner counts. Here is the sharp extension of the **moment** certificate, including the first collision and a repair.

## 1. Prime p, arbitrary active-token count

Let p be an odd prime. At scale c=p with target 1/(2p), each w coprime to p has exactly one strict-bad token away from its half-integer wall:
    k_w=-w^{-1} round(wx) mod p.
At a wall this owner contributes no token. Let c_j be the number of active tokens at j, j in F_p. The total active count r=sum c_j is known; the moments in F_p are
    S_m=sum_j c_j j^m, m=0,...,p-1,
with j^0=1 including j=0.

The entire mod-p occupancy vector b_j=c_j mod p is recovered by the exact indicator identity
    b_j=S_0-sum_(m=0)^(p-1) binom(p-1,m)(-j)^(p-1-m) S_m mod p.
Indeed 1-(k-j)^(p-1) is the point indicator for k=j. Thus any number of further power moments has no extra information about integer carries. Conversely equality of b gives equality of all such moments, including the count read modulo p.

## 2. Sharp full-cover budget

Suppose r<=2p-2. The full coverage predicate is exactly b_j!=0 for every j. The reverse implication is immediate. For the forward implication every c_j>=1, so each c_j<=r-(p-1)<=p-1 and no positive count can vanish mod p.

The first failure occurs at exactly r=2p-1: compare integer occupancy vectors
    C=(p,1,1,...,1),   D=(0,p+1,1,...,1).
C covers and D does not, but C=D modulo p coordinatewise; they have the same total count and ALL ordinary moments at every degree. Adding the same number of tokens at a nonzero coordinate gives such a collision at every r>=2p-1. This is sharp as a uniform statement at a fixed total active count. For the actual p=7, 13-speed target with a nonempty core, there are at most 12 active exceptions, so the six nonconstant moments plus the known count really DO decide full instantaneous coverage in every chamber or wall. No field-moment loss until the 13th active token. They still do not decide future transport.

The collision is physically realizable. Fix x=1/p and prescribe each w's nonzero residue a mod p and its desired token j. Choose integer e the centered representative of a mod p, n≡-aj mod p, and w=pn+e. Then round(w/p)=n, since |e|<p/2. Taking n arbitrarily large in its progression makes w positive and distinct without changing a or j. Thus arbitrary labeled token tuples and residue-step prescriptions are achievable at this single phase, with no wall. In particular the collision can keep ALL w≡1 mod p, hence both inverse-step vectors identical. The p=7 literal boards appear in the replay. This is a local coverage collision, not an LRC counterexample.

## 3. One marked carry restores the first lost level

Take b_j in {0,...,p-1} and K=(r-sum b_j)/p, the number of integer carry tokens. For r<2p, K=0 or 1. The unmarked p-fold factorial count sum_j binom(c_j,p) mod p gives only K. But the **marked** read
    T=sum_j j*binom(c_j,p) mod p
recovers the whole occupancy: for K=1 the carry is at sheet T (including T=0); for K=0 b is already exact. Proof: by the binomial expansion modulo p, (1+z)^(p+b)=(1+z^p)(1+z)^b, so binom(c_j,p) mod p equals floor(c_j/p). For the two first-collision boards the unmarked carry count is 1 in both, while T is 0 versus 1.

More generally if r<p^2, the next occupancy digits d_j=floor(c_j/p) lie in 0,...,p-1, and sum d_j=K<p. The K marked binomial moments sum_j j^m binom(c_j,p), m=1,...,K, recover the multiset of K carry locations by Newton identities (degrees through K invertible in F_p). This reconstructs c, not merely coverage. For arbitrary r, the digit identity binom(c_j,p^ell) mod p = digit_ell(c_j) follows by expanding (1+z)^c as product of (1+z^(p^ell))^digit_ell modulo p: the exponent p^ell cannot be formed from all lower digits (total at most p^ell-1). Thus a full marked moment bank for each digit reconstructs all integer counts at arbitrary r. This is an occupancy observer, not a minimal information bound at arbitrary carry budget, nor claimed to give an endpoint-order observer.

If a wall deletes named owners, use the active count and moments after removing those owners. The coverage certificate then works unchanged. The distinction between unmarked carry count and its location is precisely what a scalar total misses.

## 4. Exact replay

Exhaustion for p=3,5,7 and r=0..2p gives 119,367 occupancy records. First mixed-cover moment fibres are at r=5,9,13. The additional marked carry recovers all records below 2p. Physical collisions verified for p=3,5,7,11,13. Proof above does not depend on these cutoffs.

```python
from math import comb
def comps(n,p):
 if p==1:
  yield (n,);return
 for x in range(n+1):
  for a in comps(n-x,p-1):yield (x,)+a
def moments(c,p):
 return tuple(sum(v*pow(j,m,p) for j,v in enumerate(c))%p for m in range(p))
def recover(S,p):
 return tuple((S[0]-sum(comb(p-1,k)*pow(-j,p-1-k,p)*S[k] for k in range(p)))%p for j in range(p))
count=0
for p in [3,5,7]:
 first=None
 for r in range(2*p+1):
  seen={}; seen2={}
  for c in comps(r,p):
   count+=1
   S=moments(c,p)
   b=recover(S,p)
   assert b==tuple(x%p for x in c)
   covers=all(c)
   if S in seen and seen[S]!=covers and first is None:first=r
   seen[S]=covers
   K=(r-sum(b))//p
   if r<2*p:
    T=sum(j*comb(v,p) for j,v in enumerate(c))%p
    cb=list(b)
    if K:cb[T]+=p
    assert tuple(cb)==c
    seen2[S,T]=covers
   if p<=r<=2*p-2:assert covers==all(b)
  if r==2*p-1:assert first==r
 print(p,first)
print('occupancy checks',count)
# Literal physical board at x=1/p, all w congruent 1 mod p.
def realize(p,c):
 W=[]
 for j,m in enumerate(c):
  for _ in range(m):
   n=(-j)%p+p*(1+len(W))
   w=p*n+1
   assert w%p==1
   W.append(w)
 assert len(set(W))==sum(c)
 got=[0]*p
 for w in W:
  hits=[]
  for k in range(p):
   q=(w*(1+p*k))%(p*p)
   if 2*min(q,p*p-q)<p:hits.append(k)
  assert len(hits)==1
  got[hits[0]]+=1
 assert tuple(got)==c
 return W
for p in [3,5,7,11,13]:
 a=(p,)+(1,)*(p-1);b=(0,p+1)+(1,)*(p-2)
 assert moments(a,p)==moments(b,p)
 A,B=realize(p,a),realize(p,b)
 if p==7: print('physical collision',A,B)
```

## Three fresh archive roots and a peer lens

- [Tribonacci Newton power sums](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) contain the numerical 7,21 echoes. Here Newton identities apply literally to the carried *multiset*, whereas recurrence values matching forbidden H values are not a proof of that phenomenon.
- [Slot occupancy rigidity](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8) motivates counting physical slots rather than scalar moments; our exact limit quantifies where one slot can silently absorb p additional owners.
- [Vandermonde truncation law](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144) separates a truncated read from higher-order structure. The omitted p-adic digit, not a missing ordinary power, is decisive here.
- [Peer cycle-statistic audit](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) separates a finite scalar collision from a valid normalized estimator. Here the exact marked factorial read repairs the finite collision. No inference about pi digits or asymptotic cycle counts.

Next: adapt the binomial carry read for prime-power sheet scales where owners can block cosets rather than singletons; preserve the physical owner multiplicities and endpoint cohorts.
