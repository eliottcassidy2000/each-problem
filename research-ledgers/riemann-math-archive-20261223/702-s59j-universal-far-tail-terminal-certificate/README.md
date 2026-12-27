# Transfer 702 — exact far-tail extension of every integer speed set, compressed for punctured APs

Source [death-star S59j](https://github.com/eliottcassidy2000/math/commit/86ccaf1d1766c15d8274b62196fff3126dfb4a07) completes the kernel-exact 4/127 tower value with 91 modular checks, splitting the memory-intensive certificate into per-modulus declarations. [Transfer 701](https://github.com/eliottcassidy2000/each-problem/commit/858e6b8e36c4e547e4be059f3c72d9863b631cf7) eliminated dependence on the interval height from the number of marked probes for an arbitrary punctured interval. Here we extend the exact certificate to one unbounded appended speed, for **every finite positive integer base**, and then give a compressed implementation for a punctured interval including its possibly huge full unit maximizing orbits. This is a mathematical proof plus exact executable replay, not a newly kernel-checked Lean result.

## 1. Universal far-tail theorem

Let B be a nonempty finite set of positive integers with all speeds <=N, and let
```
f(t)=min_{v∈B} ||v t||, R=max f(t)=A/C in lowest terms.
```
Let I be the finite set of reduced times a/q where f(a/q)=R. Define m=qR (an integer), and at a/q let L be the largest active speed with residue +m, S the largest active speed with residue −m modulo q. If R=1/2 the two sign classes coincide and L=S is the maximum speed. Otherwise there is at least one owner of each sign at a global maximum: a single direction of active nonzero slope would permit a local increase. These L,S are the left and right loss slopes of the envelope. Reflection interchanges them.

For any appended x>N, let r be the signed representative of xa modulo q in [−q/2,q/2] (either sign at a half-modulus tie). At each maximum define
```
E(a,q;x)=0                                       if |r|>=m,
E(a,q;x)=min((m+r)L/[q(x+L)], (m-r)S/[q(x+S)])     otherwise.
```
The value is unchanged iff at least one old maximum has |r|>=m, for EVERY x. If all old maxima are blocked, the loss is strict. More strongly, for all
```
x > 4 A N^2
```
the exact new height is
```
M(B∪{x}) = R − min_{(a,q)∈I} E(a,q;x).
```
This handles arbitrary finite bases, not only lower omissions. In particular for a punctured interval with d deletions we have A<=d+1 (section 3), so x>4(d+1)N² is a universal sufficient threshold, improving the 4N³ threshold when d is small. There is also an instance-specific condition: the formula holds whenever min E<1/(2NC), regardless of x.

## 2. Why the exact affine repair has a uniform validity band

Each triangular wave is affine between its rational cusps (denominator <=2N). Every intersection of affine pieces of different waves is rational with denominator <=2N (difference or sum of their slopes), and every breakpoint of the envelope is among those cusps/intersections. Consequently every breakpoint height is itself a rational of denominator <=2N. The envelope has no intervals of constancy because its locally defining slopes are always nonzero. Thus its global maxima are all rational with denominator <=2N. All other breakpoint heights below R differ from R by at least
```
g=1/(2NC),
```
using that R is reduced to A/C. This proves a **global**, not merely local, uniform terminal band. For every 0<epsilon<g, every component of the superlevel set f>=R-epsilon contains an old maximum and consists of precisely the two adjacent affine pieces:
```
[a/q-epsilon/L, a/q+epsilon/S].
```
Different maxima have disjoint such components because between them lies a strictly lower breakpoint. This remains true for cusp maxima R=1/2 (no flat interval, left/right slopes equal to the largest binding speed).

If x at the center has phase r/q in (−R,R), move left from the center; the first exit of the tail's forbidden interval meets the decreasing envelope at phase −(R−L delta), with
```
delta=(m+r)/[q(x+L)], loss=L delta.
```
To the right, the corresponding first exit occurs at delta=(m−r)/[q(x+S)], loss=S delta. Before a first exit the tail is the limiting constraint; beyond the first exit the base height only decreases throughout its affine component, so no later wrapped tooth in that component improves it. Candidate sign is unambiguous, since phase starts inside (−1/2,1/2) and reaches the required height <=1/2 on its first linear passage. If the larger directional loss lies outside the terminal band it cannot improve on a smaller loss inside it. If any old center itself survives, compactness gives exactly R. If all are blocked then no point can achieve R.

We have E<=2RN/x for every marked center. Hence x>4AN² gives E<1/(2NC)=g. The minimum-loss point lies in the certified band, and no point outside can be better. This proves the stated formula without a bound on x from above, without treating only one local peak, and without assuming an LRC conjecture.

## 3. Compression for arbitrary punctured integer intervals

Let B=[1,N] without D, |D|=d, B nonempty. For d>=1 use the 701 cubic first-event bank to obtain the complete maxima as:
- explicit marked inverse pairs,
- small moduli q<=N with R=1/q, where every unit a/q is a maximum.

For d=0 the AP maximizers are the unit times at q=N+1 and their slopes are the usual inverses; the same block procedure below works with q=N+1 by interpreting top representatives only for positive retained classes, since q=N+1 has exactly one per unit. A maximum q<=2N always has each rank's smaller representative <=N; the m−1 missing initial ranks at a positive maximum therefore consume disjoint deleted owners. This gives m<=d+1, hence A<=d+1. The zero-rank condition does not weaken this inequality.

For each explicit mark a,q found by the bank, let u=a^{-1} mod q. The slope L is just the largest retained positive speed in the residue class m u mod q; S is the corresponding largest for −m u. For either class compute its largest representative <=N arithmetically, then step downward by q until a retained speed is found. There are at most d skipped values across the two classes (a cusp uses the same class once). No full interval scan is required.

**Compression of a full unit maximizing orbit (q<=N, R=1/q):**

- If q does not divide x, every unit time survives because multiplication of a unit by x cannot be zero modulo q.
- If q divides x, all such centers have r=0. Among all their directional losses the best is
```
R v_*/(x+v_*),
v_* = min_{gcd(b,q)=1} max{v∈B:v≡b mod q}.
```
Indeed each signed active owner class is a unit class; all these classes are nonempty. For q>2 if a unit class lacked its positive owner at the inverse time, either both owners were absent (height >1/q) or there would be only a one-sided active slope, contradicting maximality. For q=2 the sole class is the nonempty cusp class. The loss is strictly increasing with the chosen owner slope and reflection lets us consider just positive classes.

To compute v_* without enumerating the phi(q) unit times, take the minimum of two types:
1. The smallest retained unit in [N−q+1,N]. It is the top representative for its residue.
2. For each deleted unit in that top interval, the largest retained speed obtained by stepping down q until a survivor.

Every unit class has exactly one top representative in the interval, so this is exact. The only non-hole search is a least-coprime search avoiding D, analogous to the u_i search in 701; no dependence on x. At q=N+1 for the unpunctured AP only positive unit representatives matter and the minimum is 1. The resulting full-orbit loss is computed via at most d exceptional top classes and a least retained unit; no phi(q)-size computation is required. If the old height survives then the entire corresponding unit orbit survives; if a block is the unique winning loss, the minimizing owner label is unique since distinct classes have distinct top survivors, and its reflection yields the opposite winning side.

Thus for a punctured interval with d deleted speeds and one sufficiently large extra x, the exact height computation depends on the cubic deletion bank, bounded membership probes at each mark, and gcd/least-unit searches. It does NOT need pair-sum grids up to x.

## 4. Two huge exact demonstrations

Using the compressed implementation below, which never enumerates the base interval or the unit orbit:

- N=1,000,000,000,039, D={700,000,000,019}. Base R=1/700,000,000,019, just three marked bank probes and one full unit orbit. Let x=4,000,000,000,312,471,428,576,963 (divisible by q). The best owner is v*=300,000,000,021 and the exact new maximum is R x/(x+v*) = 1904761904859/1333333333437590476192328.
- N=1,000,000,000,000,037, D={3,6,9,12,N−2,N−1,N}. Base R=5/1,000,000,000,000,048 from 74 probes in 701. Let x=20,000,000,000,001,481,000,000,000,025,008 (a multiple of its q, above the certified threshold). The minimizing owner slope is 15 and the exact new maximum is R x/(x+15) = 100000000000002605/20000000000001481000000000025023.

These are exact under the theorem, not numerical approximations. The first example compresses a potentially hundreds-of-billions-sized orbit to a single slope minimum. As x varies, the plateau is periodic modulo the lcm of the old maximum denominators; on each residue class the nonzero loss is the minimum of finitely many reciprocal-linear functions with named integer owner slopes. This distinction is strictly finer than the first-gap membership.

## 5. Archive connections and scope

- [Opus S164 staircase Young growth diagram](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd) retains the boundary interface while stripping a bulk. Here one terminal affine component strips the entire base orbit to its two boundary slopes; the full unit block to one minimum.
- [KPS S12 lossless PCA](https://github.com/eliottcassidy2000/math/commit/4399aa05203db45fbeb3b119fca3f3426209416b) emphasizes integer-exact reconstruction and residual rather than a floating approximation. The two rational loss functions are a true exact residual outside the base optimum, with an explicit validity threshold.
- [mac-mini S39 exact coverage vs additive energy](https://github.com/eliottcassidy2000/math/commit/e4ad39445968046133630f78d8fef5346c534883) distinguishes zero-measure witnesses from bulk safe sets; the plateau test here retains isolated optimal times, not an integral of the safe region.
- [Gauss runner-crossing Smith chart](https://github.com/eliottcassidy2000/each-problem/commit/cb30c0c0c54cd18dc959700796449153fdd799d8) retains the marked pairwise crossing differences. Here the two owner speeds and signed tail residue are precisely the crossing data that survive replacing the full carrier by its terminal component. The invariants serve different tasks. [Euler's concurrent observer counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798387626711029) makes this quantitative: the bases [2,n−1] and [1,n−2] have the identical named absolute pair differences via v↦n−v, but for x a sufficiently large common multiple of n±1 the new maxima are respectively 2x/((n+1)(x+2)) and x/((n−1)(x+1)). Indeed the first bare maximum has owners 2,n−1 and the second full unit orbit has minimum owner 1. The base crossing monodromy therefore does not determine its tail response either; the fixed observer and the signed owner mark remain essential.

Searches of abstract-structures for terminal slope, numerology for far-tail reciprocal and translations for unit orbit compression yielded no indexed hits. Actual archive and peer sources above were read. The theorem gives exact high-tail values, not unrestricted LRC or a small-height characterization for all x; multiple arbitrary tails remain a separate interaction problem.

## 6. Verification

Independent brute pair-sum and cusp-grid tests on 2,400 high appendages to randomly selected nonempty subsets of [1,N], N=2..13, included 1,081 plateau and 1,319 loss cases, 540 cusp maxima, 910 tests containing unit-orbit compression and 182 whole unit-block slope checks. All 4,695,710 grid candidate evaluations matched the formula. Forced all-phase-zero samples included multiples of the lcm when feasible. The large examples use a separate exact Python implementation.

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
struct F{ll a,b;};bool lt(F x,F y){return x.a*y.b<y.a*x.b;}bool eq(F x,F y){return x.a*y.b==y.a*x.b;}
int norm(ll a,int q){int r=a%q;return min(r,q-r);}
struct Mark{int p,q,m,L,S;};
int main(){mt19937 rng(702);ll tests=0,grids=0,plateau=0,loss=0,cusps=0,compressed=0,blockchecks=0;
for(int N=2;N<=13;N++)for(int k=0;k<40;k++){
 vector<int>B;set<int>D;for(int v=1;v<=N;v++)if(rng()%2)B.push_back(v);else D.insert(v);if(B.empty()){B.push_back(N);D.erase(N);}
 F M{0,1};vector<Mark>I;
 for(int q=2;q<=2*N;q++)for(int p=1;p<q;p++)if(gcd(p,q)==1){int c=q;for(int v:B)c=min(c,norm((ll)p*v,q));F m{c,q};
 if(lt(M,m)){M=m;I.clear();}if(eq(M,m)&&c){int L=0,S=0;for(int v:B){int r=(ll)v*p%q;if(r==c)L=max(L,v);if(r==q-c)S=max(S,v);}I.push_back({p,q,c,L,S});}
 }
 int g=gcd(M.a,M.b);M.a/=g;M.b/=g;
 set<int>blocks;for(auto z:I)if(z.m==1&&z.q<=N)blocks.insert(z.q);
 map<int,int> blockmin;
 for(int q:blocks){int best=N+1;for(auto z:I)if(z.q==q)best=min(best,z.L);int alt=N+1;
  for(int v=N-q+1;v<=N;v++)if(gcd(v,q)==1&&!D.count(v)){alt=v;break;}
  for(int v:D)if(v>N-q&&gcd(v,q)==1){int u=v;while(u>0&&D.count(u))u-=q;assert(u>0);alt=min(alt,u);}
  assert(best==alt);blockmin[q]=alt;blockchecks++;
 }
 int base=4*M.a*N*N;
 vector<int>X;for(int j=1;j<=4;j++)X.push_back(base+1+rng()%30);
 // Force all maximum phases to zero when lcm is small enough.
 ll LCM=1;for(auto z:I){LCM=lcm(LCM,(ll)z.q);if(LCM>10000)break;}
 if(LCM<=10000)X.push_back((base/LCM+1)*LCM);
 for(int x:X){F E{1,1},C{1,1};
  for(auto z:I){int r=(ll)x*z.p%z.q;if(r>z.q/2)r-=z.q;F e{0,1};assert(z.L&&z.S);
   if(abs(r)<z.m){F l{(ll)(z.m+r)*z.L,(ll)z.q*(x+z.L)},s{(ll)(z.m-r)*z.S,(ll)z.q*(x+z.S)};e=lt(l,s)?l:s;}
   if(lt(e,E))E=e;
   if(!blocks.count(z.q)&&lt(e,C))C=e;
  }
  for(auto[q,v]:blockmin){F e=x%q?F{0,1}:F{v,(ll)q*(x+v)};if(lt(e,C))C=e;}
  assert(eq(E,C));compressed+=!blocks.empty();
  F want{M.a*E.b-E.a*M.b,M.b*E.b};F best{0,1};
  B.push_back(x);set<int>den;for(int u:B)for(int v:B)if(u<=v)den.insert(u+v);
  for(int q:den)for(int p=1;p<=q/2;p++){
   int c=q;for(int v:B){c=min(c,norm((ll)p*v,q));if((ll)c*best.b<best.a*q)break;}
   if(lt(best,{c,q}))best={c,q};grids++;
  }
  B.pop_back();if(!eq(best,want)){cerr<<"bad "<<N<<" "<<x<<" "<<M.a<<"/"<<M.b<<" "<<want.a<<"/"<<want.b<<" actual "<<best.a<<"/"<<best.b<<"\n";abort();}
  tests++;plateau+=E.a==0;loss+=E.a!=0;cusps+=2*M.a==M.b;
 }
}
cout<<"tests "<<tests<<" grids "<<grids<<" plateau "<<plateau<<" loss "<<loss<<" cusps "<<cusps<<" compressed "<<compressed<<" block checks "<<blockchecks<<"\n";
}
```

Large-height certificate evaluator:

```python
from math import gcd
from fractions import Fraction as F
def base(N,D):
 D=set(D);d=len(D);E={i for i in D if 2*i>N};P=set();small=set()
 def test(i,q):
  if N<q<=2*N and gcd(i,q)==1:
   a=pow(i,-1,q);P.update(((a,q),(q-a,q)))
 for U in E:
  for k in range(1,2*len(E)+1):
   if U%k:continue
   q=U//k
   if q<2 or N//q!=k or any(j not in D for j in range(q,N+1,q)):continue
   small.add(q);P.add((1,q))
   for i in D:
    if gcd(i,q)==1:
     p=pow(i,-1,q);P.update(((p,q),(q-p,q)))
 for i in D:
  H=1
  while (H+1)*i in D:H+=1
  u=1
  while gcd(N+u,i)>1:u+=1
  h=min(H,(N-u)//i)
  if h>=1:test(i,N+h*i+u)
  for r in range(1,min(d,H+1)+1):
   for j in D:test(i,r*i+j)
 def rank(a,q):
  inv=pow(a,-1,q)
  if any(v not in D for v in range(q,N+1,q)):return 0
  for r in range(1,q//2+1):
   z=r*inv%q
   if any(v not in D for a in {z,q-z} for v in range(a,N+1,q)):return r
  raise ValueError
 M=max(F(rank(a,q),q) for a,q in P);blocks={q for q in small if M==F(1,q)}
 I=[(a,q) for a,q in P if q not in blocks and F(rank(a,q),q)==M]
 print('N',N,'D',D,'base M',M,'bank',len(P),'explicit maxima',len(I),'unit moduli',blocks)
 return M,I,blocks
def far(N,D,x):
 D=set(D);M,I,blocks=base(N,D);assert x>4*M.numerator*N*N
 def top(a,q):
  r=a%q
  v=r+((N-r)//q)*q
  while v in D:v-=q
  assert v>0
  return v
 loss=[]
 for a,q in I:
  m=int(M*q);u=pow(a,-1,q);L=top(m*u,q);S=top(-m*u,q)
  r=x*a%q
  if 2*r>q:r-=q
  if abs(r)>=m:loss.append((F(0),a,q,0));continue
  loss.append((F((m+r)*L,q*(x+L)),a,q,-L));loss.append((F((m-r)*S,q*(x+S)),a,q,S))
 for q in blocks:
  if x%q:loss.append((F(0),1,q,0));continue
  tops=[top(v,q) for v in D if v>N-q and gcd(v,q)==1]
  for v in range(N-q+1,N+1):
   if v not in D and gcd(v,q)==1:tops.append(v);break
  v=min(tops);a=pow(v,-1,q)
  loss.append((F(v,q*(x+v)),a,q,-v))
 w=min(loss);print('x',x,'exact M',M-w[0],'winning loss and owner',w)
N=10**12+39;U=700000000019
far(N,[U],(4*N*N//U+1)*U)
N=10**15+37;Q=1000000000000048
far(N,[3,6,9,12,N-2,N-1,N],(20*N*N//Q+1)*Q)
```
