# Transfer 421 — exact Hunter ceiling stability and the dyadic escape register

Source: [Boxeph S71 / LEM-044](https://github.com/eliottcassidy2000/math/commit/d6a68fb9deaaf38564231ae943c1c8f119a3f149). Source gives consecutive-path credits, the pair cap, and tree ceiling at 13. Transfer 420 corrected the consecutive zero positions (both 0 and 6 mod 7). Here we distinguish the *best arbitrary tree*, not only the consecutive path, and the exact surviving mass where even the best tree ceases to certify it.

Let D_a={t in R/Z: ||at||<1/(2q)}, q>=5 integer; all measures Haar. Write a/g=A<b/g=B, gcd(A,B)=1 and F(x)={x}(1-{x}). The previous transfer's proved Bernoulli law is
mu(D_a intersect D_b)=1/q² + [F((A+B)/(2q))-F((B-A)/(2q))]/(AB).
[Proof of law](https://github.com/eliottcassidy2000/each-problem/commit/72eb0c5f0b9df5a71a5027367ee6e6893dfa124b).

## First and second edge caps, with equality and component deficit

If A+B<=2q, expand F on [0,1] to obtain exactly 1/(qB). Otherwise AB>=2q: as B>A positive integers, A=1 gives B>=2q; A>=2 gives AB>=A+B (since (A-1)(B-1)>=1). Hence mu <=1/q²+1/(8q)<1/(3q) for q>=5. Consequently the largest pair overlap is 1/(2q), uniquely ratio 2; the second largest is 1/(3q), exactly reduced pairs (1,3),(2,3).

On a finite set of c distinct speeds, connect speeds related by doubling. This graph is a union of paths, since every positive integer has unique possible predecessor and successor. Let k be its number of components (including isolated vertices). Every spanning tree has at least k-1 nondoubling edges, so its credit is <= (c-1)/(2q) - (k-1)/(6q).
Hunter's union bound yields a positive certificate only when the credit exceeds (c-q)/q; thus necessarily k-1<3(2q-c-1). For q=7, c=12 allows at most THREE doubling components; c=11 allows at most SIX. At c=13 the best tree cannot give a strictly positive certificate, and zero ledger occurs iff the speeds are exactly one consecutive doubling chain (up to common dilation). All other c=13 speed sets have strictly negative best ledger. This is stronger than the unrestricted edge cap, but not a claim that the component count alone suffices.

The component bound is attainable whenever the quotient between doubling-chain components admits a spanning tree of second-cap links; take all doubling edges then those links. Example two chains {2^i:0<=i<r} and {3*2^i:0<=i<s}, r,s>=1, have exactly one second-cap connecting edge available to the tree at 1,3 (there may be other such links).

## Correct threshold for the best tree on nine consecutive speeds

At q=7, c=9, the best tree certifies positive mass precisely for blocks [v,v+8] with 1<=v<=8. This differs from the source's consecutive-PATH dead end. For any pair a<b in the block, g<=b-a<=8 and mu<=1/49+g²/(4ab)<=1/49+16/(v(v+1)). Hence credit <=8/49+128/(v(v+1))<2/7 for v>=32. Exact Prim on the complete graph for v=1..31 gives success exactly 1..8. For v=8 maximum credit 61907/210210>2/7; v=9 gives 553131/2382380<2/7. The finite boundary is certified by the code below, not a numerical limiting estimate. Generally for c>q+1 a consecutive block's best tree eventually fails, since each edge credit tends uniformly to 1/q² for fixed c, and (c-1)/q²<(c-q)/q. This says nothing about whether the actual block has a safe time.

## All lengths on the saturated doubling family, q=7

Despite c>=13 being beyond every tree, {a,2a,...,2^(c-1)a} has an exact finite-state survival law. Dilation a preserves Haar; take a=1. Partition R/Z into fourteen equal open cells j=0..13. The bad cells are 0,13 (ignore finitely many endpoints at each finite depth). Doubling maps each cell to two full cells, j' = 2j or 2j+1 mod 14. Reflect j to 13-j; reflection commutes with doubling on these cells, and each allowed pair has two cells. Label allowed pairs i=1..6 by min(j,13-j). If v_i counts legal paths of c-1 transitions starting there, v initially all ones, then

v'=(v2+v3,v4+v5,2v6,v4+v5,v2+v3,v1).
S_c=sum v; good mass = S_c/(7*2^(c-1)).

Two coordinates agree after every iteration, so writing A=v1=v5, B=v2=v4, C=v3, D=v6, the FOUR-state transfer is (A,B,C,D)->(B+C,B+A,2D,A) with read 2A+2B+C+D. Its characteristic polynomial is x^4-x^3-x²-2x+2 (direct determinant); by Cayley-Hamilton S_c=S_(c-1)+S_(c-2)+2S_(c-3)-2S_(c-4) for c>=5 from S1..4=6,11,20,36. In particular S13=7962, S14=14502, so the mass at the tree ceiling is 7962/(7*4096)>0. A nonnegative primitive matrix (strongly connected, self-loop at B) has positive dominant root rho<2: rows sum <=2, with strict deficit in D; use a positive left PF vector. Thus good mass is asymptotic to positive constant*(rho/2)^c. It stays positive at every finite c, also directly by the period-two safe orbit 1/3,2/3 and an open neighborhood for any finite length. No general LRC proof follows.

## Connections consulted during the transfer

* [Seven-phase three-checkpoint guard](https://github.com/eliottcassidy2000/math/blob/c10aa0f00a868b4d92c49a2ecf6733ace6174a14/research/gilbreath-quartic-seven-phase-toggle-cost-and-no-multilap-three-guard.md) distinguishes one-lap eligibility from concatenation. Here exact path counting retains full successive cell incidence. This is a structural comparison, not a prime claim.
* [20–41–42 divisor/Fibonacci clock](https://github.com/eliottcassidy2000/math/blob/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0/research/first-42-divisor-clock-fibonacci-full-period.md) gives a true doubling period on an odd field; the present doubling chart is instead a substochastic transfer with escape. The [numerology atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) distinguishes these clocks.
* [Proper-coset spread equality](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) classifies tight covering by largest-subspace projection and retained incidence. Here exact saturation also fixes physical components rather than only total budget. [AS-C18](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) cautions against conflating a finite period with a quotient observable.
* Peer [neutral H37 packet shuffle law](https://github.com/eliottcassidy2000/math/commit/82c6abb954677fac2ca3c802cb16a95f965f10aa) uses an exact local eligibility relation rather than total pair counts. Here continuing admissibility is instead a four-state Markov count. Next test: if the doubling chain has a missing exponent, use bounded-gap transfer words and determine which missing exponents give most survival at fixed count; compare the Hunter component deficit to actual mass.

## Exact replay

31440 rational pair cap checks (q=5..20, B<=80), 31 exact MST evaluations and 229362 direct dyadic atom tests through c=14. No new Lean check.

```python
from fractions import Fraction as F
from math import gcd
def f(x): x=x%1;return x*(1-x)
def mu(a,b,q=7):
 g=gcd(a,b);a//=g;b//=g
 return F(1,q*q)+(f(F(a+b,2*q))-f(F(b-a,2*q)))/(a*b)
def mst(n,c):
 seen={0};w=F(0)
 while len(seen)<c:
  v,i,j=max((mu(n+i,n+j),i,j) for i in seen for j in range(c) if j not in seen)
  w+=v;seen.add(j)
 return w
checks=0
for q in range(5,21):
 for b in range(2,81):
  for a in range(1,b):
   if gcd(a,b)>1:continue
   m=mu(a,b,q);assert m<=F(1,2*q)
   assert (m==F(1,2*q))==(b==2)
   if b>2:
    assert m<=F(1,3*q)
    assert (m==F(1,3*q))==(b==3)
   checks+=1
assert [n for n in range(1,32) if mst(n,9)>F(2,7)]==list(range(1,9))
assert 8*(F(1,49)+F(16,32*33))<F(2,7)
print('pair cap checks',checks,'MST checks',31)
v=[1]*6;seq=[]
for c in range(1,15):
 s=sum(v);seq.append(s)
 # enumerate all atoms, endpoints ignored
 L=14*2**(c-1)
 good=sum(all(1<=((j*2**i)//2**(c-1))%14<=12 for i in range(c)) for j in range(L))
 assert good==2*s,(c,good,s)
 v=[v[1]+v[2],v[3]+v[4],2*v[5],v[3]+v[4],v[1]+v[2],v[0]]
for i in range(4,len(seq)):assert seq[i]==seq[i-1]+seq[i-2]+2*seq[i-3]-2*seq[i-4]
print('dyadic',seq,'atoms',sum(14*2**(c-1) for c in range(1,15)))
```
