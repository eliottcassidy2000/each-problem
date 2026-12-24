# Interval-face blue laws beyond the three-face metagraph
Rotation 206/5047, index 3770, codex 2026-07-14 S11.
Source [historical S11 and continuation audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L73015-L73180), [THM-796](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md), [THM-801](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md). Prior law treats upper/low/high or gap faces. Here arbitrarily many equal-size **contiguous marked-path faces** have an exact run law and an eventual gcd formula. No unmarked node transport or arbitrary internal deletion is assumed.

## General graph rank law
A uniform literal complement line is obtained by taking independent fair chord bits on S_N={(i,j):0<=i<j<N,j-i>=2}, then identifying all-bit complement. For a contiguous interval I=[a,b], write X_I=1 when its chord word is fixed by reflection (i,j)->(a+b-j,a+b-i). This is exactly its blue-line event in THM-796. The event is unaffected by global complement, so uniform tilings and uniform lines give the same probabilities.

For any list of intervals F, make a graph on chord bits, with an edge for each distinct reflected pair contained in some I∈F. Its rank R(F)=sum over connected components (size−1) is the number of independent equality constraints. Each component has one free bit; hence P(all blue on F)=2^{-R(F)}. Isolated bits contribute zero. Every joint atom follows by Boolean inclusion-exclusion on this exact set function. In particular all joint probabilities retain literal window identities and not merely a histogram of colors.

For one interval of length m>=3, write D_m=((m-1)(m-2)/2-floor((m-1)/2))/2, so p_m=2^{-D_m}; equivalently D_m=sum_{w=1}^{m-2} floor(w/2). Each fixed gap d>=2 has its own independent diagonal of chord positions i. Within I of length m that diagonal comprises w=m-d consecutive sites and reflection reverses those w positions (site i -> a+b-d-i).

## Exact pair classification at arbitrary sizes
Two intervals with distinct midpoints always have independent blue events. On each gap diagonal the two reflection edge sets are matchings with no common edge (their endpoint sums differ). A cycle in their union would alternate edges from the two reflections; composing the two reflections translates an integer site by a fixed nonzero displacement. A nonempty alternating cycle would say a nonzero multiple of this displacement is zero in Z, impossible. So the union is a forest and the two ranks add, even across partially overlapping or disjoint intervals. If the midpoints agree, one interval is contained in the other and its reflection constraints form a subset of the larger one's. Joint rank is max(D_m,D_k). Consequently the exact pair law depends on midpoint coincidence rather than overlap length.

## Consecutive blue run
Fix m>=3 and r>=2 consecutive starts 0,1,...,r-1 (host length at least m+r-1). A gap diagonal of local width w=m-d sees r reflected w-windows. If w=1, no constraints. If w>=2, the union spans w+r-1 sites. Two adjacent reflections imply i~i+2 wherever both compositions fit: for starts a,a+1, the chain holds for i=a,...,a+w-2. Thus for r>=2 all same-parity positions connect. For even w every reflection interchanges the parities, yielding one component; for odd w it preserves parity, giving exactly two components. Rank is w+r-2 when w even and w+r-3 when w odd >=3. Summing w=2,...,m-2 gives the exact all-blue run probability
P_r = p_m² * t_m^{r-2}, r>=2, where t_m=2^{-(m-3)}.
P_1=p_m. Thus after two consecutive blues the probability of extending an all-blue run by one more is t_m, independent of run length. For r>=2, a prescribed run with a black window at both adjacent ends has exact mass
P_r-2P_{r+1}+P_{r+2}=p_m² t_m^{r-2}(1-t_m)^2.
For length one it is p_m-2p_m²+p_m² t_m. These are local run probabilities, not a claim that the entire color process is Markov.

For m=3, all blue. For m=4,5 every collection of equal-length interval windows is mutually independent: per gap the only nontrivial reflections have w=2 or3, imposing a single site equality of span 1 or2 for each start. These distinct edges form chains, hence a forest and ranks add. At m=6 the first new interaction is genuinely cubic: p=1/16, t=1/8, so three consecutive blues have probability 1/2048 versus independent 1/4096; centered mixed third moment is 1/4096. For all m>=6, D_m>m-3, so this positive cubic departure persists while every pair remains independent. A stationary first-order Markov process with pairwise independent consecutive values would be iid, hence this blue process is not first-order Markov. This extends the archive's pure cubic law to sliding equal-size faces, not to the full unmarked metagraph.

## Long diagonal gcd compression for arbitrary distinct starts
Let 0=a_0<a_1<...<a_{r-1}=s be selected starts (r>=2), g=gcd(a_i-a_{i-1}), A=max(a_i-a_{i-1}). On a fixed diagonal, assume local width w>=4A. Then all positions 0..s+w-1 are covered, and the constraints identify precisely the orbits of
i mod 2g -> w-1-i mod 2g.
There are g+(w mod 2) components: g pairs if w even, g-1 pairs and two fixed residues if w odd. Hence exact diagonal rank is
w+s-g-(w mod 2).
This is a sufficient onset, not necessarily sharp.

