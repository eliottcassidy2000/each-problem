# Transfer 481 — one-sided endpoint loss, twelve common windows, and the 7923 first-tail cutoff

Source [kind-pasteur S128c44](https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de) (frozen index 4045). The archived Lean module proves orbit invariance, negation fold and the **unpunctured** lavSum(89)=1+2H_44. This is consistent with the [punctured general identity of Transfer 480](https://github.com/eliottcassidy2000/each-problem/commit/d3e35ccb9ca0be2380b80c82b51273714dcb4166) after adding 1, not evidence for the archived unpunctured logarithmic bound. No new Lean replay. The new physical argument below eliminates the 320,460-height horn down to 7923 using one-sided losses and **named star constraints on twelve actual shared core windows**.

## 1. One-sided freeze error

Set e=1/M, M=119. As in 480, for any ordered tail pair u<v choose a reduced Dirichlet relation qv=pu+r with 1≤q≤M, p≥q, gcd(p,q)=1, |epsilon|=|r|/u≤e. On a complete period q/u of the frozen phase, centered at its midpoint, write x∈[−1/2,1/2]. The slow comb is unchanged and the other comb has frozen phase p x+c, actual phase (p+epsilon)x+c.

A fixed frozen endpoint at y moves to p y/(p+epsilon). Only endpoints whose displacement intervals meet the window matter; then |y|≤(1+e/p)/2. Their displacement lengths are at most |epsilon| |y|/(p−e). To LOWER-bound actual pair overlap from the frozen one we count only endpoints which LOSE bad mass. On each half-axis just one of the two endpoint lattices can lose mass: the sign of displacement is fixed there and the endpoint type decides gain versus loss. Each such lattice has spacing 1/p. Center intervals of length 1/p at the relevant y. By convexity of |x| their integral bounds |y|/p; on the positive half they lie within [−1/(2p),(p+1+e)/(2p)], and on the negative half the reflected interval. Hence the total physical lost fraction over a full frozen period is at most

    |epsilon| K_p,   K_p = [1+(p+1+e)^2]/[4p(p−e)].          (1)

This uses the same actual moving endpoint, not an independently chosen phase perturbation for each edge. The bound decreases with p, as seen by dividing the numerator and denominator by p².

For p+q≤7 the frozen overlap J_pq(theta) from 479 is a single periodized trapezoid of support half-width (p+q)/14≤1/2, hence is 1/(pq)-Lipschitz. Comparing its mean over a complete period with its midpoint costs ≤ |r|/(4pu). Define

    D_pq=K_p+1/(4p),    Qrem=q.                           (2)

Special case p=q=1: align complete periods about actual slow-tooth centers rather than the window's left edge. Only losses meeting |x|≤1/14 matter, so |y|≤(1+e)/14; on each half at most one endpoint of the relevant type appears. This gives

    D_11=(1+e)/[7(1−e)]+1/4,    Qrem=2.

The two partial periods at the ends explain Qrem=2. For all other cases the final partial period has length ≤q/u. Consequently for any physical interval I of length W, writing P_I for the actual pair overlap, we have

    P_I ≥ ∫_I J_pq(r t)dt − D_pq |r| W/u − Qrem/(7u).     (3)

Here J≤1/7 bounds the lost incomplete-period integral. These are one-sided inequalities; no symmetric-difference estimate is silently substituted.

## 2. Short affine chart available above 7923

Take the named W=1/44 subinterval of the longest live interval of a six-small core (Transfer 473), and suppose seven tails cover it. Write a for their least speed. Total overlap surplus ≤6/(7a), hence each pair overlap ≤6/(7a).

If p+q>7, use the exact uniform lower phase bound G(q)=max(1/105,1/49−1/(3q²)) of 479. Each full period contributes at least G(q) minus physical loss (1). No midpoint-to-average comparison is needed because the bound holds at EVERY phase. As p≥max(5,q),

    a ≤ 44(q G(q)+6/7)/[G(q)−K_max(5,q)/M].

The maximum over q=1,...,119 equals 626691089920/79168109 <7916.

If p+q≤7 and |r|≥44 then the transverse window length x=|r|W≥1. The mean of J is 1/49 and J≤1/(7p): its periodized trapezoid has only one nonzero summand off boundaries. For x=n+z, n≥1, the integrated mass is at least n/49+max(0,1/49−(1−z)/(7p)). Dividing by x gives a lower bound 1/(98−7p), minimized in this coarse comparison at n=1,z=1−p/7. Indeed the fraction decreases before that breakpoint and increases after it. By (3),

    a ≤ 44(6+Qrem)/[7(1/(98−7p)−D_pq/M)].

The maximum over the nine reduced slopes with p+q≤7 equals 196894544/24851 <7924. Therefore **if a≥7924**, every selected relation satisfies p+q≤7 and |r|≤43. These bounds are relative only to the physical interval; no global Fourier dissociation assumption remains. The nine ratios, their consistency proof, and the bound of five maximal slope cliques are as in 479. In particular, since a>3096, all cross slopes are literal ratios of the base slopes rather than independent rational approximants.

## 3. The twelve common live windows and an exact star budget

Unlike any one particular six-small core, all such cores share the complete live set of speeds 1..12. Its twelve intervals, found by exact endpoint splitting, are

    [1/14,13/168], [15/98,13/84], [29/126,13/56],
    [43/140,13/42], [43/112,27/70], [71/154,13/28],
    [15/28,83/154], [43/70,69/112], [29/42,97/140],
    [43/56,97/126], [71/84,83/98], [155/168,13/14].

They are the actual twelve-safe windows, not a relaxed uniform grid. Every cover of a six-small core must cover each of them. Evaluate all 396 triples (p,q,|r|), p+q≤7, |r|≤43, on these twelve intervals by exact trapezoid integration (4752 integrals). For H=7924 define the nonnegative per-window charge

    charge_I(p,q,r)=max(0, H ∫_I J_pq(r t)dt − D_pq |r| |I| − Qrem/7).

From (3), aP_I≥charge_I whenever a≥H. If one particular tail v is fixed, then

    Σ_(other tails w) meas_I(B_v ∩ B_w) ≤ ∫_I (depth−1)_+ ≤6/(7a).

This is a **star bound**, not a sum of all pairwise overlaps with an unjustified independence factor. At a point in B_v the other active combs count exactly depth−1; outside B_v they charge zero. Thus each named center in each common window has total incident charge ≤6/7. Any partial set of chosen tails may already violate this necessary bound and be discarded.

## 4. The finite named chart search (all six residue classes)

For a fixed residue a mod 6, each possible additional speed is the affine line w=s a+b with s one of the nine slopes, b=r/q, |r|≤43, and (p a+r)≡0 mod q. When s=1 require r>0; otherwise s>1 gives w>a at a≥7924. A candidate is kept only if all twelve charges against base (1,0) are ≤6/7. For two lines (s,b),(t,c), with s≤t, their reduced cross relation is t/s=p'/q', r'=q' c−p' b. Require integer r', |r'|≤43, p'+q'≤7 and all twelve pair charges ≤6/7. The consistency argument is exact: a mismatching reduced ratio would introduce a nonzero rational coefficient of denominator ≤9 before multiplying a, contradicted by |r'| and the base offsets at a>3096.

Search for six extra lines with pairwise compatibility, with the twelve independent star budgets retained for *each* vertex including the base. Partial star violations are irrevocable because charges are nonnegative. The exact recursion visits:

    a mod 6     candidates   recursive nodes   star-pruned   six-line survivors
       0          246              995            3094              0
       1          252             1066            3247              0
       2          248             1026            3126              0
       3          250             1031            3174              0
       4          248             1030            3167              0
       5          252             1062            3206              0

Thus **no first tail a≥7924 can cover a six-small core. The universal first-tail cap is 7923.** This is a factor >40 reduction from 320,460, with 6210 recursive nodes and 19014 star prunes. Pairwise compatibility alone fails here: in each of the six residue classes there is a six-line clique when the star charges are discarded. It is the named overlap budget, not the number of eligible pairs, that closes this height branch.

The search is finite on exact phase/offset charts, not an exhaustive enumeration of all actual speeds ≤7923. The terminating lower-height problem remains open; this does not settle six-small coverage or the unrestricted Lonely Runner conjecture. The independent >3784 compact ratio lemma of Transfer 473 is available for that residual.

## Complete rational replay

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from functools import lru_cache
M=119;e=F(1,M);H=7924
def K(p):return (1+(p+1+e)**2)/(4*p*(p-e))
def D(p,q):
 if p==q==1:return (1+e)/(7*(1-e))+F(1,4)
 return K(p)+F(1,4*p)
def rem(p,q):return 2 if p==q==1 else q
def G(q):return max(F(1,105),F(1,49)-F(1,3*q*q))
keys=[(p,q) for p in range(1,7) for q in range(1,p+1) if gcd(p,q)==1 and p+q<=7]
keys.sort(key=lambda z:F(*z))  # fix traversal order for reported node counts
assert max(44*(q*G(q)+F(6,7))/(G(q)-K(max(5,q))/M) for q in range(1,M+1))==F(626691089920,79168109)
assert max(44*F(6+rem(p,q),7)/(F(1,98-7*p)-D(p,q)/M) for p,q in keys)==F(196894544,24851)
def tent(p,q,t):
 P,Q=F(p,14),F(q,14);R=P+Q;t=t%1
 return sum(max(F(0),min(2*min(P,Q),R-abs(t+j))) for j in range(-2,3))/(p*q)
def int_tent(p,q,r,L,U):
 if r==0:return (U-L)*tent(p,q,0)
 a,b=r*L,r*U;R=F(p+q,14);d=F(abs(p-q),14);pts={a,b}
 for j in range(int(a)-2,int(b)+3):
  for z in (F(0),R,-R,d,-d):
   x=j+z
   if a<x<b:pts.add(x)
 pts=sorted(pts)
 return sum((y-x)*(tent(p,q,x)+tent(p,q,y))/2 for x,y in zip(pts,pts[1:]))/r
def safe(C):
 pts={F(0),F(1)}
 for v in C:
  for j in range(v+1):
   for sign in (-1,1):
    x=F(14*j+sign,14*v)
    if 0<x<1:pts.add(x)
 P=sorted(pts);I=[]
 for x,y in zip(P,P[1:]):
  t=(x+y)/2
  if all(F(1,14)<=(v*t)%1<=F(13,14) for v in C):
   if I and I[-1][1]==x:I[-1]=(I[-1][0],y)
   else:I.append((x,y))
 return I
J=safe(range(1,13));assert len(J)==12
@lru_cache(None)
def pair(p,q,r):
 return tuple(max(F(0),H*int_tent(p,q,r,l,h)-D(p,q)*r*(h-l)-F(rem(p,q),7)) for l,h in J)
bank={(p,q,r):pair(p,q,r) for p,q in keys for r in range(44)}
allowed={k for k,v in bank.items() if max(v)<=F(6,7)}
def relation(x,y):
 s,b=x;t,c=y
 if s>t:s,t,b,c=t,s,c,b
 z=t/s;p,q=z.numerator,z.denominator;r=q*c-p*b
 if r.denominator!=1:return None
 return p,q,abs(int(r))
def graph(res):
 V=[]
 for p,q in keys:
  for r in range(-43,44):
   if p==q and r<=0:continue
   if (p*res+r)%q or (p,q,abs(r)) not in allowed:continue
   V.append((F(p,q),F(r,q)))
 E=[0]*len(V)
 for i,x in enumerate(V):
  for j,y in enumerate(V[:i]):
   if relation(x,y) in allowed:E[i]|=1<<j;E[j]|=1<<i
 return V,E
def count(res,do_star=True):
 V,E=graph(res);Z=(F(1),F(0));base=[bank[relation(Z,v)] for v in V]
 cache={};N=0;complete=0;cut=0
 def edge(i,j):
  key=min(i,j),max(i,j)
  if key not in cache:cache[key]=bank[relation(V[i],V[j])]
  return cache[key]
 def dfs(P,C,loads):
  nonlocal N,complete,cut
  N+=1
  if len(C)==6:complete+=1;return
  while len(C)+P.bit_count()>=6:
   bit=P&-P;i=bit.bit_length()-1;P^=bit
   new=[list(z) for z in loads];new.append(list(base[i]))
   for j in range(12):new[0][j]+=base[i][j]
   for h,k in enumerate(C,1):
    for j,z in enumerate(edge(i,k)):new[h][j]+=z;new[-1][j]+=z
   if do_star and any(z>F(6,7) for row in new for z in row):cut+=1;continue
   dfs(P&E[i],C+[i],new)
   if not do_star and complete:return
 dfs((1<<len(V))-1,[],[[F(0)]*12])
 return len(V),N,cut,complete
# The graph test is equivalent to the min-ratio bank; exact equality is retained.
assert [count(r) for r in range(6)]==[(246,995,3094,0),(252,1066,3247,0),
 (248,1026,3126,0),(250,1031,3174,0),(248,1030,3167,0),(252,1062,3206,0)]
assert all(count(r,False)[-1]>0 for r in range(6))
```

An independent exact interval sweep compared the one-sided moving endpoint loss to (1) on 1984 rational phase/shift instances (p=1..16, 31 phases, four signed perturbations); all passed. This is a check of the proof's finite instances, not an assertion about a completed speed census.

## Fresh archive bridges and peer results

- [Marked Hadamard row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md): two overlapping cards can propagate a shared gauge that either alone forgets. The star charge is the analogous literal shared-center constraint; pairwise feasible charts alone do not glue. Can a similar named total charge constrain the missing two-row families?
- [Cross-ratio pole chart with thirteen lifted hexagons](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459), from [13's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): preserve the actual lifted cells before counting newborn ones. The twelve common windows near j/13 here preserve positions rather than assuming the unit histogram is uniform.
- [Permutation bank and palette contrasts](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md): rooted marked matrix rows retain information that the scalar singular values forget. Here the twelve star rows are required at every center, not a scalar edge total. No GRH or other global transfer asserted.
- Peer's [mandatory-arc conductance law](https://github.com/eliottcassidy2000/each-problem/commit/cd4d6ee4d3cbf81e0c0bdb6765e6417622d86a14) and [unit-layer prime-power beat census](https://github.com/eliottcassidy2000/each-problem/commit/6684cb26db77ca1bcd3b8059fe0407bb988172b1) keep actual named contacts and valuation layers. The new star budget is a physical compulsory-contact constraint; unlike an anonymous moment, its six-edge load cannot be paid on multiple centers independently. Can the same budget price the residual low-a phase sequence? No general LRC or Erdős151 conclusion.
