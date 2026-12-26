# Transfer 491 — the entire twelve-runner first gap is excluded on the seven-small stratum

Source: [Klein S313c](https://github.com/eliottcassidy2000/math/commit/cea844b643e0ece4e7556aa4f8da5bd56e96451e), frozen record 4055. The source correctly explains why a bounded denominator scan cannot settle the general first-gap conjecture; its residue-covering, monotonicity, and greedy-descent attempts did not rule out 3/38. We instead bound the *next actual speed* using the surviving physical interval. This does not assume a bound on the largest speed.

**Theorem (exact finite reduction and checked census).** Let (A) be twelve distinct positive integer speeds and (M(A)=\max_t\min_{v\in A}\|vt\|). Suppose at least seven of the speeds lie in {1,...,12}. Then (M(A)\le 2/25) iff (A) is one of

- {1,...,12}, with M=1/13;
- {1,...,11,24}, with M=2/25;
- {1,2,3,5,7,8,9,10,11,12,17,19}, with M=2/25.

In particular no such A realizes 3/38, or any other value in the open gap (1/13,2/25). Since scaling all speeds by a common integer preserves M, the same statement applies after gcd-normalization. This is an unbounded-height theorem **for this stratum**, not unrestricted twelve-runner stability. It strengthens the [height-96 full scan](https://github.com/eliottcassidy2000/each-problem/commit/45759fe0112898448a56bb69aabe7dc5d8dfaa8b) in an orthogonal direction.

## Exact next-speed absorption

At a rational threshold t0 in (0,1/2), put alpha=2t0. Suppose the already selected speeds leave a strictly good interval I of positive length L (`||vt||>t0` for every selected speed). There are r remaining speeds x1<...<xr. If they kill I, their closed bad subsets cover I. At least one of them, say v, has bad measure at least L/r. This does not assume disjointness, independence, or a favorable phase.

The bad indicator for v has periodic tooth length alpha/v. If z=vL=k+s with k=floor(z), 0<=s<1, any phase contributes at most (alpha*k+min(alpha,s))/v: k complete periods plus the maximum bad length of one residual interval. Thus meeting L/r requires

```
 k(1-r*alpha) <= r min(alpha,s)-s <= (r-1)*alpha.
```

When r*alpha<1 define K=floor((r-1)*alpha/(1-r*alpha)). The same inequality gives z <= r(alpha*k+min(alpha,s)) <= r*alpha*(K+1). Consequently

```
 x1 <= v <= r*alpha*(K+1)/L.
```

Use the longest surviving interval to minimize this necessary next-speed cap. The argument holds also when L/r is attained exactly, so take the floor of the rational cap. The outer bound on next speed is sharp as a single-tooth occupancy test: choose k=K, s=r*alpha*(K+1)-K, which lies in [alpha,1), and take a residual interval containing a whole bad tooth. It does not assert that all r teeth simultaneously attain their individual best phases.

Inductively intersect with the next selected speed's strict good intervals, recompute L, and repeat. All r<=5 here have r*alpha<1; the bound also works for r=6 at these thresholds, although that full census is not completed here. If a prefix already has no strict good interval, every continuation provides a covering, so one must record that case rather than silently pruning it. The replay explicitly asserts this never happens at a nonterminal prefix in the specified bank.

## Exact enumeration

By reflection restrict to [0,1/2]. For each missing subset D of {1,...,12}, |D|=r<=5, begin with the literal complementary base, start added speeds at 13, and enumerate increasing extensions up to the proved cap at each depth. For every current open interval (l,h), intersect it against ((k+t0)/v,(k+1-t0)/v). Endpoints with equality do not belong to the strict good set. The code retains every positive-length intersection; there can be no isolated strictly good point by continuity. Thus an empty final interval list is equivalent to M<=t0, not M<t0. The base AP is checked separately.

The exact sharp-tooth replay below visits **4,725,167 added-prefix choices**, all rational. At 3/38 all nonempty missing-subset sizes 1..5 give zero solutions. At 2/25 there is exactly the above one-replacement solution and two-replacement solution; sizes 3,4,5 give none. Independently the looser next-cap derived from the uniform tooth discrepancy alpha(1-alpha)/v gives the same respective census at r=1..5. For r=5 its largest per-depth upper bounds at 2/25 were 183,325,300,197,86; the sharp replay reduces these to 174,265,156,103,80. These are measured caps across the entire search, not hypothesized speed bounds. The independent exact pair-sum crossing scan gives the claimed values 1/13, 2/25, 2/25 (maximizers respectively 1/13, 2/25, 6/25 and their reflections). No floating point is used.

```text
3/38 R 1 stats [33,12,61] 
sol missing 12 added 24
2/25 R 1 stats [44,12,81] 
3/38 R 2 stats [43,66,444] [36,444,427] 
sol missing 4 6 added 17 19
2/25 R 2 stats [45,66,491] [44,491,629] 
3/38 R 3 stats [51,220,1607] [66,1607,5115] [50,5115,2195] 
2/25 R 3 stats [54,220,1774] [80,1774,6097] [57,6097,3302] 
3/38 R 4 stats [102,495,13552] [82,13552,22423] [73,22423,38533] [67,38533,7381] 
2/25 R 4 stats [106,495,14085] [85,14085,25446] [80,25446,47747] [76,47747,11567] 
3/38 R 5 stats [169,792,53779] [253,53779,1563060] [148,1563060,236803] [101,236803,251376] [68,251376,21763] 
2/25 R 5 stats [174,792,55404] [265,55404,1704305] [156,1704305,280074] [103,280074,319760] [80,319760,35886] 
4725167
```

## Reproducible replay

Save as `gap.cpp`. Compile with `g++ -O3 gap.cpp -o gap`; run `for r in 1 2 3 4 5; do ./gap 3 38 $r; ./gap 2 25 $r; done`. Each row triple is maximum next cap, number of nonempty prefix interval banks, number of extensions tested. The rational products fit the recorded small caps.

```cpp
#include <bits/stdc++.h>
using namespace std;using I=__int128_t;using L=long long;
struct F{L n,d; F(L a=0,L b=1):n(a),d(b){assert(d>0);L g=gcd(n,d);n/=g;d/=g;}};
bool operator<(F a,F b){return (I)a.n*b.d<(I)b.n*a.d;}
F operator-(F a,F b){return F(a.n*b.d-b.n*a.d,a.d*b.d);}
using S=vector<pair<F,F>>;
int p,q,R;long long st[7][3];vector<int>missing,selected;
S cut(const S&A,int v){S B;for(auto [l,r]:A){
 L k0=l.n*v/l.d,k1=(r.n*v+r.d-1)/r.d;
 for(L k=k0;k<k1;k++){F a=max(l,F(k*q+p,(L)q*v)),b=min(r,F((k+1)*q-p,(L)q*v));if(a<b)B.emplace_back(a,b);}
 }return B;}
L bound(const S&A,int r){F w;for(auto [a,b]:A)w=max(w,b-a);assert(w.n>0);
 L K=(2LL*(r-1)*p)/(q-2*r*p);
 return (I)2*r*p*(K+1)*w.d/((I)q*w.n);}
void visit(const S&A,L lo,int r){
 if(A.empty()){assert(!r);cout<<"sol missing";for(int v:missing)cout<<" "<<v;cout<<" added";for(int v:selected)cout<<" "<<v;cout<<endl;return;}
 if(!r)return;L B=bound(A,r);auto &s=st[R-r];s[0]=max(s[0],B);s[1]++;
 for(L v=lo;v<=B;v++){s[2]++;selected.push_back(v);visit(cut(A,v),v+1,r-1);selected.pop_back();}
}
int main(int argc,char**argv){p=atoi(argv[1]);q=atoi(argv[2]);R=atoi(argv[3]);assert(2*R*p<q);
 for(int mask=0;mask<(1<<12);mask++)if(__builtin_popcount(mask)==R){S A={{F(0),F(1,2)}};missing.clear();for(int v=1;v<=12;v++){if(mask>>(v-1)&1)missing.push_back(v);else A=cut(A,v);}visit(A,13,R);}
 cout<<p<<"/"<<q<<" R "<<R<<" stats ";for(int i=0;i<R;i++)cout<<"["<<st[i][0]<<","<<st[i][1]<<","<<st[i][2]<<"] ";cout<<endl;
}
```

## Cross-session lenses and continuation

- [AS-C08 height versus precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md): the role of an archimedean gap rather than a purely integral determinant bound here is played by actual interval length. The correct certificate keeps both a physical interval and an integer cutoff.
- The [38-run periodic rounding envelope](https://github.com/eliottcassidy2000/math/blob/228b47e8cd7a30f80018c366cb9de11361f63d92/research/circular_two_batch_erasures_neutral_lines_period_and_38_runs.md) similarly removes inactive lines only after a literal boundary is recognized. The shared 38 in [numerology](https://github.com/eliottcassidy2000/numerology/blob/main/38/README.md) is not an equivalence.
- The [7–21–63 square-sum ladder](https://github.com/eliottcassidy2000/math/blob/4e39fec571e46e0490ce43e07493d0bf23db34d8/research/collatz-seven-ternary-ladder-square-sum-births-and-zsigmondy-clock.md) births a three-edge bridge on {10,11} precisely at height 38, whereas the ordinary Collatz and tournament counts remain distinct. The common lesson is to keep actual lifted positions, not only a residue.
- The [A203069 repeated-gate frontier translation](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) provides a separate finite-state induction with a physical boundary. Here the interval bank is the state; no phase is independently resampled.
- The [anchored 3/38 predecessor](https://github.com/eliottcassidy2000/math/blob/03e5684d45c69867ab28738b3c9d6b5d6ebcbba1/04-computation/lrc_cell38_anchored_S2.c) fixed an actual pair sum 38. In contrast our proof does not require the binding speeds to sum to 38 or even to be bounded in advance.
- [Euclid's complete single-replacement law](https://github.com/eliottcassidy2000/each-problem/commit/eac18cda7828c5660b8886623dd707210740ce87) provides the symbolic lower-half gate. [Hardy's two-deletion Farey formula and threshold reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798284732165809) isolates two surviving tents in one named cell. This proof extends the finite threshold reduction to **five** additions using the full physical live set and all-order occupancy rather than classifying a single cell. The next actual challenge is the six-small stratum, with six potential killers and much smaller slack; the full arbitrary-height gap remains open. No Erdős #151 or ordinary Collatz proof is inferred.