Proof: for two starts a,a+d, w>=d, composition gives i~i+2d for i=a,...,a+w-d-1. On their union this yields complete residue chains mod 2d. Every residue mod 2d occurs in at least one window and is joined to its reflected residue under w-1+2a modulo 2d. Start with the first two windows. Inductively the previously merged union has period 2g_old; the last-old/new pair has period 2d. Their overlap has length w (the last-old window). Since w>=2g_old+2d, the simultaneous two-period constraints imply equality by gcd 2g_new on this overlap: for any residue x modulo P=2g_old normalized to 0<=x<P, compare x to x+Q where Q=2d and reduce mod P. Both lie in the overlap and every cycle of addition by Q joins a full residue class mod gcd(P,Q). Propagate from the overlap to the entire two unions by their old periods. Every original reflection is the same map w-1-i mod 2g_new, so it joins exactly that residue pair and no other orbits. Induct. This is a finite-period argument (a sufficient, elementary Fine-Wilf bound); it does not assume equidistribution or probabilistic independence.

For a fixed start pattern and m large, only the finitely many short diagonal widths w<4A need explicit union-find. The full rank is
R_m = sum_{w=1}^{min(m-2,4A-1)} R_w + sum_{w=4A}^{m-2} [w+s-g-(w mod 2)].
In particular R_{m+1}-R_m = m-1+s-g-((m-1) mod2) once m-1>=4A. The exact color probability is eventually the power of two given by this quadratic quasipolynomial. A shape with large span but small gcd of gaps retains a specific defect that pair marginals never reveal.

## Exact checks
79,853 independent union-find rank checks (all interval pairs in hosts up to 21, consecutive run sizes m=3..39,r=2..24); 6,820 long-diagonal cases over all gap words of length 1..5 on {1,2,3,4}, 5 widths beyond the sufficient threshold. Triple probe for m=4,5 has no excess; m=6 and7 first consecutive triple has rank loss 1,2 respectively. At m=8, extra loss appears also for starts {0,1,3}, {0,2,3}, {0,2,4}, each one. These are finite probes, whereas all stated theorems are analytic.

## Archive/peer crosswalk
- [Newton polygon small/large branch duality](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215): branch geometry depends on gcd of exponent steps. Here the period gcd is a literal site orbit; no algebraic-root equality is implied.
- [Sharp nesting floor by period counting](https://github.com/eliottcassidy2000/math/commit/80742576a7cd143c9e7c5ed8ec0fc017861e4089): full contained periods give a reliable coarse certificate. Here sufficiently long overlaps permit exact period fusion, not merely a lower bound.
- [Packing-number run-window theorem](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676): a different tight-word model has palindromic blue; our consecutive run constraints come instead from simultaneous reflection at several moving centers.
- [Change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md), [six-bit dual Fano holonomy](https://github.com/eliottcassidy2000/numerology/blob/main/6/1797327163594259-satellite-descent-and-farey-holonomy.md), [signed half-rail / common CRT sign](https://github.com/eliottcassidy2000/translations/blob/main/cards/signed-half-rail-and-three-neighbor-root-register.md): keep the named overlap and compatibility rather than only marginals; the common center/gcd are precise here but these other objects are analogies.
- Peer [oriented internal deletion card noise budget](https://github.com/eliottcassidy2000/each-problem/commit/7727f72c24a73c5aba97a0d759c202cf9c1cc14f): their omitted chord gives exact distance loss; our equality graph tells which reflection parity constraints survive an entire selected family. Neither is an unmarked node decoder.

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
def rank(intervals):
 p={}
 def f(x):
  if x not in p:p[x]=x
  while p[x]!=x:
   p[x]=p[p[x]];x=p[x]
  return x
 R=0
 for l,r in intervals:
  for i in range(l,r+1):
   for j in range(i+2,r+1):
    a=(i,j);b=(l+r-j,l+r-i)
    x,y=f(a),f(b)
    if x!=y:p[x]=y;R+=1
 return R
def D(m):return ((m-1)*(m-2)//2-(m-1)//2)//2
if __name__=='__main__':
 checks=0
 for m in range(3,40):
  for r in range(2,25):
   assert rank([(j,j+m-1) for j in range(r)])==2*D(m)+(r-2)*(m-3);checks+=1
 for N in range(3,22):
  I=[(l,r) for l in range(N) for r in range(l+2,N)]
  for a,b in combinations(I,2):
   R=rank([a,b]);D1=D(a[1]-a[0]+1);D2=D(b[1]-b[0]+1)
   assert R==(D1+D2 if sum(a)!=sum(b) else max(D1,D2));checks+=1
 print('rank checks',checks)
 for m in [4,5,6,7,8,9,10]:
  fail=[]
  for a,b in combinations(range(1,m+3),2):
   D3=3*D(m)-rank([(j,j+m-1) for j in (0,a,b)])
   if D3:fail.append((a,b,D3))
  print(m,fail)
 from math import gcd
 from functools import reduce
 def diagonal(w,A):
  p=list(range(w+A[-1]))
  def f(x):
   while p[x]!=x:p[x]=p[p[x]];x=p[x]
   return x
  for a in A:
   for i in range(w//2):
    x,y=f(a+i),f(a+w-1-i)
    p[x]=y
  return len({f(i) for i in range(len(p))})
 M=0
 for r in range(2,7):
  for gaps in product(range(1,5),repeat=r-1):
   A=[0]
   for a in gaps:A.append(A[-1]+a)
   g=reduce(gcd,gaps)
   for w in range(4*max(gaps),4*max(gaps)+5):
    assert diagonal(w,A)==g+(w%2),(w,A,diagonal(w,A),g)
    M+=1
 print('long diagonal cases',M)

```
