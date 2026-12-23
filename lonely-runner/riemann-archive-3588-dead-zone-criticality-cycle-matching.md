# Dead-zone criticality: exact cycle matching register and perfect-net cusp

Rotation index 3588, [klein S238 / THM-689](https://github.com/eliottcassidy2000/math/commit/33fbea4c7df655a7786bdc8c1b7738ce2c201d97). The source's seven-arc rigidity is correct. The previous [S236 construction](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe) independently closes its bounded-core dead-zone exclusion for ALL k, without assuming consecutive-maximality. Here we develop the source's hypohamiltonian-criticality idea into an exact all-order cycle matching law, quantify the critical perfect nets, and enlarge the extremal census. The unrestricted consecutive-maximality question is still open here.

## 1. Exactly p centers: every dead point and every cusp

Let E be p distinct integer offsets containing zero, g=gcd(E), and cover the circle with arcs of length 1/p centered at eα. Write m_E=1−measure(union). For p≥2, m_E=0 iff the centers are a perfect p-net (equal consecutive gaps 1/p). In that case all eα∈(1/p)Z, hence by Bézout pgα∈Z. Conversely at α=c/(pg), all centers lie on the p-grid and exhaust that grid iff gcd(c,p)=1 AND the normalized offsets E/g occupy every residue modulo p. Thus the dead set is EMPTY unless E/g is complete modulo p; otherwise it consists of exactly gφ(p) points. This is an exact measure-zero statement, not a claim that open arcs contain their boundaries.

At a perfect net α0 write e_1,…,e_p in cyclic center order and e_(p+1)=e_1. For |h|<1/(2p diam E) center order is unchanged and every gap is 1/p+(e_(i+1)−e_i)h. Thus

    m_E(α0+h) = (|h|/2) Σ_i |e_(i+1)−e_i|.

The exact cusp coefficient is half the total variation of the named order, not just the unordered gaps at α0. It is at least diam E. Furthermore, for prime p in the complete-residue case, the sum of these coefficients over ALL g(p−1) roots is exactly

    g Σ_{e<f in E} (f−e).

Proof: for a fixed ordered pair of different residues, exactly one unit c mod p makes the second a clockwise successor of the first. Each such c occurs g times; the two orientations contribute twice the difference and the cusp formula divides by two. In particular this is a full named pair receiver, despite every unmarked root being the same regular net. 15,020 exact germ controls across primes 3,5,7,11.

## 2. Strict dead covers and the deletion dictionary, p<k<2p

Consider k distinct cyclic centers with gaps g_i>0 and strict g_i<1/p. (For integer orbit centers with distinct e, leaving equalities aside costs at most a finite set of α in each period.) Set d_i=1−p g_i. Then 0<d_i<1 and Σd_i=s=k−p. Deleting center i between gaps i−1 and i preserves a strict cover exactly when those two gaps sum to <1/p, i.e. their deficits sum to >1. Call the corresponding adjacency edge of the cycle of gaps *removable*. Exclude phase equality g_(i−1)+g_i=1/p as well for the strict mask analysis; the finite exceptional phases are handled by weak inequalities separately.

Let R denote the set of removable adjacency edges. The complete criterion is

    R realizable in a strict generic cover iff ν(R) ≤ k−p−1,

where ν is the ordinary maximum matching of the marked edges on C_k. Equivalently, for run lengths l of consecutive marked edges, Σ ceil(l/2)≤k−p−1. Every permissible labeled mask is realized by integer offsets at a rational α and indeed throughout a nonempty open α interval.

Necessity: each edge of a matching uses two distinct deficits with sum strictly >1. Hence ν(R)<Σd_i=k−p. In particular neither the full cycle nor an even alternating mask is eligible because s<k/2.

Sufficiency (explicit construction). A marked run of even length 2j has a min-size cover of j internal vertices using alternate positions; a run of odd length 2j+1 has j+1 alternate vertices, choose the one including its left endpoint and not its right. Use these choices in every run. On zero-edge separators we never select both endpoints; internal vertices of unmarked runs are unselected. The resulting binary deficit vector d^0 realizes the corresponding *weak* inequalities and has sum ν(R). To make all inequalities strict, perturb the uniform vector (1/2,…,1/2) by εx. Choose x_i+x_(i+1)=η_i with η_i positive on R and negative elsewhere. For odd k this linear cyclic system is nonsingular; for even k its sole consistency condition is Σ(-1)^i η_i=0. Since R is not either forbidden alternating pattern, the signed terms occur with both signs, and suitable rational magnitudes make the sum zero. Choose tiny ε>0 so d^1∈(0,1)^k and Σd^1>s (because k/2>s). Both endpoints are rational. Interpolate between d^0 and d^1 at the unique coefficient giving sum s. Weight on d^1 is strictly between 0 and 1; every required edge inequality is strict and all entries are strictly between 0 and1. The rational gaps (1−d_i)/p are positive and sum to1. Take their common denominator N and the successive integer partial sums of N g_i as E, with α=1/N. All inequalities persist in a neighborhood. This proves physical rather than merely abstract realizability.

### Exact enumeration and maximum number of single deletions

The positive-run representation gives a canonical dimer parse: pair consecutive 1s into 11 tiles, and the last 1 of each odd run with the following 0 into a 10 tile; leftover 0s are monomers. Since there is at least one zero, the circular decomposition is unique. Dimer locations form a matching of size j=ν(R) on C_k; its second bit is free, while first is 1. Conversely every such matching gives a unique marked edge mask in the allowed range j<k/2. Thus the generating polynomial for number of removable sites r is

    Σ_{j=0}^{k−p−1} [ k/(k−j) * C(k−j,j) ] y^j(1+y)^j.

The bracket is the cycle matching count (cut at a monomer or count wrap-edge present/absent). At y=1 each dimer contributes 2, and the maximum r is exactly 2(k−p−1). At p=7:

| k | possible labeled masks | maximum removable | minimum individually essential |
|---:|---:|---:|---:|
|8|1|0|8|
|9|19|2|7|
|10|161|4|6|
|11|815|6|5|
|12|2817|8|4|
|13|7359|10|3|

An eight-center strict dead cover is therefore literally hypocritical: deleting ANY center destroys coverage. Also its short-distance graph with edges at distance <1/7 is exactly C8, since adjacent gaps are short but every sum of two consecutive gaps is >1/7. This is a concrete cycle statement, not an identification with a hypohamiltonian graph. For simultaneous deletions the actual exact law is a run test: each maximal deleted run of r centers merges r+1 original gaps, and the corresponding deficit sum must exceed r for a strict cover. Single-site masks alone cannot decide adjacent multi-deletion, though separated single deletions commute. In particular no seven-center survivor can cover strictly. 52,568 mask controls for p=2,…,9 and k≤13, including the rational realization and coefficient identity.

## 3. Consecutive-maximality census: substantially wider, but still finite

Normalize E to min0 and gcd1 (integer dilation preserves dead-zone measure). Enumerate every such k-subset of [0,18], k=8,…,13. Exact integer sweep cuts at every (7j+t)/(7d), t=0,1,6, differences d in E. Between cuts all center-order and comparison signs are constant, so midpoint max-gap test gives exact dead measure. Results:

|k|primitive normalized shapes tested|max dead mass|unique maximizer|
|--:|--:|--:|---|
|8|31,788|44/735|[0,7]|
|9|43,749|47/294|[0,8]|
|10|48,619|11/49|[0,9]|
|11|43,758|824/2205|[0,10]|
|12|31,824|10432/24255|[0,11]|
|13|18,564|601/1078|[0,12]|

218,302 exact shape sweeps, each unique maximizer primitive consecutive. This increases source's hill-climbing evidence into a bounded exhaustive theorem, not an all-diameter proof. The preceding cycle register may aid a measure rearrangement attack: m_E's order-dependent deletion design is markedly stricter than the scalar count of arcs.

## Archive / peer connections
* [Partial tournament Boolean cover](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/boolean-degree-partial-tournament-cover.md): named tests rather than just aggregate coverage. Here the exact cyclic matching budget replaces a Boolean degree budget; no converse tournament realization is implied.
* [Unit missing site to inverse-rational witness](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/unit-deletion-to-explicit-inverse-rational-witness.md): the present rational construction likewise keeps the actual deleted site and directional constraints rather than selecting unrelated witnesses.
* [Eight-contact Gilbreath wall and square-sum endpoint](https://github.com/eliottcassidy2000/numerology/blob/main/8/20261213-riemann-adjacent-failure-price-and-square-sum-endpoint.md): the eight-site critical threshold prompts studying individual essentiality. The shared integer is a numerical echo only.
* [Peer S222 mandatory-gap bank](https://github.com/eliottcassidy2000/each-problem/commit/2ec091c68d8ddbd2e0791f23c9e3b3dd745d97f6): its repair depends on named occupancy of insertion gaps, just as our simultaneous deletion needs the actual merged run rather than its count. The new matching law is only for the circle-cover object.

## Exact replays

```python
from fractions import Fraction as F
from collections import Counter
from itertools import product
from math import comb
def runs(R):
    k=len(R);assert not all(R)
    j=R.index(0)
    ix=[(j+1+i)%k for i in range(k)]
    out=[];r=[]
    for i in ix:
        if R[i]:r.append(i)
        elif r:out.append(r);r=[]
    assert not r
    return out
def nu(R):
    return sum((len(r)+1)//2 for r in runs(R)) if not all(R) else len(R)//2
def construct(R,p):
    k=len(R);s=k-p;v=nu(R)
    if v>=s:return None
    # integral extremum: for each run choose alternating edge-vertices,
    # beginning on left endpoint for odd length; beginning one later for even.
    low=[F(0)]*k
    for r in runs(R):
        L=len(r)
        for j in range(0 if L%2 else 1,L,2):
            low[(r[0]+j)%k]=F(1)
    assert sum(low)==v
    assert all((low[i]+low[(i+1)%k]>=1) if R[i] else (low[i]+low[(i+1)%k]<=1) for i in range(k))
    eta=[2*r-1 for r in R]
    if k%2:
        y=0
        for e in eta:y=e-y
        x=[F(y,2)]
    else:
        z=[(-1)**i*e for i,e in enumerate(eta)]
        pos=z.count(1);neg=z.count(-1)
        assert pos and neg
        eta=[e*(neg if z[i]==1 else pos) for i,e in enumerate(eta)]
        x=[F(0)]
    for e in eta[:-1]:x.append(e-x[-1])
    assert x[0]+x[-1]==eta[-1]
    eps=F(1,100*k*k)/max(F(1),max(map(abs,x)))
    high=[F(1,2)+eps*t for t in x]
    assert sum(high)>s
    lam=(s-v)/(sum(high)-v)
    d=[(1-lam)*u+lam*w for u,w in zip(low,high)]
    assert sum(d)==s and all(0<x<1 for x in d)
    assert all((d[i]+d[(i+1)%k]>1)==bool(R[i]) for i in range(k))
    gaps=[(1-x)/p for x in d]
    assert sum(gaps)==1
    return gaps
tested=0
for p in range(2,10):
    for k in range(p+1,2*p):
        if k>13:continue
        cnt=Counter()
        for R in product((0,1),repeat=k):
            tested+=1
            g=construct(R,p)
            if g is not None:cnt[sum(R)]+=1
        assert max(cnt)==2*(k-p-1)
        expected=Counter()
        for j in range(k-p):
            C=F(k,k-j)*comb(k-j,j);assert C.denominator==1
            for r in range(j,2*j+1):expected[r]+=int(C)*comb(j,r-j)
        assert cnt==expected
        if p==7: print(k,sum(cnt.values()),dict(sorted(cnt.items())))
print("mask controls",tested)
import random
from math import gcd
from functools import reduce
rng=random.Random(238)
cusp=0
for p in (3,5,7,11):
    for _ in range(100):
        g=rng.randint(1,5)
        E=[0]+[g*(i+p*rng.randrange(0,10)) for i in range(1,p)]
        g=reduce(gcd,E)
        assert len({(e//g)%p for e in E})==p
        total=0
        for c in range(1,p*g):
            if c%p==0:continue
            t=F(c,p*g);order=sorted(E,key=lambda e:e*t%1)
            slope=sum(abs(b-a) for a,b in zip(order,order[1:]+order[:1]))//2
            total+=slope
            for h in (-F(1,4*p*max(E)),F(1,4*p*max(E))):
                z=sorted(e*(t+h)%1 for e in E)
                mass=sum(max(F(0),b-a-F(1,p)) for a,b in zip(z,z[1:]+[z[0]+1]))
                assert mass==slope*abs(h)
                cusp+=1
        assert total==g*sum(abs(b-a) for i,a in enumerate(E) for b in E[i+1:])
print("cusp checks",cusp)

```

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;
ll D;vector<ll> cuts[21];int k;vector<int>E={0};ll best,abest;long long countS=0,ties=0;vector<int> answer;
ll measure(){
  int dif=0;for(int i=0;i<k;i++)for(int j=0;j<i;j++)dif|=1<<(E[i]-E[j]);
  vector<ll> pts={0,D};for(int d=1;d<=20;d++)if(dif>>d&1)pts.insert(pts.end(),cuts[d].begin(),cuts[d].end());
  sort(pts.begin(),pts.end());pts.erase(unique(pts.begin(),pts.end()),pts.end());
  ll ans=0;ll z[13];
  for(int i=1;i<(int)pts.size();i++){
    ll m=pts[i-1]+pts[i];for(int j=0;j<k;j++)z[j]=(m*E[j])%(2*D);
    sort(z,z+k);bool good=7*(2*D+z[0]-z[k-1])<=2*D;
    if(good)for(int j=1;j<k;j++)if(7*(z[j]-z[j-1])>2*D){good=false;break;}
    if(good)ans+=pts[i]-pts[i-1];
  }
  return ans;
}
void rec(int a,int H){
  if(E.size()==k){int g=0;for(int x:E)g=gcd(g,x);if(g!=1)return;countS++;ll n=measure();if(n>best){best=n;answer=E;ties=1;}else if(n==best)ties++;return;}
  for(int i=a;i<=H-(k-(int)E.size())+1;i++){E.push_back(i);rec(i+1,H);E.pop_back();}
}
int main(){
 D=7;for(int i=1;i<=20;i++)D=lcm(D,7LL*i);
 for(int d=1;d<=20;d++)for(int i=0;i<d;i++)for(int t:{0,1,6})cuts[d].push_back((7*i+t)*(D/(7*d)));
 for(k=8;k<=13;k++){
  E.clear();for(int i=0;i<k;i++)E.push_back(i);abest=measure();E={0};best=-1;ties=countS=0;rec(1,18);
  cout<<k<<" tested "<<countS<<" AP "<<abest/gcd(abest,D)<<"/"<<D/gcd(abest,D)<<" max "<<best/gcd(best,D)<<"/"<<D/gcd(best,D)<<" ties "<<ties<<" at ";for(int x:answer)cout<<x<<",";cout<<endl;
 }
}

```
