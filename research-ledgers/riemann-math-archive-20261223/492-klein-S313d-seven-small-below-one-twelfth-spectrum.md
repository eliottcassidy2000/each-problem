# Transfer 492 — full low spectrum through the 1/12 boundary on seven-small twelve-speed sets

Source: [Klein S313d / THM-1004](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f). It establishes one-replacement rigidity at 2/25 and presents the ray {1,...,11,12k}. Transfer 491 established the whole open first gap on the stratum retaining at least seven of {1,...,12}. Here the threshold rises to 1/12. The crucial extra state is a **finite nonempty set of isolated good times**, not an empty interval list. Throwing this register away merges equality with strict inequality and hides the sole infinite family.

## Result

For twelve distinct positive integer speeds A containing at least seven of {1,...,12}, write M(A)=max_t min_v ||vt||. The complete list with M(A)<1/12 is:

- the AP {1,...,12}, M=1/13;
- {1,...,11,12k} for every integer k>=2, M=k/(12k+1);
- {1,2,3,5,7,8,9,10,11,12,17,19}, M=2/25;
- {1,...,9,11,20,36}, M=3/37.

The complete equality list M(A)=1/12 consists of the single infinite family {1,...,11,w}, w>12 not divisible by 12, and **44 finite exceptions**, of which the numbers at Hamming radii 1,2,3,4,5 from the AP are respectively 1,17,11,3,12. All finite exceptions are listed with their named maximizers in the output below. Here a radius counts replaced elements rather than symmetric difference size. Six even-heavy equality examples have the literal form 2{1,...,11} plus one odd member of {1,3,5,7,9,11}.

Thus the earlier 2/25 result is confirmed and the entire subsequent infinite approach to 1/12 is identified on this stratum. An arbitrary twelve-speed set need not contain seven such small speeds, even after gcd-normalization; no unrestricted gap result follows.

## Exact threshold method with a point bank

For 0<h<1/2, define the closed good set for a prefix B as G_B={t in [0,1/2]: ||vt||>=h for every v in B}. It is a finite union of closed intervals, with degenerate intervals retained. Its update on adding an integer w is intersection with the union of [(k+h)/w,(k+1-h)/w] for integral k. By continuity and reflection, G_A empty iff M(A)<h, a nonempty finite G_A iff M(A)=h, and a positive-width G_A iff M(A)>h. No plateau of positive length at a positive height below 1/2 is possible: on a sufficiently small interval every one of the finitely many distance functions is affine with nonzero slope, so their minimum cannot be constant on an interval.

