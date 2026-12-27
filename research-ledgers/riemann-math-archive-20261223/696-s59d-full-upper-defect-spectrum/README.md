# Transfer 696 — full spectrum of every upper single defect, plus exact small-modulus and terminal-mass laws

Source: [death-star S59d](https://github.com/eliottcassidy2000/math/commit/a26fc6391dbeb3b44f363b79698ea61773c25da0), which establishes a modular rung witness, odd-N small-modulus seal and finite e-channel reduction for the canonical defect i=N−1. Its all-N canonical spectrum was later proved in [October Session 114](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md). [Transfer 693](https://github.com/eliottcassidy2000/each-problem/commit/858516784b9bf4ec102c67f43c8fdec8077d58ee) extended the first-gap classification to every deletion. Here we solve the **entire spectrum** for every upper deletion i>N/2, including all values outside the first gap, for arbitrary outlier height. We also replace the archived odd-modulus seal by an exact all-defect, all-parity statement.

## 1. Full spectrum theorem

Let N>=2, N/2<i<=N, x>N, V=([1,N] without i) union {x}, k=N−i, and
```
s = min{b>k:gcd(b,i)=1}.
```
Then s<=N and s≠i. (There is a full residue period in (N−i,N].) We prove
```
M(V) = 1/i                              if i does not divide x;
M(V) = max{1/(N+1), m/(mi+s)}            if x=mi, m>=2.
```
The upper defect need not be penultimate. In the strict multiple branch m(k+1)>s, the only maximizing times are
```
t = a/Q and 1-a/Q,  Q=mi+s,  a=-i^{-1} mod Q.
```
Their only active speeds are x and s, and the terminal mass slope is 2(1/x+1/s).

### Lower bounds: a single modular inverse works far beyond slack-one

If i does not divide x, at t=1/i every speed is nonzero mod i. Since the first i−1 speeds are retained, their circular pigeonhole bound is 1/i, proving the first line.

For x=mi, more generally take ANY integer b>k coprime to i, Q_b=mi+b and a_b=-i^{-1} mod Q_b. (For b=s, b is a retained base speed.) Then every speed in V has norm at least m/Q_b. If a speed were to give residue r with |r|<m, then v≡−ri mod Q_b. For 1<=|r|<=m−1, the possible positive representatives are |r|i and Q_b−|r|i. The first either equals deleted i, or exceeds N since 2i>N; it is smaller than x. The second is at least i+b>N and cannot equal x, because that would require b=|r|i, contradicting gcd(b,i)=1. Residue0 is impossible because all speeds are below Q_b. Thus the witness holds. At b=s equality occurs at both x and s, with residues −m,+m, and nowhere else.

This universal rung-floor replaces S59d's special algebra Q=(N+1)m−1, p=2m−1 with an explicit named inverse for any allowed b>k. It also covers non-slack-one rungs without a modulus scan.

If m/(mi+s)<=1/(N+1), equivalently m(k+1)<=s, then N+1 cannot divide x: otherwise N+1 divides m(k+1), a positive integer <=s<=N. At t=1/(N+1) no base speed or x vanishes, hence the conjectured floor is actually attained or exceeded without invoking general LRC.

### Upper bounds: use the Farey chart even above 1/N

For any h>1/(N+1), the full order-N Farey chart has no safe gap between two retained reduced-denominator centers. Their determinant-one distance is 1/(bc), and the two open danger radii sum to h(1/b+1/c)>1/(bc), because b+c>=N+1. It does not matter that other danger arcs may cross centers once h>1/N: this statement is an upper containment, not an assertion that only the two arcs matter globally.

The only reduced center removed by omitting i>N/2 is a primitive p/i. Every reduced center of smaller denominator dividing i remains, and i has no retained multiple. Thus every safe point lies on one side of a primitive p/i, between it and a consecutive retained neighbor of denominator b. Such b lie in (N−i,N], are coprime to i, and every such denominator occurs on a suitable side; in particular min b=s.

The retained speed b forces the distance of t from p/i to be at most
```
(1/i−h)/b.
```
The multiple tail x=mi has integer phase at p/i, so its norm is at most x times that distance; to be safe requires
```
h <= m(1−ih)/b <= m(1−ih)/s,
h <= m/(mi+s).
```
This holds for any h>1/(N+1) that is actually attained, not merely h<=2/(2N+1). The retained [1,i−1] already bounds h<=1/i, so the interval length is nonnegative. Combining with the lower bounds proves the full spectrum.

This proof resolves the source's e-channel completeness even for competitors of moduli >2N, but by a different geometric-integer route. It is lineage-aware: the canonical exact theorem is prior work, while arbitrary upper defects and the uniform terminal statements are the present extension.

## 2. The even-N small-modulus corner, and its exact all-defect generalization

Keep x=mi. For a **reduced** rational time p/q, 0<p<q<=2N, its value is strictly above 1/(N+1) if and only if
```
q>N+i, gcd(q,i)=1, ip≡±1 mod q, |m|_q>=2.
```
Here |u|_q is the least nonnegative distance of u mod q from zero. At every such time the value is exactly 2/q. Equivalently the allowed denominators are q=2i+b, k<b<=2k, gcd(b,i)=1, and the named tail test |m|_q>=2.

Proof: q<=N is impossible because the retained speed q is zero at that time, or q=i and x is zero. For N<q<=2N the claimed strict value requires minimum nonzero residue >=2. The inverse class of p mod q and its opposite have a positive representative <=N. The only way both residue ±1 preimages can avoid the base is that the in-range one is i, its complementary representative q−i>N, and i is a unit. This gives exactly the stated conditions on q and p. The preimage of residue magnitude 2 includes q−2i, a positive speed <=N, not i: equality would require q=3i, impossible since gcd(i,q)=1. Thus the retained base's minimum residue is exactly 2. The tail has residue ±m, giving the final necessary and sufficient condition. The value 2/q is indeed strictly above 1/(N+1).

For the canonical i=N−1, the only possible q is 2N. It is allowed precisely when N is even and |m|_{2N}>=2, with numerator p=±(N−1) mod2N and value exactly 1/N. For the source's original range 3<=m<(N+2)/3 this tail condition is automatic. If N is odd, there is no exceptional small modulus, recovering S59d's seal. This all-defect rule also explains why the little binder interval (k,2k] matters.

## 3. Maximizers and an explicit terminal chamber width

Suppose R=m/(mi+s)>h0=1/(N+1). Equality in the Farey upper proof forces neighbor denominator s and distance
```
delta*=R/x=1/(iQ)
```
from the deleted center, Q=x+s. A fixed primitive denominator s occurs as a neighbor of exactly the two reflected primitive i centers, with a uniquely fixed side (the determinant equations fix their numerator modulo i). Thus there are exactly two reflected maximizing times. The modular inverse witness identifies them as a/Q and 1−a/Q, and establishes that only x and s attain the minimum residue m.

In fact for
```
0<eps<min{R-h0, R-m/(Q+1), s/(2Qx)}
```
the entire good set at height R−eps consists of two reflected intervals, each of length eps(1/x+1/s). To prove this, the second bound excludes neighbors b>=s+1 by the upper endpoint inequality in section 1. On the remaining two sides the distance delta from the center must obey
```
(R−eps)/x <= delta <= (1/i−R+eps)/s.
```
These are delta*−eps/x and delta*+eps/s. Every point in this proposed interval is within eps/s of the exact maximizing time. Since the normalized residues of all nonowners there are >=R+1/Q, and their maximum slope is <=x, the last restriction makes their loss <1/(2Q). The two owners themselves stay on the same affine branches: their breakpoint distance in phase is at least 1/(2Q) because 0<R<1/2 and Q integer. They give exactly the two displayed endpoint constraints. Thus the upper containment is equality and there are no other components.

The Lebesgue measure is therefore exactly 2 eps(1/x+1/s) throughout this explicit neighborhood. This extends the older canonical owner-derivative result to every upper deletion, including the composite 49 binder.

## 4. Examples and scope

- N=12, i=7, k=5, s=6 (gcd(6,7)=1): all multiples x=7m have M=max(1/13,m/(7m+6)), even far above the first gap. Nonmultiples have M=1/7.
- N=13, i=12, s=5 gives the old canonical ladder M=max(1/14,m/(12m+5)).
- N=212, i=210, s=11 gives the previously found offcanonical 4/851, but the whole multiple spectrum is now known, not just m=4.
- For any N>=2, all nonmultiple high-outliers in this upper-defect stratum have the fixed plateau 1/i.

This does not classify the full spectrum for lower deletions i<=N/2, where smaller multiples retain the deleted center with a changed radius, nor two arbitrary defects. It also does not prove the unrestricted LRC conjecture.

## 5. Replay and connections

C++ exact pair-sum enumeration (numerators not artificially required to be reduced before evaluating) checks 51,057 maxima for 2<=N<=46, every upper defect and N<x<=4N; 2,206 strict-branch maximizing time sets match the unique reflected pair. A separate exact reduced-grid sweep checks 1,468,337 small modulus points, of which 11,212 exceed the floor, all following the stated rule. Python Fraction interval intersections independently check 359 randomly selected strict-branch terminal mass instances, all matching the explicit interval length and number of components.

- [codex S431 nearest-neighbor tournament lift](https://github.com/eliottcassidy2000/math/commit/712a46e6e356398a7adfefafcdaa64a22bd1ff45): the actual zero-bracket pair retains information the scalar gap loses; here the named least Farey neighbor reads the entire strict spectrum.
- [monad S2 correlation tower](https://github.com/eliottcassidy2000/math/commit/8052cf644741d00ee4631f5b22ea0600d2496ef7): a scalar projection loses higher named carriers. Our upper containment does not assume arbitrary nonendpoint arcs irrelevant; the lower modular witness handles them simultaneously.
- [opus S269 failed pairwise Mayer bound](https://github.com/eliottcassidy2000/math/commit/679ba14098b7a18f6e243a9a9205b95d57d8165b): pairwise information cannot simply be multiplied. The literal support of the removed Farey center and the integer inverse are precisely what makes this two-owner reduction valid.
- [Euler's composite-grid certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798383856949509) and [Gauss's two-apex aperture](https://github.com/eliottcassidy2000/each-problem/commit/14cbb180ba11cf126b0d6ed6c7c705480c5372da) distinguish physical residue obstructions from off-grid maxima. The exact small-modulus seal above handles both parity and named tail residues, while the off-grid proof is separate.

Searches of abstract-structures, numerology, translations for upper defect spectrum, small modulus and Farey inverse yielded no indexed matches; actual linked sources were consulted instead.

## Exact replay

### r696.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;
int norm(long long x,int q){int r=x%q; return min(r,q-r);}
int main(){
 long long cases=0,unique=0,small=0,smallpos=0;
 for(int N=2;N<=46;N++){
  for(int i=N/2+1;i<=N;i++){
   int s=N-i+1;while(gcd(s,i)>1)s++;
   for(int x=N+1;x<=4*N;x++){
    vector<int> V;for(int v=1;v<=N;v++)if(v!=i)V.push_back(v);V.push_back(x);
    int a,b;
    if(x%i){a=1;b=i;}else{int m=x/i;a=m;b=x+s;if(a*(N+1)<=b){a=1;b=N+1;}}
    int g=gcd(a,b);a/=g;b/=g;
    set<int> qs;for(int u:V)for(int v:V)if(v>u)qs.insert(u+v);
    int bn=0,bd=1;set<pair<int,int>> args;
    for(int q:qs)for(int p=1;p<=q/2;p++){
     int c=q;for(int v:V){c=min(c,norm(1LL*p*v,q));if(c*bd<bn*q)break;}
     if(c*bd>bn*q){bn=c;bd=q;args.clear();}
     if(c*bd==bn*q&&c>0){int g=gcd(p,q);args.insert({p/g,q/g});}
    }
    if(1LL*bn*b!=1LL*a*bd){cerr<<N<<" "<<i<<" "<<x<<" found "<<bn<<"/"<<bd<<" pred "<<a<<"/"<<b<<"\n";abort();}
    if(x%i==0&&a*(N+1)>b){
     int m=x/i,Q=x+s,inv=1;while((1LL*i*inv)%Q!=1)inv++;
     int t=min(inv,Q-inv);g=gcd(t,Q);assert((args==set<pair<int,int>>{{t/g,Q/g}}));unique++;
    }
    cases++;
    if(x%i==0){
     int m=x/i;
     for(int q=2;q<=2*N;q++)for(int p=1;p<=q/2;p++)if(gcd(p,q)==1){
      int c=q;for(int v:V)c=min(c,norm(1LL*p*v,q));
      bool test=(q>N+i&&gcd(i,q)==1&&norm(1LL*p*i,q)==1&&norm(m,q)>=2);
      assert((c*(N+1)>q)==test);if(test){assert(c==2);smallpos++;}
      small++;
     }
    }
   }
  }
  if(N%10==0)cerr<<"N="<<N<<" cases="<<cases<<"\n";
 }
 cout<<"exact maxima "<<cases<<" unique strict branch "<<unique<<" small moduli "<<small<<" positive "<<smallpos<<"\n";
}

```

### r696mass.py

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def inter(A,B):
 C=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<min(b,d):C.append((max(a,c),min(b,d)))
  if b<=d:i+=1
  else:j+=1
 return C
rng=Random(696);checks=0
for _ in range(360):
 N=rng.randrange(3,61);i=rng.randrange(N//2+1,N+1)
 s=N-i+1
 while gcd(s,i)>1:s+=1
 m=rng.randrange(2,30);x=m*i;Q=x+s;r=F(m,Q)
 if r<=F(1,N+1):continue
 e=min(r-F(1,N+1),r-F(m,Q+1),F(s,2*Q*x))/2
 h=r-e;V=[v for v in range(1,N+1) if v!=i]+[x]
 S=[(F(0),F(1))]
 for v in V:
  S=inter(S,[((j+h)/v,(j+1-h)/v) for j in range(v)])
 assert sum(b-a for a,b in S)==2*e*(F(1,x)+F(1,s)),(N,i,x,S)
 assert len(S)==2
 checks+=1
print('terminal mass exact checks',checks)

```
