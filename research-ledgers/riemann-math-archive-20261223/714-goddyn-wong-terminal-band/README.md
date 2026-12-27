# Transfer 714 — exact Goddyn–Wong terminal equivalence band, with two different first-disagreement clocks

Source [S128c86](https://github.com/eliottcassidy2000/math/commit/5c256b0e44e698bd8914f0549fa1bd4a85b3158a) notes the sampled Goddyn–Wong periodicity and the K-ladder. [Transfer 706](https://github.com/eliottcassidy2000/each-problem/commit/1a5a5e7df54ad5b19854e00058536f6d22598c08) already proves the all-height maximum for the aligned F_D(N) family; [Transfer 704](https://github.com/eliottcassidy2000/each-problem/commit/1508d7b740992aaba9b0a9b629325c7b341efc8c) covers the K-ladder. Do not duplicate either result. Here classify the ENTIRE highest common good region of the AP and aligned tie, not just their equality of maxima.

Take L=N-1>=2, A={1,...,L+1}, F={1,...,L-1,L+1,DL}; D>=2. Let s be the smallest prime not dividing L. Assume s>=2D (the floor branch of Transfer 706; D>=2 makes 2D composite, so s>2D). Then L is divisible by all primes <s, s>=5 and L>=6. Put Q=L+2, H=1/Q, X=DL and f_V(t)=min_{v in V}||vt||.

The earlier theorem gives M(A)=M(F)=H. In particular D=2 ties precisely for L divisible by 6, the archived N≡1 mod6 pattern, now all-height. Define two different directional first-disagreement heights:

    sup{f_F(t): f_F(t)>f_A(t)} = D/(DL+s) = H_+
    sup{f_A(t): f_A(t)>f_F(t)} = 1/(L+s) = H_-.

The first supremum is attained, at exactly one reflected pair; the second is not attained. Since H_+>H_-, the sharp highest band of equal good sets is

    {t:f_F(t)>=h} = {t:f_A(t)>=h} for EVERY h>H_+,
    and the sets differ at h=H_+.

In particular the maximum-time sets are literally identical: the unit grid p/Q. The band width is (s-2D)/[(L+2)(DL+s)]. D=1 is the trivial AP and has no disagreement.

## 1. F-only side

At a point f_F=h>f_A, the absent speed L is bad: ||Lt||<h. Let t=p/L-δ by reflection, 0<=δ<h/L and p/L the nearest tooth. If p/L were nonreduced, a smaller speed L/gcd(p,L) would also fail, impossible. So p is a unit mod L. Its left owner v=p^-1 mod L satisfies

    h <= 1/L-v δ,  h <= DL δ.

The first inequality is a literal bound from that speed (vδ<1/L); the second from the tail. If v>=2 then v>=s, hence h<=D/(DL+s). For v=1 (p=1), replace the owner by speed L+1: its phase is 1/L-(L+1)δ>0 since h<=H. It must be >=h. This gives h<=D/(DL+L+1)<H_+.

Equality therefore forces v=s and δ=1/[L(DL+s)]. Set p=s^-1 mod L, and k=(sp-1)/L. The witness is

    t=(pD+k)/(DL+s), or its reflection.

It is reduced, as previously shown in Transfer 706. The prefix achieves h exactly on that side of the Farey mediant p/L; its displacement is inside the Farey cell because δ<1/[L(L-1)]. Speed L+1 has phase between (p-1)/L and p/L (p>=2 and DL+s>L+1), hence passes; the tail realizes h, while the omitted speed has height h/D<h. Thus H_+ is attained, uniquely modulo reflection.

## 2. AP-only side

Suppose f_A=h>f_F, so ||Xt||<h. An order-(L+1) Farey pair has denominator sum R>=L+2 and peak p/R. Its prefix clearance in the left half is exactly 1/R-vδ where v is the left owner, inverse of p mod R (the right half is covered by reflecting). If h>=1/(L+s), only R<=L+s can contribute.

If R=L+s, the peak itself is the only such point. Both D and L are coprime to R: gcd(L,s)=1, every prime divisor of D is <s and divides L. Hence Xp mod R is nonzero and the tail is good. Thus no strict AP-only point at that peak.

Otherwise put d=R-L in [2,s-1]. Some prime divisor of d divides both L and R, hence gcd(X,R)>=2. Also Dd<R (proved below), so the tail residue u=Xp mod R is nonzero and satisfies 2<=u<=R-2. Moving left from the peak, a tail failure cannot occur before δ>(u/R-h)/X. The simultaneous inequalities imply

    h < (X-vu)/(R(X-v)) = (D-j)/(X-v),
    j=(vu+Dd)/R, a positive integer.

(The residue relation is vu≡X≡-Dd mod R.) Only j<D can give a positive bound. Because u>=2, v<jR/2<j(L+s)/2. If L>=(2D-1)s, then Ds<=(L+s)/2. Consequently

    v < j(L+s)/2 <= j(L+s)-Ds,

which proves (D-j)/(X-v)<=1/(L+s), a contradiction. The same large-L inequality gives Dd<R.

Why the mild large-L restriction is automatic except three cases: for s>=11, L is at least the primorial of primes below s, which is >=s². Base 11 gives 210>=121; when passing from a prime s to the next prime r<2s (Bertrand), the primorial is multiplied by s, and s³>r². Since 2D<s the required inequality follows. For s=5, D=2 and L is a multiple of 6: only L=6,12 are below the bound. For s=7, D=2 or 3, L is a multiple of 30: only (L,D)=(30,3) is below it.

For the three exceptional cases, directly evaluate the displayed rational bound over R=L+2,...,L+s-1 and allowed units v∈[R-L-1,L+1]. All u>=2; the maximum bounds respectively are 1/11, 1/19, 2/77, each <=1/(L+s). This is a tiny exact certificate, not an extrapolation.

To attain the supremum as a limit, choose R=L+s and p the inverse of X modulo R. At t=p/R the AP value is exactly 1/R: the residue ±1 owner has one representative <=R/2<=L+1. The tail is also exactly at 1/R. Move the time infinitesimally toward the nearest tail integer. The tail drops with slope X>L+1, strictly faster than the largest possible absolute AP slope. Thus AP-only times approach 1/R arbitrarily closely. The preceding strict-bound argument proves none is exactly at that height.

## 3. Consequences and literal numerical echoes

For the canonical thirteen-speed tie, L=12,D=2,s=5, these heights are

    H=1/14, H_+=2/29, H_-=1/17.
    H-H_+=1/406.

The old 2/29 prime certificate and 1/406 last-mile interval reappear here for a different, *exactly specified* reason: the absent-speed lobe first opens at 12/29 and 17/29. This is not a proof of the unrestricted last-mile conjecture. For every h in (2/29,1/14] the AP and Goddyn–Wong good sets are identical.

At h above max(H_+,1/(Q+1)), the AP Farey tents of sum Q alone contribute. Each unit's left/right slopes are v,Q-v for v=p^-1, so the common near-terminal measure is exactly

    2(H-h) Σ_{v unit mod Q,1<=v<Q} 1/v.

As s,D vary, the width can become arbitrarily small relative to H, even though the complete maximizing set stays unchanged. The smallest nontrivial owner s is the actual first defective-clock label.

Peer [primitive AP stranger bank](https://github.com/eliottcassidy2000/each-problem/commit/d0e93d95240951e1a28f1055971062622472bcb0): since the maximizing time sets are equal, **every scaled aligned-floor tie and equally scaled AP have precisely the same height-preserving arbitrary added speed banks**. More explicitly their maximizing times after scaling by a are (p+Qk)/(aQ), p unit modQ, 0<=k<a. For a single added speed r not divisible by a, its phases along each fixed-p lift bank have a/gcd(a,r)>=2 equally spaced values; one is at folded distance >=1/4>=H. If r is divisible by a, the test at any unit p is simply aQ not dividing r. Thus a single stranger preserves H iff aQ does not divide r, for either base. The peer's multi-stranger capacity bound transfers verbatim; the exact joint bad masks can also be read on the same grid. This is stronger than equality of maxima but still only at the named floor, not arbitrary target heights.

## 4. Three fresh archive lenses and exact replay

* [S68 metric zoo](https://github.com/eliottcassidy2000/math/commit/0cca509f0e5b69af74f44593ff4d04d925784326) distinguishes threshold detectors from congruence types; here s tests the first missing-prime cutoff while the actual lobe clock tracks the denominator. No claimed modular-curve equivalence.
* [S83 hidden C3 binding orbit](https://github.com/eliottcassidy2000/math/commit/0b46ffc39f098eaf9009e3b1f2182a97fb6941b5) retains the literal unit-grid orbit; this result certifies its whole equal neighborhood up to the first defective clock rather than assuming an orbit determines all surrounding phases.
* [S237 rib crossover](https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4) distinguishes up and down transitions rather than one undirected flip score; the two directed height-disagreement bounds H_+,H_- likewise differ even when the extremal scalar is equal.

Searches primorial (abstract-structures), Goddyn (numerology), Farey (translations) returned no indexed hits. Read the actual archived strategy source and the earlier exact family result. Independent exact replay: all 15 tie boards through L=80,D>=2, 96,532 affine cells. Candidate endpoints are every rational of denominator <=2X, which includes all breakpoints and crossings of every individual signed tent of the union of speeds. Each open interval has constant comparison sign, with affine heights, so evaluating endpoints and one interior midpoint gives the two exact suprema. This is independent of the Farey proof.

```cpp
#include <bits/stdc++.h>
using namespace std;
struct R{long long a,b;R(long long u=0,long long v=1){auto g=gcd(u,v);a=u/g;b=v/g;}};
bool operator<(R x,R y){return x.a*y.b<y.a*x.b;}bool operator==(R x,R y){return x.a*y.b==y.a*x.b;}
R mid(R x,R y){return R(x.a*y.b+y.a*x.b,2*x.b*y.b);}
long long clear(R t,const vector<int>&V){long long z=t.b;for(int v:V){long long r=v*t.a%t.b;z=min(z,min(r,t.b-r));}return z;}
int main(){long long checks=0,boards=0;
 for(int L=6;L<=80;L++){
 int s=2;while(gcd(s,L)!=1)s++;
 for(int D=2;2*D<s;D++){
 int X=D*L;
 vector<int>A,V;for(int v=1;v<=L+1;v++){A.push_back(v);if(v!=L)V.push_back(v);}V.push_back(X);
 vector<R> t{R(0,1),R(1,2)};
 for(int q=3;q<=2*X;q++)for(int p=1;2*p<q;p++)if(gcd(p,q)==1)t.emplace_back(p,q);
 sort(t.begin(),t.end());R up,down;
 vector<long long> va,vv;for(auto u:t){va.push_back(clear(u,A));vv.push_back(clear(u,V));}
 for(int i=1;i<(int)t.size();i++){
 R u=mid(t[i-1],t[i]);auto a=clear(u,A),v=clear(u,V);
 if(a>v){up=max(up,R(va[i-1],t[i-1].b));up=max(up,R(va[i],t[i].b));}
 if(v>a){down=max(down,R(vv[i-1],t[i-1].b));down=max(down,R(vv[i],t[i].b));}
 checks++;
 }
 if(!(up==R(1,L+s))||!(down==R(D,D*L+s))){cerr<<"FAIL "<<L<<" "<<D<<" "<<up.a<<"/"<<up.b<<" "<<down.a<<"/"<<down.b<<endl;return 1;}
 boards++;
 }}
 cout<<boards<<" boards "<<checks<<" exact affine cells"<<endl;
}
```
