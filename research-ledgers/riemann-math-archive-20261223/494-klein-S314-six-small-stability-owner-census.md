# Transfer 494 — complete six-small stability via a marked owner search

Source: [Klein S314 / THM-1006](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b). The historical radius-three argument had a small-denominator bitmask witness bank and a still-running mixed-tail scan. It identified radius six as the final positive-slack layer. We replace searching every possible smallest outside speed by an exact owner bank for continuous live intervals. The next choice need not be the smallest speed; it must be a literal substantial contributor to a selected piece of live time.

## Theorem

For twelve distinct positive integers A, let M(A)=max_t min_v ||vt||. If **at least six elements of A lie in {1,...,12}**, the entire list with M(A)<=2/25 is:

| A | M(A) |
|---|---|
| {1,...,12} | 1/13 |
| {1,...,11,24} | 2/25 |
| {1,2,3,5,7,8,9,10,11,12,17,19} | 2/25 |
| 2{1,...,12} | 1/13 |
| 2{1,...,11,24} | 2/25 |

The last two are the **only** survivors at radius six (six retained elements), and neither is primitive. In particular every primitive twelve-speed set with at least six such small speeds obeys the sharp first-gap stability criterion: either it is the AP or M>=2/25, with exactly the two endpoint shapes. The full arbitrary-height spectrum with only five or fewer small speeds remains open. This is not a proof of the unrestricted stability conjecture or of Erdős #151.

The separate stricter 3/38 radius-six run leaves only 2{1,...,12}. This takes care of the archived S313c question within radius six, including dilations. Values and maximizers for both dilated boards were verified by an independent rational pair-sum evaluator and scale invariance.

## Exact owner bank instead of sorted enumeration

At threshold h=p/q with alpha=2h, let the already chosen prefix have live time G where all its speeds satisfy ||vt||>h, restricted by reflection to (0,1/2). G is a finite union of positive-width intervals. If a full completion with r remaining speeds has M<=h, the closed bad teeth of the remaining speeds cover G. Let S be any selected nonempty union of its components, with length T. Then there is at least one remaining distinct outside speed v with

```
   b_v(S) = measure(S intersect {||vt||<=h}) >= T/r.
```

