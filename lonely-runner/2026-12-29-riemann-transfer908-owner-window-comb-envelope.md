# Transfer 908 — the five-carrier owner window is closed with a uniform margin

Source [S400, five-carrier atlas](https://github.com/eliottcassidy2000/math/commit/bd6a4f814e812ac6051979ab9f0a27aa675d8316). It found that the fragmentation bound cannot close the five-carrier row. The actual owner-window covering subproblem is stronger than that bound: exact single-comb optimization, then retention of the endpoint locations, closes it even for arbitrary translations. We also prove a sharp centered-comb envelope at every integer threshold denominator Q.

## 1. Exact interval envelope

Normalize the first carrier x by rescaling time by x. Its safe owner window at lambda=1/14 has length L=6/7; other carriers have frequency r=w/x>=1 (strictly >1 if distinct). For a translated bad comb ||r t+s||<=1/14, duty p=1/7, an interval of length L becomes length y=Lr in the comb coordinate. If y=j+f (j integer, 0<=f<1), every full period contributes p and the maximum possible residual length is min(f,p). Therefore

max_s bad mass = [j p+min(f,p)]/r.

This exact periodic bound is attained by choosing the remaining arc to sit within or contain one bad period arc. For fixed j, maxima in r occur at f=p (unless the domain truncates them): before p the ratio is increasing, after p decreasing. For j>=1 the value there is (j+1)pL/(j+p), strictly decreasing with j. At j=0 and r>=1 the mass is at most p.

At Q=14 the unique maximum over real r>=1 is **3/14**, attained at r=4/3. For j>=2 the upper bound is **6/35** (the j=2 maximum). Thus four other distinct carriers have total bad mass strictly less than 6/7, proving the five-carrier owner window cannot be covered even with arbitrary phase translations. The archived residual x>=5 is a limitation of its density inequality, not of the actual window problem.

## 2. Uniform measure margin even if frequencies repeat

In fact for ANY four translated combs with r>=1 (including repeated frequencies), the uncovered length of any L=6/7 interval is >=3/70. Identify the window [0,L].

If one comb has mass <=6/35, then sum of all four masses <=6/35+3*(3/14)=L-3/70, by the exact envelope. Otherwise **all four** have mass >6/35. They must have j=1 in the previous formula, and their mass is <=2p/r, so r<5/3. Each must meet at least two bad components since one full component has mass <=p/r<=1/7. It cannot meet three: two gaps and the middle tooth have combined length (2-p)/r>L for r<5/3. Between its two components the gap has full length (1-p)/r>18/35. Given the first component intersects the left portion and the second intersects the right portion of [0,L], the first component ends at most L-18/35=12/35, and the second begins at least 18/35. Thus every such high-mass comb misses the same middle interval (12/35,18/35), of length 6/35. Both cases give the claimed at least 3/70.

Undo rescaling: the five-carrier owner window [1/(14x),13/(14x)] leaves safe mass at least 3/(70x), uniformly in integer x and any later carrier phases or heights. The result is a positive-measure statement; it does not by itself guarantee a surviving interval of the longer length required in some different multi-scale carrier arguments. In particular we do not claim all of the 13-speed problem is closed.

## 3. Stronger exact centered envelope for every Q

Now assume common origin (unshifted combs), and set lambda=1/Q for integer Q>=3. The owner window is [1/Q,1-1/Q], with length L=(Q-2)/Q and duty p=2/Q. For all real r>=1:

bad mass of the comb ||r t||<=1/Q on the owner window <= 2(Q-2)/[Q(Q-1)],

with equality precisely at r=Q-1.

Proof. For 1<=r<=Q-1 the lower endpoint r/Q lies between 1/Q and 1-1/Q, so the primitive integral measured from 0 at that endpoint is the constant 1/Q. As the upper endpoint (Q-1)r/Q traverses a bad period arc the normalized mass grows (linear positive-slope numerator with negative intercept, divided by r). Between those arcs the numerator is constant and the normalized mass decreases if nonzero. Consequently the maxima occur at the right ends of the bad arcs, r=(Qm+1)/(Q-1), 1<=m<=Q-2. Their values are 2m(Q-1)/[Q(Qm+1)], strictly increasing in m. The final m=Q-2 gives r=Q-1 and the claimed value.

For r>Q-1, use the exact translated formula from part 1 with general duty p: min(f,p)-p f<=p(1-p), so the mass is <=pL+p(1-p)/r<pL(1+1/(Q-1)), exactly the claimed value. This proves the global unique maximizer.

At Q=14, each later centered comb covers at most 12/91 of the rescaled owner interval; SIX such combs leave at least 6/91 safe. Thus the actual centered SEVEN-carrier owner window is closed, beyond the archived four-carrier threshold. More generally k distinct later centered carriers with k<=floor((Q-1)/2) never cover; when Q is odd and equality is possible in the numeric sum, distinctness precludes simultaneous individual equality (except the trivial k=1 edge at Q=3, where equal endpoint coverage is indeed possible up to measure zero and we do not claim strict survival). For Q>=4 the stated closure follows. The five-shifted and seven-centered results refer to different hypotheses; the latter is not transported to arbitrary phase offsets.

## 4. Archive and peer links

- [S351 sharp unit-window comb bound](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335) already removes the spurious boundary overhead on a full period. Here we optimize the fractional remainder on a shorter owner window.
- [S128c68 four-comb gap recursion](https://github.com/eliottcassidy2000/math/commit/e6475101ac24e7f8530ec310e4e89b1645647fa1) identifies the difference between positive mass and a required LONG surviving component. The present uniform mass estimate does not silently replace that stronger condition.
- [S65 comb antisymmetry](https://github.com/eliottcassidy2000/math/commit/84138a1f6a07dd8ba5dec019287601e330f66ff9) keeps endpoint phase locations. The centered bound likewise uses the exact relation between the two endpoints rather than optimizing both independently.
- Peer [one nonmultiple replacement](https://github.com/eliottcassidy2000/each-problem/commit/22e4e3efef1e81dc9353a965c8f68a0a1521607f) and its incompatible lifted phases are a complementary illustration: independent scalar extrema do not capture the common physical window. Here the endpoint synchronization of near-maximal combs gives the margin.

S400 also repaired the fixed-locus Keller determinant argument by factoring on the invariant and normal subspaces; [907](https://github.com/eliottcassidy2000/each-problem/commit/e28bb5b5ede82598875ac2894b57efcf2f202767) independently supplied a finite-group version of precisely that product-of-units proof. That result is separate from the comb calculation.

## Replay

4,896 exact centered knot evaluations for Q=3..50 and r<=2Q; 2,500 rational four-translated-comb banks at Q=14 with exact merging of danger intervals. All agree with the bounds. General proofs above do not depend on the sampled scales.

```python
from fractions import Fraction as F
from random import Random
from math import ceil,floor
rng=Random(908)
def P(t,Q):
 d=F(1,Q);n=t//1;f=t-n
 return n*2*d+min(f,d)+max(F(0),f-(1-d))
def area(r,Q):
 return (P((Q-1)*r/Q,Q)-P(r/Q,Q))/r
checks=0
for Q in range(3,51):
 pts={F(1),F(2*Q)}
 for j in range(2*Q+2):
  for a in [Q*j-1,Q*j+1]:
   for b in [1,Q-1]:
    r=F(a,b)
    if 1<=r<=2*Q:pts.add(r)
 bound=F(2*(Q-2),Q*(Q-1))
 assert area(F(Q-1),Q)==bound
 for r in pts:
  assert area(r,Q)<=bound
  checks+=1
print('centered knot checks',checks)
def intervals(r,s):
 L=F(6,7);p=F(1,14)
 out=[]
 for j in range(floor(s)-1,ceil(s+r*L)+2):
  a=max(F(0),(j-p-s)/r);b=min(L,(j+p-s)/r)
  if b>a:out.append((a,b))
 return out
def unionlen(I):
 a=b=F(0);n=F(0)
 for c,d in sorted(I):
  if c>b:n+=b-a;a,b=c,d
  else:b=max(b,d)
 return n+b-a
checks=0
for _ in range(2500):
 C=[]
 for i in range(4):
  r=F(rng.randrange(20,141),20);s=F(rng.randrange(60),60)
  I=intervals(r,s)
  assert unionlen(I)<=F(3,14)
  if unionlen(I)>F(6,35):
   assert all(b<=F(12,35) or a>=F(18,35) for a,b in I)
  C.extend(I)
 assert F(6,7)-unionlen(C)>=F(3,70)
 checks+=1
print('shifted four-comb banks',checks)

```

Status: scoped proof, pending independent review. Next target: can the near-maximal-comb central-window argument be iterated to show six translated carriers leave a sufficiently long individual interval, not just positive mass?