The [Transfer 491](https://github.com/eliottcassidy2000/each-problem/commit/62eceb7818c1e2d1cf6300c818f00fee9f58ef48) occupancy proof supplies a finite upper bound for the next speed whenever G_B has a positive-width component and r remaining speeds must make M<=h. Indeed all interior points except possible isolated equality times must be covered by their closed bad teeth ||v t||<=h; this is enough for the measure argument. Write alpha=2h, longest component width L, K=floor((r-1)alpha/(1-r alpha)) for r alpha<1. The smallest remaining speed is at most

```
 floor(r alpha (K+1)/L).
```

If G_B instead consists of finitely many rational points, **every** continuation has M<=h, and strictness reduces to the exact set of points killed by at least one additional runner (distance strictly below h). This is a finite residue-mask test modulo the lcm of the denominators, not a cap on the remaining speed. If G_B is already empty then all continuations have M<h. These are three distinct terminal states: interval, point bank, empty bank.

At h=1/12 and r<=5, the occupancy inequality has strictly positive slack. Enumerate every missing subset D of {1,...,12} of size r, start with its complement and append increasing speeds >=13 under the proved finite cap at every positive-width state. There is exactly one nonterminal state with a finite nonempty point bank and no early empty state. It is r=1, missing {12}, prefix {1,...,11}, and its point bank on the half-circle is {1/12,5/12}. Both points have unit numerators modulo 12. For w>12, neither is killed unless 12 divides w, in which case both are killed. This completely solves the unbounded part of the threshold enumeration.

All other outputs are finite. The code's 4,904,702 exact prefix choices include the 44 equality cards and the two strict sporadic cards. An independent pair-sum maximizer scan verifies the rational heights of all 46 finite cards. The AP is immediate by the pigeonhole bound on 13 points and t=1/13.

## The whole AP ray has a closed formula, in every size

For N>=2 consider B={1,...,N-1}, add w=Nk, k>=2. In a Farey cell (a/i,b/j) of order N-1, set u=it-a>=0, v=b-jt>=0. The retained minimum is exactly min(u,v). To see the lower bound, expand any integer pair (numerator, positive denominator <=N-1) in the unimodular endpoint basis. Two positive coefficients would make the denominator at least i+j>=N; two nonpositive coefficients cannot give a positive denominator. The remaining possibilities either give an axis multiple or have opposite signs, so the absolute error is at least min(u,v). The endpoints attain that minimum, and the value at their crossing is 1/(i+j).

Only cells with i+j=N can have B-margin strictly greater than 1/(N+1). Their peak is at the mediant c/N. At distance d from this peak on either side, the relevant B-margin is 1/N-sd, where s is the corresponding endpoint denominator, at least 1. The added speed has margin at most Nk d, since Nk*c/N is integral. Therefore on every such cell the combined margin is at most k/(Nk+s)<=k/(Nk+1). This value is larger than 1/(N+1) for k>=2, so all other cells can be discarded.

On the left of the peak t=1/N, the endpoint denominator on the increasing side is 1. Take t=k/(Nk+1) in (0,1/N], which belongs to the first Farey cell. Then d=1/[N(Nk+1)], both binding distances equal k/(Nk+1), and the added distance is less than 1/2. Thus the bound is attained.

For N=12, if w is not divisible by 12, t=1/12 already gives 1/12 to the entire set, and the first eleven speeds cannot exceed 1/12. This proves both sides of the sole infinite family without cutoff. The reduction of a *margin* fraction does not generally reduce the denominator of its achieving *time*: for example even the primitive equality board {1,...,10,12,22} has maximizer 11/24 and none with denominator 12. The same caution applies to the archived deduction from M=1/13: reduced value denominator 13 need not imply that every maximizing time has denominator 13 (dilation 2{1,...,12}, with t=1/26, suffices). This is a notation correction, not an objection to the established Hamming-1 inequality.

## Exact replay and marked outputs

Save as gap.cpp, compile with g++ -O3 gap.cpp -o gap, run for r in 1 2 3 4 5; do ./gap $r; done. "equal" means a nonempty finite maximizer bank at M=1/12, "sol" means M<1/12, and the "point" row is the special infinite ray. Reflection supplies the other half of every listed point bank. The printed triples are maximum next cap, prefix count, extension count.

```text
equal r 0 missing 11 added 22 points 11/24
point r 1 missing 12 added points 1/12 5/12
R 1 stats [36,11,81]  sol 0 point 1 earlyempty 0
sol r 0 missing 4 6 added 17 19 points
equal r 0 missing 2 12 added 15 21 points 1/12 5/12 17/36
equal r 0 missing 4 12 added 17 19 points 1/12 5/12
equal r 0 missing 4 12 added 30 42 points 1/12 17/72 19/72 5/12
equal r 0 missing 10 12 added 13 20 points 1/12 5/12
equal r 0 missing 10 12 added 13 30 points 1/12 5/12
equal r 0 missing 10 12 added 20 23 points 1/12 5/12
equal r 0 missing 10 12 added 20 33 points 1/12 11/36 5/12
sol r 0 missing 10 12 added 20 36 points
equal r 0 missing 10 12 added 20 46 points 1/12 5/12
equal r 0 missing 10 12 added 20 59 points 1/12 5/12
equal r 0 missing 10 12 added 20 69 points 1/12 11/36 5/12
equal r 0 missing 10 12 added 20 82 points 1/12 5/12
equal r 0 missing 10 12 added 20 105 points 1/12 11/36 5/12
equal r 0 missing 10 12 added 23 30 points 1/12 5/12
equal r 0 missing 10 12 added 30 33 points 1/12 11/36 5/12
equal r 0 missing 10 12 added 30 46 points 1/12 5/12
equal r 0 missing 11 12 added 22 23 points 1/12 5/12 11/24
equal r 0 missing 11 12 added 22 35 points 1/12 5/12
R 2 stats [53,66,659] [120,659,1462]  sol 2 point 0 earlyempty 0
equal r 0 missing 2 8 12 added 15 16 21 points 1/12 5/12 17/36
equal r 0 missing 4 10 12 added 13 30 42 points 1/12 19/72 5/12
equal r 0 missing 4 10 12 added 17 23 30 points 1/12 5/12
equal r 0 missing 4 10 12 added 21 23 30 points 1/12 5/12
equal r 0 missing 4 10 12 added 23 30 42 points 1/12 17/72 5/12
equal r 0 missing 4 10 12 added 30 33 42 points 1/12 17/72 19/72 11/36 5/12
equal r 0 missing 4 10 12 added 30 34 46 points 1/12 5/12
equal r 0 missing 4 10 12 added 30 38 46 points 1/12 5/12
equal r 0 missing 4 10 12 added 30 42 46 points 1/12 17/72 19/72 5/12
equal r 0 missing 4 10 12 added 30 46 76 points 1/12 5/12
equal r 0 missing 4 10 12 added 30 46 114 points 1/12 17/72 19/72 5/12
R 3 stats [61,220,2167] [96,2167,9854] [138,9854,8266]  sol 0 point 0 earlyempty 0
equal r 0 missing 3 4 10 12 added 13 17 19 20 points 1/12 5/12
equal r 0 missing 4 10 11 12 added 21 22 23 30 points 1/12 5/12 11/24
equal r 0 missing 4 10 11 12 added 22 23 30 42 points 1/12 7/72 17/72 5/12 11/24
R 4 stats [120,495,15836] [97,15836,36120] [106,36120,91773] [120,91773,33785]  sol 0 point 0 earlyempty 0
equal r 0 missing 1 3 5 7 9 added 14 16 18 20 22 points 1/24 5/24 7/24
equal r 0 missing 1 3 5 7 11 added 14 16 18 20 22 points 1/24 5/24 7/24 11/24
equal r 0 missing 1 3 5 9 11 added 14 16 18 20 22 points 1/24 5/24 11/24
equal r 0 missing 1 3 7 9 11 added 14 16 18 20 22 points 1/24 7/24 11/24
equal r 0 missing 1 5 7 9 11 added 14 16 18 20 22 points 1/24 5/24 7/24 11/24
equal r 0 missing 3 5 7 9 11 added 14 16 18 20 22 points 5/24 7/24 11/24
equal r 0 missing 2 3 5 8 12 added 13 16 17 19 23 points 1/12 5/12
equal r 0 missing 2 3 5 8 12 added 13 16 17 19 46 points 1/12 5/12
equal r 0 missing 2 3 5 8 12 added 13 16 17 19 69 points 1/12 5/12
equal r 0 missing 2 3 5 8 12 added 13 16 17 19 92 points 1/12 5/12 23/48
equal r 0 missing 2 3 8 10 12 added 13 16 17 40 69 points 1/12 5/12
equal r 0 missing 2 6 9 10 12 added 13 18 19 23 30 points 1/12 5/12
R 5 stats [240,792,77839] [384,77839,3360805] [230,3360805,466671] [135,466671,677829] [152,677829,121555]  sol 0 point 0 earlyempty 0
```

```cpp
#include <bits/stdc++.h>
using namespace std;using I=__int128_t;using L=long long;
struct F{L n,d; F(L a=0,L b=1):n(a),d(b){assert(d>0);L g=gcd(n,d);n/=g;d/=g;}};
bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
bool operator==(F a,F b){return a.n==b.n&&a.d==b.d;}
F operator-(F a,F b){return F(a.n*b.d-b.n*a.d,a.d*b.d);}
using S=vector<pair<F,F>>;
int p=1,q=12,R;long long st[7][3];vector<int>missing,selected;long long pts=0,early=0,sol=0;
S cut(const S&A,int v){S B;for(auto [l,r]:A){
 L k0=l.n*v/l.d,k1=r.n*v/r.d;
 for(L k=k0;k<=k1;k++){F a=max(l,F(k*q+p,(L)q*v)),b=min(r,F((k+1)*q-p,(L)q*v));if(!(b<a))B.emplace_back(a,b);}
 }return B;}
F length(const S&A){F w;for(auto [a,b]:A)w=max(w,b-a);return w;}
L bound(F w,int r){assert(w.n>0);L K=(2LL*(r-1)*p)/(q-2*r*p);return (I)2*r*p*(K+1)*w.d/((I)q*w.n);}
void printprefix(string kind,const S&A,int r){
 cout<<kind<<" r "<<r<<" missing";for(int v:missing)cout<<" "<<v;cout<<" added";for(int v:selected)cout<<" "<<v;cout<<" points";for(auto [a,b]:A)cout<<" "<<a.n<<"/"<<a.d;cout<<"\n";
}
void visit(const S&A,L lo,int r){
 if(A.empty()){if(r){early++;printprefix("earlyempty",A,r);}else{sol++;printprefix("sol",A,r);}return;}
 if(!r){if(length(A).n==0)printprefix("equal",A,r);return;}F w=length(A);
 if(w.n==0){pts++;printprefix("point",A,r);return;}
 L B=bound(w,r);auto &s=st[R-r];s[0]=max(s[0],B);s[1]++;
 for(L v=lo;v<=B;v++){s[2]++;selected.push_back(v);visit(cut(A,v),v+1,r-1);selected.pop_back();}
}
int main(int argc,char**argv){R=atoi(argv[1]);assert(2*R*p<q);
 for(int mask=0;mask<(1<<12);mask++)if(__builtin_popcount(mask)==R){S A={{F(0),F(1,2)}};missing.clear();for(int v=1;v<=12;v++){if(mask>>(v-1)&1)missing.push_back(v);else A=cut(A,v);}visit(A,13,R);}
 cout<<"R "<<R<<" stats ";for(int i=0;i<R;i++)cout<<"["<<st[i][0]<<","<<st[i][1]<<","<<st[i][2]<<"] ";cout<<" sol "<<sol<<" point "<<pts<<" earlyempty "<<early<<endl;
}
```

## Fresh archive lenses and next test

- [Eight-plane mod-25 Koszul lift](https://github.com/eliottcassidy2000/math/blob/fc888711636ba493a6a9066a02b1120edf9282e6/research/hodge-eight-plane-mod25-koszul-invariant-lift.md): quotienting a leading digit does not eliminate the need to track the specific residual obstruction. Here a zero-width good interval is still a nonempty actual phase.
- [The odd-sheet square-sum cover and 1,25,49 seam](https://github.com/eliottcassidy2000/math/blob/ab0beae0cfe5cf7af44d4ad93055df856a02cbe1/05-knowledge/results/square_sum_odd_sheet_seam_and_chanpak_cube_selector_20261209.md) preserves physical labels and chooses one seam to connect the whole cover; here the ray's labeled 1/12 and 5/12 supply the unbounded residue gate. The recurrence objects are different.
- [Gaussian Pythagorean turn denominators](https://github.com/eliottcassidy2000/math/blob/987102274790b245606ffe32fa4eae4e84ea0cdb/research/euler-pollock-pythagorean-turn-denominator-primitive-pairs.md) separates primitive denominator from an unreduced norm, analogous to the correction for maximizing-time denominators. The shared numeral 25 is catalogued in [numerology](https://github.com/eliottcassidy2000/numerology/blob/main/25/README.md), not itself a proof.
- [AS residue-alias versus exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md) asks whether an alias is physically realized; here the point bank must first be derived as literal rational intersections, after which the residue translation is reversible.
- [Prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) illustrates an exact switch between a continuous bound and a discrete register, but uses different interpolation hypotheses. Likewise the [peer's unpruned C7+P2 geometry census](https://github.com/eliottcassidy2000/each-problem/commit/20e8594be21bcf643462a2e10a3919177ebe6e92) verifies which marked states are actually realized instead of assuming every formal menu is.
- At six replacements h=1/12 gives r alpha=1, so the simple longest-interval cap has **no finite slack**. The next proof must exploit literal overlaps or nonuniform endpoints across several live components; the infinite ray by itself cannot imply an unrestricted spectrum. No Collatz or Erdős #151 resolution follows.