Call such v an owner of S. This is necessary even if the remaining teeth overlap, with no probabilistic assumption. For one interval S of length L, [Transfer 491](https://github.com/eliottcassidy2000/each-problem/commit/62eceb7818c1e2d1cf6300c818f00fee9f58ef48) gives the exact occupancy bound v<=floor(r alpha (1+floor((r-1)alpha/(1-r alpha)))/L) for any owner, if r alpha<1. For a union of m intervals, [Transfer 493](https://github.com/eliottcassidy2000/each-problem/commit/1a2fed4a8482a197dde8803ac67b2ffdea3c9220) instead gives v<=floor(r m alpha(1-alpha)/((1-r alpha)T)), from the periodic centered primitive range. Both bound an actual owner, not just a smallest speed. On each candidate bank compute b_v exactly, retaining only those satisfying the displayed inequality.

Choose the smallest owner bank among up to four largest individual components, the entire union, and the pairs joining the longest with the next three longest. Trying fewer unions only slows the search; each individual bank alone is a necessary disjunction for any cover. If the selected bank is empty, no completion exists. If not, branch on the first owner in its sorted list present in the actual completion, select that speed, and delete its bad set from G. The recursion must forbid all previously selected speeds and all earlier owner entries in the same branching list. Crucially, it may still select speeds *smaller* than the current one if they were not earlier qualifying owners. This is the standard exact-cover first-member partition, applied to a continuous-measure witness. It proves completeness and uniqueness of search branches without a global height limit. It also avoids enumerating all small speeds that contribute too little on the selected piece.

If r=1, every residual live interval must fit into one closed bad tooth of the final speed. Checking its two endpoints against the same nearest integer proves this criterion. The exact occupancy cap yields a finite loop. Further, for any d in {2,...,12} some final speed must be divisible by d, otherwise t=1/d gives all distances at least 1/d>h. Track unfulfilled divisibility marks along the path; the last speed must be divisible by their least common multiple. This is a necessary prune only.

When a live set becomes empty before all slots are filled, this would certify arbitrary continuations. The code asserts this exceptional outcome never occurs; the completed replay satisfies that assertion, so no infinite branch has been silently discarded. A nonempty G consists of intervals because all inequalities are strict and continuous. At r=1, direct tooth containment preserves equality cases M=h.

## Exact implementation and replay

All interval endpoints are literal fractions (kq+p)/(qv) or ((k+1)q-p)/(qv). To evaluate a tooth mass on [a,b], integrate its periodic indicator using the primitive
`P(z)=2h*floor(z)+min(frac(z),h)+max(0,frac(z)-(1-h))`
at z=va,vb, and divide the difference by v. A 3,000-case independent direct rational tooth-intersection replay checks the mass formula, both thresholds. For union banks the C++ code uses a common denominator Q including q and all actual endpoint denominators. If its size exceeds 10^17 or the optional union scan bound exceeds 20,000, the union test is simply omitted, never used to reject a branch. All selected single-component caps are computed without such truncation. Observed maximum caps stay below 3,400 in the completed search, and exact integer products fit the stated ordinary and 128-bit registers.

The completed h=2/25 radius-six run visits all 924 bases and only **287,293 branch extensions/final trials**, after 98,014,093 single-component candidate evaluations plus the separate joint-bank scans. Contrast the earlier [five-million first-pair necessary bank](https://github.com/eliottcassidy2000/each-problem/commit/1a2fed4a8482a197dde8803ac67b2ffdea3c9220): even that was still enumerating pairs by size. The marked owner branch goes deeper with far fewer actual extensions. At lower radii it independently confirms the earlier census and completes the historically unfinished radius-three mixed-tail task. The run exited successfully. The stricter radius-six replay at 3/38 independently leaves exactly the doubled AP.

```text
sol missing 12 added 24
2/25 R 1 roots 12 stats [12,44,36,0,0] [0,0,0,0,0] 
sol missing 4 6 added 17 19
2/25 R 2 roots 66 stats [66,45,16,1978,54] [16,44,139,0,0] [0,0,0,0,0] 
2/25 R 3 roots 220 stats [220,54,204,7310,88] [204,80,45,10971,164] [45,55,541,0,0] [0,0,0,0,0] 
2/25 R 4 roots 495 stats [495,106,1168,32942,61] [1168,56,922,65752,515] [922,80,89,50882,841] [89,76,589,0,0] [0,0,0,0,0] 
2/25 R 5 roots 792 stats [792,174,5110,122788,9] [5110,201,9059,523265,1059] [9059,85,3646,562108,6223] [3646,98,130,211151,3523] [130,80,887,0,0] [0,0,0,0,0] 
sol missing 1 3 5 7 9 11 added 14 16 18 20 22 24
sol missing 1 3 5 7 9 11 added 14 16 18 20 22 48
2/25 R 6 roots 924 stats [924,955,47215,891710,0] [47215,3382,145384,54238859,10127] [145384,816,79485,36355006,96775] [79485,306,12357,5775616,68925] [12357,109,214,752902,12154] [214,102,2638,0,0] [0,0,0,0,0] 
sol missing 1 3 5 7 9 11 added 14 16 18 20 22 24
3/38 R 6 roots 924 stats [924,711,33795,664338,0] [33795,2250,98719,28617035,7405] [98719,555,57461,18721865,62814] [57461,192,8418,3861924,50091] [8418,90,125,493792,8300] [125,68,1359,0,0] [0,0,0,0,0]
```

Each bracket records number of visited states, maximum longest-component cap, branch count (or final trial count), single-component candidate evaluations, and empty-owner prunes. The optional union evaluations are deliberately not included in the fourth column. Save this source as owner.cpp; compile g++ -O3 owner.cpp -o owner; run for r in 1 2 3 4 5 6; do ./owner 2 25 $r; done; then ./owner 3 38 6. Optional final arguments select a half-open range of missing-set bitmasks for independent sharding.

```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct F{L n,d;F(L a=0,L b=1):n(a),d(b){assert(d>0);}};bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
F operator-(F a,F b){return F(a.n*b.d-b.n*a.d,a.d*b.d);}
using S=vector<pair<F,F>>;
int p=2,q=25,R=6;long long st[7][5];vector<int>missing,selected;unordered_set<L>blocked;
S cut(const S&A,int v){S B;B.reserve(A.size()+4);for(auto [l,r]:A){
 L k0=l.n*v/l.d,k1=(r.n*v+r.d-1)/r.d;
 for(L k=k0;k<k1;k++){F a=max(l,F(k*q+p,(L)q*v)),b=min(r,F((k+1)*q-p,(L)q*v));if(a<b)B.emplace_back(a,b);}
 }return B;}
L bound(F w,int r){assert(w.n>0);L K=(2LL*(r-1)*p)/(q-2*r*p);return (I)2*r*p*(K+1)*w.d/((I)q*w.n);}
L primitive(F x,L v){L z=v*x.n,k=z/x.d,s=z%x.d;return 2*p*k*x.d+min(q*s,p*x.d)+max(0LL,q*s-(q-p)*x.d);}
bool owner(pair<F,F> z,L v,int r){
 auto [a,b]=z;
 I n=(I)primitive(b,v)*a.d-(I)primitive(a,v)*b.d;
 I len=(I)b.n*a.d-(I)a.n*b.d;
 return r*n>=(I)v*q*len;
}
bool finalcovers(const S&A,L v){for(auto [l,h]:A){
 L k=(2*v*l.n+l.d)/(2*l.d);
 if((I)q*abs(v*l.n-k*l.d)>(I)p*l.d || (I)q*abs(v*h.n-k*h.d)>(I)p*h.d)return false;
 }return true;}
void printsol(){cout<<"sol missing";for(int v:missing)cout<<" "<<v;cout<<" added";auto s=selected;sort(s.begin(),s.end());for(int v:s)cout<<" "<<v;cout<<endl;}

I primQ(I z,L Q){I k=z/Q,s=z%Q,t=(I)p*(Q/q);return 2*t*k+min(s,t)+max((I)0,s-(Q-t));}
void jointbank(const S&A,int r,vector<L>&best){
 L Q=q;for(auto[a,b]:A){I x=(I)Q/gcd(Q,a.d)*a.d;if(x>100000000000000000LL)return;Q=x;x=(I)Q/gcd(Q,b.d)*b.d;if(x>100000000000000000LL)return;Q=x;}
 vector<pair<L,L>>Z;L T=0;for(auto[a,b]:A){L l=a.n*(Q/a.d),h=b.n*(Q/b.d);Z.emplace_back(l,h);T+=h-l;}
 L C=(I)2*r*p*(q-2*p)*Z.size()*Q/((I)q*(q-2*r*p)*T);
 if(C>20000)return; // optional optimization, not a prune
 vector<L> c;
 for(L v=13;v<=C;v++){if(blocked.count(v))continue;I n=0;for(auto[a,b]:Z)n+=primQ((I)v*b,Q)-primQ((I)v*a,Q);if(r*n>=(I)v*T){c.push_back(v);if(c.size()>=best.size())return;}}
 best=move(c);
}
void visit(S A,int r,int need){
 st[R-r][0]++;
 if(A.empty()){assert(!r);printsol();return;}
 if(!r)return;
 sort(A.begin(),A.end(),[](auto a,auto b){return b.second-b.first<a.second-a.first;});
 L B=bound(A[0].second-A[0].first,r);auto &s=st[R-r];s[1]=max(s[1],B);
 if(r==1){
  L step=1;for(int d=2;d<=12;d++)if(need>>(d-2)&1)step=lcm(step,(L)d);
  for(L v=((13+step-1)/step)*step;v<=B;v+=step){if(blocked.count(v))continue;s[2]++;if(finalcovers(A,v)){selected.push_back(v);printsol();selected.pop_back();}}
  return;
 }
 vector<L> best;bool init=false;
 for(int j=0;j<(int)A.size()&&j<4;j++){
  L cap=bound(A[j].second-A[j].first,r);vector<L> c;
  for(L v=13;v<=cap;v++){if(blocked.count(v))continue;s[3]++;if(owner(A[j],v,r)){c.push_back(v);if(init&&c.size()>=best.size())break;}}
  if(!init||c.size()<best.size()){best=move(c);init=true;}if(best.empty()){s[4]++;return;}
 }
 if(A.size()>1){jointbank(A,r,best);if(best.empty()){s[4]++;return;}
  for(int j=1;j<(int)A.size()&&j<4;j++){jointbank({A[0],A[j]},r,best);if(best.empty()){s[4]++;return;}}
 }
 for(L v:best){s[2]++;int nm=need;for(int d=2;d<=12;d++)if(v%d==0)nm&=~(1<<(d-2));
 blocked.insert(v);selected.push_back(v);visit(cut(A,v),r-1,nm);selected.pop_back();
 }
 for(L v:best)blocked.erase(v);
}
int main(int argc,char**argv){if(argc>2){p=atoi(argv[1]);q=atoi(argv[2]);}if(argc>3)R=atoi(argv[3]);int start=argc>4?atoi(argv[4]):0,end=argc>5?atoi(argv[5]):4096;assert(2*R*p<q);
 int roots=0;
 for(int mask=start;mask<end;mask++)if(__builtin_popcount(mask)==R){S A={{F(0),F(1,2)}};missing.clear();int need=(1<<11)-1;for(int v=1;v<=12;v++){if(mask>>(v-1)&1)missing.push_back(v);else{A=cut(A,v);for(int d=2;d<=12;d++)if(v%d==0)need&=~(1<<(d-2));}}visit(A,R,need);assert(blocked.empty());roots++;if(roots%10==0)cerr<<"root "<<roots<<" mask "<<mask<<" depth "<<st[0][2]<<" "<<st[1][2]<<" "<<st[2][2]<<" "<<st[3][2]<<" "<<st[4][2]<<" "<<st[5][2]<<endl;}
 cout<<p<<"/"<<q<<" R "<<R<<" roots "<<roots<<" stats ";for(int i=0;i<R+1;i++)cout<<"["<<st[i][0]<<","<<st[i][1]<<","<<st[i][2]<<","<<st[i][3]<<","<<st[i][4]<<"] ";cout<<endl;
}
```

## New cross-session bridges

- [Marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) suggests resolving each actual complement before a global gluing. Here a finite owner disjunction precedes the recursive complement.
- The [summand graph and Zeckendorf repair](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/07-reflections/summand-graph-fermat-zeckendorf.md) warns against treating an apparent ordered backbone as the complete ancestry graph. The owner need not be the least speed, just as a named dependency need not respect a chosen order. The corrected archive is used, not its rejected Fibonacci-depth extrapolation.
- The [Keller norm-minus-eight Pell semiconjugacy](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/keller-renewal-pell57-spinor-pythagorean-plane-codex-20260816.md) separates a literal recursive packet from a Berggren edge. Likewise owner order is not speed order; proof of a covering remains invariant to a change of traversal. The mod-six numerical echo is recorded in [numerology](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md).
- The [archived domino transfer matrix](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-217-transfer-matrix-gk.md) distinguishes aggregate representations from a literal labeled decomposition; no archived variance extrapolation is assumed here.
- The [proper-coset cover translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) shows how a global cover charges actual membership in complementary fibers rather than mere cardinalities. In our search the owner is a literal continuous-measure incidence. The [peer's Moore 1+1+1 exact interaction bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798286612716939) similarly evaluates the chosen named interacting slots instead of permitting a scalar surrogate; the two problems are not equivalent.

## Frontier beyond six small speeds

At threshold 1/12, six remaining speeds give r alpha=1, so the owner bound fails exactly at zero slack (distinct high frequencies can approach the average tooth mass). The independent [smooth Fourier cluster cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798286443020909) bounds a **smallest** speed rather than an arbitrary owner. It can initialize a six-small search at 1/12, then hand off to the five-owner compiler, but the large initial bank remains unexecuted. For the first gap at 2/25, seven remaining speeds have r alpha>1, so mere exact owner mass cannot produce a finite next-speed bank. A genuinely new overlap/rigidity condition is needed. The full conjecture remains open.
