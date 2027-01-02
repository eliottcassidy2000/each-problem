# Transfer 2590 — all-height unrestricted six-swap spectrum through 2/25

S138 actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_c27_two_swap_frontier_codex_s138.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_c27_two_swap_frontier_codex_s138.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-c27-two-swap-frontier-codex-s138.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48137). The source gives the seven low-gap rows through two swaps at height 40. Our [prior all-height four-swap result](https://github.com/eliottcassidy2000/each-problem/commit/58b90d952867eeeb22945517e8e1b60b66deb99f) and [Gauss's all-height five-swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/ea16b50336672b4b6e1669133f72216d9f39347e) close the 2/27 frontier. Here the six-swap spectrum goes further than the [peer's covering-only 2/25 theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b71092831b79d207c310324d4fd5829e2bdcdb7): **remove the q=13,14 covering assumptions entirely** and certify all positive integer speeds at every height.

## Result

Delete exactly six elements of AP={1,…,13} and adjoin six distinct integers >13. Define M(V)=max_t min_v ||vt||. The least value is **1/13**, attained by eight distinct rows, not just one. Exactly **75** such rows attain M≤2/25, with seven distinct maximin values:

| value | number |
|---|---:|
|1/13|8|
|18/229|1|
|19/241|3|
|3/38|1|
|5/63|1|
|25/313|2|
|2/25|59|

This proves there are no exact six-swap rows at or below 2/27 (or even below 1/13), unconditionally and with no covering hypothesis. It is strictly stronger than a bounded height search. It does not establish the seven-swap or unrestricted Lonely Runner conjecture.

### Complete marked bank

- 14 rows: {2,4,…,24}∪{a} and ({2,4,…,24} minus {24})∪{48,a}, a∈{1,3,5,7,9,11,13}. The former seven have M=1/13 and the latter seven M=2/25. On the even AP the 13 points 0,2t,…,24t force distance≤1/13. At a grid t=j/26 the even distances are ≥1/13 for 13∤j; one can choose j with odd-speed distance≥1/13. This also works for a=13 using odd j.
- 50 rows: {1,4,6,7,10,11,13,16,17,19,23,a,b}, a∈{18,27}, b∈{24,36,…,312}. At b=72 the a=18 row has M=1/13 (times 5/26,25/78), and a=27 row M=3/38 (17/38). At b=228 both have M=19/241 (20/241); at b=300 both M=25/313 (26/313). All other 44 rows have M=2/25.
- 2 rows: {1,3,4,7,10,11,13,16,17,18,19,23,b}, b=216,228. Their maxima are 18/229 and 19/241 respectively, with times 19/229 and 20/241.
- Remaining nine rows (all M=2/25 except the one indicated):
  - 1,2,3,7,8,10,11,17,18,19,35,37,b for b=120,240;
  - 1,4,6,7,10,11,13,16,17,18,19,46,144;
  - 1,4,6,7,10,11,13,16,17,18,23,24,47 (**M=5/63**, t=20/63);
  - 1,4,6,7,10,11,13,16,17,19,23,36,b for b=67,76;
  - 1,4,6,7,10,11,13,17,18,19,21,23,24;
  - 1,6,7,10,11,12,13,16,17,19,23,27,33;
  - 2,3,5,8,9,11,12,14,15,17,19,20,23.

In the 75-row bank, the missing q∈{13,14} labels have counts: neither missing 8, only 13 missing 13, only 14 missing 52, both missing 2. Thus the peer's eight covering rows are exactly recovered, but 67 additional noncovering rows also lie at or below 2/25. The minimum splits into the seven odd-apex even AP rows plus one non-AP founder. The covering-only uniqueness was a genuine conditional property, not uniqueness of the whole six-swap bank.

## Completeness argument for arbitrary heights

The candidate bounds and canonical heavy-coverage branching are adapted from [the covering-only proof](https://github.com/eliottcassidy2000/each-problem/commit/2b71092831b79d207c310324d4fd5829e2bdcdb7) and [Riemann's window pivots](https://github.com/eliottcassidy2000/each-problem/commit/34e575fef3e7a68babbcefd608b77203650191e0). The proof transfers without assuming that q=13 or q=14 is covered.

For theta=p/d, maintain all positive-width strict-safe rational components of [0,1/2]. An endpoint strict at 1/2 has a neighboring open interval, by continuity. If W is their total length and m the number of components, any missing speed w can remove at most beta W+m beta(1−beta)/w, where beta=2theta; the bound on one interval follows by separating the integral into whole periods and the residual, whose excess over beta times its length is ≤beta(1−beta)/w. If r speeds can cover the remaining W, one removes at least W/r, so
    w ≤ m·2pr(d−2p)/(d(d−2pr)W).
For theta=2/25 and r≤6 the denominator is strictly positive. The heavy speed need not be the smallest in the completion. Build the finite list of all eligible heavy speeds, canonically branch on the first listed one in the actual completion, and forbid that one and all preceding list entries throughout its descendants. This partitions the failing completions. An empty intermediate bank is explicitly counted as an early obstruction rather than pruned away. No such node occurred.

The only modulus-based exclusion in the primary replay is q≤12 at the **last** step: if no speed is divisible by any such q, the time 1/q guarantees clearance ≥1/q≥1/12>2/25. This is a theorem-derived necessary condition, not a condition on the theorem's domain. The independent replay uses **no modulus exclusion at all**, even at the last leaf.

For exact arithmetic use dyadic B=2^33. Sum floor(Bb)−floor(Ba)−1 over the components (a,b), giving W_-≤BW≤W_-+2m. The cutoff uses W_-, guaranteeing it is an upper bound on the true heavy speed cutoff. The good cumulative integral
    G(x)=(1−2theta)floor(x)+min(1−2theta,max(0,{x}−theta))
is evaluated with integer flooring. The sum of floored right-minus-left integrated widths, decreased by one per component, is a lower bound for B w times good width. Reject only if this lower bound exceeds (W_-+2m)(r−1)w/r. That direction of rounding guarantees no false exclusion. Use arbitrary-precision arithmetic upon increasing the bounds; listed runs have maximum cap4750, m<10000 and signed 64-bit integer operations. The independent replay used a 2^34 scale, numerical speed ordering, no divisibility exclusion, and undefined-behavior sanitizer.

## Completed independent replay

Node counts are from 6 remaining through 0, not candidate probes:
- Primary theta=2/25: 1716, 123782, 235144, 166697, 36556, 1932, 75. Cutoffs 2746,4750,2231,969,498,539. Early 0. Complete 75.
- Independent theta=2/25, altered scale/order/no q filter: 1716,123782,310687,253429,65791,3230,75. Cutoffs 2746,4750,2278,980,527,539. Early 0. Bit-identical 75 sorted rows.
- Independent theta=1/13, altered scale/order/no q filter: 1716,54539,141938,112798,22850,698,8. Cutoffs1277,2743,1245,617,393,264. Early 0. Same eight minima.
- An additional exact longest-three-window plus two-window heavy-pivot replay at theta=2/27 (without *any* q filter) visits 7,164,259 states, 533,884,591 comparisons, max tested accepted cap817 and finds zero early or terminal empties. Single-window-only alternate confirms (calls by r=6..1: 1716,43519,780557,6523622,36598163,102626363). This is an independent analytic/compiler check at the earlier frontier, not necessary for the 2/25 classification.
- Adaptive pivot variant also independently replays the earlier 2-,4-,5-swap banks with exactly two, zero, zero genuine low rows respectively.

Each of the 75 rows was evaluated on all pairwise sum denominators and individual peak denominators, with exact integer residues. The lower envelope of the piecewise-linear tents can have an interior maximum only at an opposite-slope crossing or a tent peak, with the specified denominators. Hence this evaluates the actual M, not a coarse time grid. All recorded exceptional fractions and times are rational.

## Replay code

Adapted from the linked covering proof, change only q cutoff to 12, expose theta as CLI arguments, and use 8 workers. Run with argument `6 2 25`. For the two independent runs set B=2^34, delete the entire q filter (keep q=1), omit the sort of pick, run `6 2 25` and `6 1 13`. All output was actually executed and compared.

```cpp
#include<bits/stdc++.h>
using namespace std;
using L=long long;
const L B=1LL<<33;
L p=2,d=25;
struct Q{L a,b;bool operator<(Q y)const{return a*y.b<b*y.a;}};
using Bank=vector<pair<Q,Q>>;
Bank add(const Bank& A,int v){
 Bank C;
 for(auto [l,u]:A)for(int i=l.a*v/l.b;i<=u.a*v/u.b;i++){
    Q a=max(l,Q{d*i+p,d*v}),b=min(u,Q{d*(i+1)-p,d*v});
    if(a<b)C.push_back({a,b});
 }
 return C;
}
L len(Q t,int v){
 L x=t.a*v;
 return (B*((d-2*p)*(x/t.b)) + B*clamp(d*(x%t.b)-p*t.b,0LL,(d-2*p)*t.b)/t.b)/d;
}
struct Search{
 L cnt[7]={},maxc[7]={},fail=0;
 set<vector<int>> leaves;
 bool forbidden[100000]={};
 void go(vector<int> &v,int r,const Bank& A){
    cnt[r]++;
    if(A.empty()){
        if(r){fail++;return;}
        auto z=v;sort(z.begin(),z.end());leaves.insert(z);return;
    }
    if(!r)return;
    L m=A.size(),W=0;
    for(auto [a,b]:A)W+=B*b.a/b.b-B*a.a/a.b-1;
    assert(W>0 && m<10000);
    L M=B*m*2*p*r*(d-2*p)/(d*(d-2*p*r)*W);
    assert(M<100000);maxc[r]=max(maxc[r],M);
    L q=1;
    if(r==1)for(int i=2;i<=12;i++){
       bool ok=false;for(int x:v)if(x%i==0)ok=true;
       if(!ok)q=lcm(q,L(i));
    }
    vector<pair<L,int>> pick;
    for(int w=(13/q+1)*q;w<=M;w+=q){
       if(forbidden[w])continue;
       L good=0;
       for(auto [a,b]:A)good+=len(b,w)-len(a,w)-1;
       if(good*r>(W+2*m)*(r-1)*w)continue;
       pick.push_back({good/w,w});
    }
    sort(pick.begin(),pick.end());
    for(auto [h,w]:pick){
       forbidden[w]=true;
       v.push_back(w);
       go(v,r-1,add(A,w));
       v.pop_back();
    }
    for(auto [h,w]:pick)forbidden[w]=false;
 }
};
int main(int argc,char**argv){
 int n=atoi(argv[1]); if(argc>3){p=atoi(argv[2]);d=atoi(argv[3]);}
 assert(n>0&&n<=6);
 L counts[7]={},cuts[7]={},fail=0,done=0;
 set<vector<int>> all;
 #pragma omp parallel for schedule(dynamic,1) num_threads(8)
 for(int s=0;s<8192;s++)if(__builtin_popcount(s)==13-n){
   Bank A={{{0,1},{1,2}}};vector<int> v;
   for(int w=1;w<=13;w++)if(s>>(w-1)&1){A=add(A,w);v.push_back(w);}
   Search S; S.go(v,n,A);
   #pragma omp critical
   {
     all.insert(S.leaves.begin(),S.leaves.end());
     for(int i=0;i<=n;i++)counts[i]+=S.cnt[i],cuts[i]=max(cuts[i],S.maxc[i]);
     fail+=S.fail;
     if(++done%100==0)cerr<<done<<" "<<counts[1]<<" "<<fail<<endl;
   }
 }
 for(auto v:all){cout<<"0:";for(int x:v)cout<<" "<<x;cout<<endl;}
 cout<<n<<" fails "<<fail<<" leaves "<<all.size();
 for(int i=0;i<=n;i++)cout<<" "<<counts[i]<<":"<<cuts[i];cout<<endl;
}
```

Exact checker for the full grouped bank and histogram (pipe the corresponding primary output to the script):
```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import sys
rows={tuple(map(int,l.split()[1:])) for l in sys.stdin if l.startswith('0:')}
def row(v): return tuple(sorted(v))
E=set()
for a in range(1,14,2):
    E.add(row(list(range(2,25,2))+[a]))
    E.add(row(list(range(2,24,2))+[48,a]))
for a in (18,27):
    for b in range(24,313,12):
        E.add(row([1,4,6,7,10,11,13,16,17,19,23,a,b]))
for b in (216,228): E.add(row([1,3,4,7,10,11,13,16,17,18,19,23,b]))
for b in (120,240): E.add(row([1,2,3,7,8,10,11,17,18,19,35,37,b]))
for b in (67,76): E.add(row([1,4,6,7,10,11,13,16,17,19,23,36,b]))
E.update(map(row,[
[1,4,6,7,10,11,13,16,17,18,19,46,144],
[1,4,6,7,10,11,13,16,17,18,23,24,47],
[1,4,6,7,10,11,13,17,18,19,21,23,24],
[1,6,7,10,11,12,13,16,17,19,23,27,33],
[2,3,5,8,9,11,12,14,15,17,19,20,23]]))
assert rows==E and len(E)==75
hist=Counter()
for V in rows:
    assert len(set(V))==13 and sum(v<=13 for v in V)==7
    D={a+b for a,b in combinations(V,2)}|{2*v for v in V}
    best=F(0)
    for q in D:
        for p in range(1,q//2+1):
            z=min(min(v*p%q,q-v*p%q) for v in V)
            if z*best.denominator>best.numerator*q: best=F(z,q)
    hist[best]+=1
assert hist=={F(1,13):8,F(18,229):1,F(19,241):3,F(3,38):1,
              F(5,63):1,F(25,313):2,F(2,25):59}
assert Counter(tuple(q for q in [13,14] if not any(v%q==0 for v in V)) for V in rows)=={():8,(13,):13,(14,):52,(13,14):2}
```

Three archive lenses: [marked phase constraints](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [separate observer fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [finite-value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The original shell-transfer read does not determine the actual physical maximin: the eight covering rows are a marked subdeck of 75. At r=7 the duty-fraction sum exceeds 1 at theta=2/25 and 2/27, so the present heavy-pivot cutoff cannot extend without new overlap information.
