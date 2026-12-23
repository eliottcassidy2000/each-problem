# Strict interval receivers with primitive denominators: exact deep-well cutoff and minimum banks

Rotation index 3592, [klein S242 / LRCMeasureTransfer.lean](https://github.com/eliottcassidy2000/math/commit/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85). Credit the historical formalization: a strictly certified closed rational interval inside the open safe band gives grid witnesses at every q larger than its reciprocal length. The archived deep-well certificate gave q≥425. Here we derive a stronger integer transfer for **reduced fractions** (not required by the ordinary LRC witness), and close the exact strict and primitive ruler thresholds and minimum component certificate banks for the deep well. The following is an integer/rational replay, not a claimed new Lean compile.

## 1. Primitive-grid transfer with a uniform Euler cutoff

Let U be a finite disjoint union of K open intervals inside (0,1), total length μ. Write L(q) for the number of c/q in U, 1≤c<q, and R(q) only those with gcd(c,q)=1. Since open interval (a,b) contains exactly ceil(qb)−floor(qa)−1 grid points, its discrepancy from q(b−a) has magnitude ≤1. Divisor inversion gives

    R(q)=Σ_{d|q} μ_Mob(d) L(q/d),
    |R(q)−φ(q)μ|≤K 2^ω(q).

Here μ_Mob is the Möbius function. No primality assumption. For a single strict interval width ℓ, any q with ℓφ(q)>2^ω(q) is guaranteed to have a primitive witness inside it. This is a simple additional arithmetic receiver beyond the source's unrestricted grid transplant.

A universal elementary bound makes the check finite:

    φ(q)/2^ω(q) ≥ sqrt(q/30).

Indeed after dividing by sqrt(q), each prime power p^e contributes p^(e/2)(1−1/p)/2, increasing with e. At e=1 it is ≥1 for p≥7; the product of the three potentially smaller factors at 2,3,5 is exactly 1/sqrt(30). Omitting any of them only increases this lower bound. Equality at q=30. Thus every q>30/ℓ² has a reduced witness in ANY open interval of length ℓ. For general U use q>30(K/μ)². This is a sufficient finite bound, not claimed sharp; it converts the infinite primitive-denominator question to an exact integer audit without assuming a Jacobsthal estimate.

The unrestricted and primitive criteria are distinct: one may have many grid points yet none primitive. For a finite bank of safe intervals it suffices to retain one widest interval for the Euler tail plus a finite named bank for exceptional q.

## 2. Deep-well exact result

Take S={1,…,12,182}. The strict safe set is the open version of the 24 nondegenerate safe components of total measure 4637/194040. The widest component is (183/2548,15/196), length 3/637, and its reflection (all other components shorter). The following cutoffs are exact:

* **ordinary closed** last dead q=195 (earlier S234 replay).
* **strict** last dead q=196, hence every q≥197 is strictly live.
* **strict AND primitive** last dead q=480, hence every q≥481 has a strictly live fraction of full reduced denominator q.

The strict cutoff comes from scanning q≤212 exactly and the widest interval guaranty thereafter. At 196 there are no strict points; at 197 only 15/197 and its reflection. At 480 the twelve strict numerators are 35,36,111,148,185,222,258,295,332,369,444,445, all nonunits. At 481 all six strict points (35,36,223,258,445,446) are units.

Primitive audit: using ℓ=3/637, the general Euler cutoff covers all q≥1,352,564. A totient/omega sieve through that bound certifies 1,349,201 moduli by the widest component alone; only 3,363 need an actual primitive search. The greatest q failing the sufficient Euler inequality is 66,990. Exact searches among those 3,363 give last dead 480. All tests are integer, including strict endpoint comparisons.

## 3. Minimal physical interval certificate banks

A certificate interval must lie wholly and strictly within one component, as in archived SafeIvStrict. Reflected components serve exactly the same q (also primitive q) by c↦q−c, so regard mirror pairs as equivalent for bank cardinality. Number the left representatives by descending length, starting at 0:

| index | open component |
|--:|---|
|0|(183/2548,15/196)|
|1|(1177/2548,13/28)|
|2|(785/2548,13/42)|
|3|(589/2548,13/56)|
|4|(981/2548,27/70)|
|5|(393/2548,13/84)|
|6|(15/98,391/2548)|
|7|(43/112,979/2548)|
|8|(29/126,587/2548)|
|9|(43/140,783/2548)|
|10|(71/154,1175/2548)|
|11|(197/2548,13/168)|

### Strict bank, optimal two intervals

A single longest-component certificate can guarantee all q≥213, instead of the source's 425. The minimum common denominator D allowing a strict closed subinterval with width >1/213 is exactly **2339**, x=168,y=179. For any D the best possible endpoints within the longest component are x=floor(aD)+1,y=ceil(bD)−1, so checking D<2339 is exhaustive. No other component has length >1/213. Its SafeIvStrict witnesses j are zero at speeds 1..12 and 13 at speed182.

For exact Q=197, use the above certificate and the second certificate [2310/5000,2321/5000] inside component 1. Its j-vector is (0,0,1,1,2,2,3,3,4,4,5,5,84). The first cert covers all q=197..212 except209; the second contains 97/209. All q≥213 follow by source's interval transfer. Minimum two: q197 forces widest component 0 or reflection, while q209 has no strict numerator there. This makes a full rational certificate bank with two explicit rows.

### Primitive bank, optimal five intervals

Beyond 480 the widest component misses exactly 22 primitive q:

483,516,520,522,528,534,600,606,610,612,658,672,684,690,740,750,760,768,858,870,1160,1260.

The list is exhaustive through 66990 and the Euler criterion handles everything larger. Components 1,2,3,4 jointly hit every one of those missed q. Five is necessary, not just sufficient: q484 forces component0, q520 forces1, q600 forces3, q760 forces4, q483 forces one of2 and6. These disjoint named obligations give a five-component lower bound even if arbitrary many certificate endpoints are considered. Hence components 0..4 form an optimal primitive bank.

To turn these open components into genuine strict closed rational certificates (rather than merely claiming an open interval), use the inset lemma. If endpoints have reduced denominator ≤D₀, each q≤T strict grid point is at distance at least 1/(D₀T) from either endpoint, since cross-multiplication is a nonzero integer. Insetting by ε=1/(2D₀T) preserves EVERY such grid point. Take T=floor(30/(ℓ/2)²)+1=5,410,254 and D₀=2548 for these five components, so ε=1/27,570,654,384. Inset each by this amount. The widest still has length >ℓ/2, so the Euler lemma guarantees every q≥T. The finite bank coverage is preserved for q≤T. Each shrunken interval satisfies the source's integer SafeIvStrict inequalities (independently replayed). Thus this is an actual five-row certificate bank with rational data, not just an optimal abstract set cover.

## 4. Three archive connections and peer mark

* [Certificate polarity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/certificate-polarity/README.md): five mutually disjoint necessary modulus obligations are lower-bound witnesses, not merely evidence from a failed greedy search. This is an exact tiny set-cover certificate, not arbitrary PH complexity.
* [Tight-tail Jacobsthal window](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s56-jacobsthal-interval-to-primorial-minimum.md): nonunit endpoint obstructions matter even when grid mass is positive. Here the Euler–Möbius receiver prices the full reduced denominator rather than simply having a rational point.
* [480 cap Smith factor and Luminet chambers](https://github.com/eliottcassidy2000/numerology/blob/main/480/hardy-cap-receiver-and-luminet-chambers.md): our last primitive dead modulus is 480, a new numerical echo of the unrelated factorial receiver and dodecahedral arrangement count; no theorem identifies them.
* [Peer Opus S279 reflected shifted-grid defect](https://github.com/eliottcassidy2000/each-problem/commit/6a8fe980b694da6c477535f0cda37871a22be8a2): reflected grids need the correct named offset. In the unshifted primitive grid reflection c↦q−c preserves gcd exactly, so merging reflectors here is justified; it is not justified for arbitrary shifted grids.

## Reproduction

First run the Python script, which generates the integer endpoint header for the C++ sieve; then compile/run the C++ script. All interval and bank arithmetic exact. No source repository modifications or Lean build claimed.

```python
from fractions import Fraction as F
from math import lcm,gcd,ceil
from itertools import combinations
S=list(range(1,13))+[182]
def safe_parts(S):
    pts=sorted({F(0),F(1)}|{F(14*j+c,14*v) for v in S for j in range(v) for c in (1,13)})
    return [(a,b) for a,b in zip(pts,pts[1:]) if all(F(1,14)<v*(a+b)/2%1<F(13,14) for v in S)]
A=safe_parts(S)
# A strict safe interval cannot have another speed's band boundary inside it
assert all(a<b for a,b in A)
print("component count",len(A),"measure",sum(b-a for a,b in A))
A.sort(key=lambda ab:ab[1]-ab[0],reverse=True)
a,b=A[0];ell=b-a;print('longest',a,b,ell)
Q=1//ell+1
for D in range(1,200000):
    x=(a*D).__floor__()+1;y=(b*D).__ceil__()-1
    if Q*(y-x)>D:
        print('minimal D for Q',Q,D,x,y);break
assert all(not (Q*((b*d).__ceil__()-1-((a*d).__floor__()+1))>d) for d in range(1,D))
def valid(c,q):return all(q<14*(v*c%q)<13*q for v in S)
def grids(a,b,q,primitive=False):
    return [c for c in range((q*a).__floor__()+1,(q*b).__ceil__()) if not primitive or gcd(c,q)==1]
def live(q,primitive=False):
    return any(grids(a,b,q,primitive) for a,b in A)
assert all(live(q)==any(valid(c,q) for c in range(1,q)) for q in range(1,501))
strict_dead=max(q for q in range(1,Q) if not live(q))
print('last strict dead',strict_dead)
# Minimum physical interval bank for all q>= strict_dead+1.
# Must contain at least one component; finite obligation interval up to global widest cutoff.
# For any subset not including a longest component, use its own max length cutoff.
# First search for one or two component banks; all possible components reflected in pairs.
AA=[ab for ab in A if ab[0]<F(1,2)]
def bank_ok(B,first,primitive=False):
    if not B:return False
    cap=1//max(b-a for a,b in B)+1
    return all(any(grids(a,b,q,primitive) for a,b in B) for q in range(first,cap))
for k in range(1,len(AA)+1):
    good=[B for B in combinations(AA,k) if bank_ok(B,strict_dead+1)]
    if good:
        print('minimum strict bank',k,len(good),good[0]);break
# write arrays for C++ integer exact primitive sweep.
L=30//(ell*ell)+1
with open('/tmp/riemann_s242_intervals.h','w') as f:
    f.write('long long bound='+str(L)+';\n')
    f.write('vector<array<long long,4>> A={'+','.join('{'+','.join(map(str,(a.numerator,a.denominator,b.numerator,b.denominator)))+'}' for a,b in AA)+'};\n')
print('primitive proof bound',L)
Hcuts=(484,520,600,760,483)
def hit(a,b,q):
    return any(gcd(c,q)==1 for c in range((q*a).__floor__()+1,(q*b).__ceil__()))
obs=[[i for i,ab in enumerate(AA) if hit(*ab,q)] for q in Hcuts]
assert obs==[[0],[1],[3],[4],[2,6]]
miss=[q for q in range(481,66991) if not hit(*AA[0],q)]
assert len(miss)==22 and all(any(hit(*AA[i],q) for i in range(1,5)) for q in miss)
print('primitive bank forced',obs,'widest missed',miss)
assert not any(valid(c,480) and gcd(c,480)==1 for c in range(1,480))
assert any(valid(c,481) and gcd(c,481)==1 for c in range(1,481))
# strict certificate endpoints, not maximal open components.
certs=[(F(168,2339),F(179,2339)),(F(2310,5000),F(2321,5000))]
for a,b in certs:
    D=lcm(a.denominator,b.denominator);x=int(a*D);y=int(b*D);js=[int(v*a) for v in S]
    assert all(D<14*(v*x-j*D) and 14*(v*y-j*D)<13*D for v,j in zip(S,js))
assert all(any((q*a).__ceil__()<=(q*b).__floor__() for a,b in certs) for q in range(197,213))
T=30//((ell/2)**2)+1;D0=max(x.denominator for ab in AA[:5] for x in ab);eps=F(1,2*D0*T)
assert ell-2*eps>ell/2
for a,b in AA[:5]:
    x,y=a+eps,b-eps
    D=lcm(x.denominator,y.denominator);X=int(x*D);Y=int(y*D);js=[int(v*x) for v in S]
    assert all(D<14*(v*X-j*D) and 14*(v*Y-j*D)<13*D for v,j in zip(S,js))
print('primitive inset bank',T,D0,eps)

```

```cpp
#include <bits/stdc++.h>
using namespace std;
#include "/tmp/riemann_s242_intervals.h"
bool hit(long long q,const array<long long,4>&x){
  long long l=q*x[0]/x[1]+1,r=(q*x[2]-1)/x[3]; // maximum integer c<qb
  for(long long c=l;c<=r;c++)if(gcd(c,q)==1)return true;return false;
}
int main(){
 vector<int> phi(bound+1),pow2(bound+1,1);
 iota(phi.begin(),phi.end(),0);
 for(int p=2;p<=bound;p++)if(phi[p]==p)for(int j=p;j<=bound;j+=p){phi[j]-=phi[j]/p;pow2[j]*=2;}
 long long last=0,critlast=0,tests=0,forced=0;
 for(long long q=1;q<=bound;q++){
   if(3LL*phi[q]>637LL*pow2[q]){forced++;continue;} // single widest interval
   tests++;critlast=q;
   bool ok=false;for(auto &x:A)if(hit(q,x)){ok=true;break;}
   if(!ok)last=q;
 }
 cout<<"bound="<<bound<<" final not certified by Euler criterion="<<critlast<<" tested="<<tests<<" last dead primitive="<<last<<" forced="<<forced<<endl;
}

```
