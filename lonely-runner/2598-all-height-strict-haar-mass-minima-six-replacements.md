# Transfer 2598 — all-height strict Haar-mass minima through six AP replacements

Actual S146 [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_haar_baire_taut_boundary_s146.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_haar_baire_taut_boundary_s146.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-haar-baire-taut-boundary-finite-check-codex-s146.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69971). The original bounded search gives the first positive strict Haar mass (1/1260 for one-swap, 1/980 for two-swap) and AP/GW tied boundary owners. We remove every height restriction, optimize **actual strict Haar measure**, and extend to six replacements. This differs from optimizing the maximum clearance M.

## Exact all-height minima

Let H(V)=normalized Haar measure of {t:||vt||>1/14 for all v∈V}. Delete exactly r speeds of {1,…,13} and adjoin r distinct integers >13. For r=1 only 12→24 has H=0; for r=2,…,6 no zero-Haar row occurs. The exact smallest POSITIVE H for each r and its **unique** row:

| r | removed | added | H |
|---:|---|---|---|
|1|12|36|1/1260|
|2|10,12|20,24|1/980|
|3|4,6,10|17,19,20|37/9044|
|4|2,5,6,8|16,17,19,23|183/43792|
|5|2,5,6,8,9|16,17,18,19,23|183/43792|
|6|2,5,6,8,9,12|16,17,18,19,23,108|7017779/1460244240|

The four- and five-replacement minimizers have **literally identical strict safe sets** (not only equal Haar mass): the extra 9→18 is hidden from the entire 1/14 open front. Their six components are
    (43/224,27/140), (57/140,97/238), (155/322,27/56),
    (29/56,167/322), (141/238,83/140), (113/140,181/224).
This is a second exact doubling transfer invisible to a Haar observer, analogous but not identical to AP/GW. In particular strict positive Haar admits a uniform quantitative gap on each of the first six corridors, not just a local finite height check. This is not an unrestricted LRC theorem or a seven-replacement classification.

## General target mass compiler

Use the peer's [heavy-coverage recursion](https://github.com/eliottcassidy2000/each-problem/commit/2b71092831b79d207c310324d4fd5829e2bdcdb7), as in our previous [unrestricted six-swap maximin census](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c), but the cutoff is now **positive target mass**, not empty residual.

On the reflected half-circle keep the open safe bank A with total width W and m components. Put β=1/7 (bad-duty fraction) and target h=H_target/2. A new clock w removes at most βW+mβ(1−β)/w from A, by the whole-period/remainder bound on each component. If r remaining clocks can reduce final width to at most h, some clock must cover at least (W−h)/r (even if their bad intersections overlap). Hence a heavy clock is necessarily bounded by

    w ≤ r m β(1−β) / ((1−rβ)W−h),

provided the denominator is positive. Enumerate all admissible clocks under this bound and retain only those attaining the indicated coverage quota; branch on the first such clock in the completion and exclude it and all earlier siblings in the branch. This is complete even though the heavy clock need not be smallest or fixed in advance. An empty bank before the last step or nonpositive denominator is an explicitly unresolved early branch; **none occurred in the completed runs**. At r=0 evaluate the actual remaining mass. The algorithm is finite under the stated conditions and never assumes a maximum height.

For exact arithmetic use B=2^33 and T=ceil(Bh), W_-=Σ(floor(Bb)−floor(Ba)−1) for all components (a,b). Then W_-≤BW≤W_-+2m. Replace the denominator by the conservative lower bound ((14−2r)W_-−14T)/(14B). For a candidate w, compute a lower bound good on B w times its retained width using the good cumulative integral with floor values, one correction per interval. The rejection is strict: reject only if r·good>[(r−1)(W_-+2m)+T]w. The leaf test W_-≤T is permissive and every retained leaf is checked by exact rational union. The observed cutoffs and all arithmetic fit signed 64 bits; the independent primary/alternate C++ runs used undefined-behavior sanitization.

## Completed counters

For r=1,2 independently enumerated using exact Fraction arithmetic and the weaker ordered least-speed version (same cutoff, no heavy quota); states by remaining slots r…0:
- r=1 target1/1260: 13,194, maximum cap79. Two leaves GW=0, near=1/1260; no early.
- r=2 target1/980: 78,2470,8558, caps96,136. One leaf, no early.
- r=3 preliminary target1/980: 286,16118,252080,221521, max cap201, zero leaves/early. This independently shows positive mass gap beyond both earlier minima.

Heavy-coverage exact-rounded primary C++ at full target1/100 (node counts from r down to0; all leaves verified by the actual S145 interval union routine):
- r3: 286,554,205,75; cutoffs202,266,518; no early, 75 leaves.
- r4: 715,2491,1706,238,39; cutoffs238,307,275,342; no early, 39 leaves.
- r5: 1287,8894,11306,3490,301,86; cutoffs357,483,409,370,956; no early, 86 leaves.
- r6: 1716,33229,66545,40456,6252,380,358; cutoffs820,1400,791,462,385,4290; no early, 358 leaves.
In each bank the minimum is that in the table. The next distinct masses in the respective four banks are 6751/1492260, 36587/6262256, 9781/2162160, 3987863/722436624.

Independent replay increased B to 2^34 and changed order to numerical speed order. At each *exact minimum* the following counts and survivors were independently obtained:
- r1: 13,2 (GW plus near); upper79.
- r2: 78,48,1; caps96,136.
- r3: 286,443,88,1; caps167,194,202.
- r4: 715,2144,1198,67,1; caps211,255,212,151.
- r5: 1287,7703,9462,2393,107,1; caps307,353,306,271,222.
- r6: 1716,27906,61068,39300,5521,153,1; caps669,972,717,415,289,306.
Zero early or unresolved positive-mass denominator nodes throughout. Exact same unique minimizers.

## Reproducible compiler

Adapted from the linked heavy-coverage proof, with target mass and no q=13/14 or other covering constraint. Compile with C++17, OpenMP optional, run `r numerator denominator` for *full* target mass. The independent replay has B=1LL<<34 and omits sort(pick...). Re-evaluate all retained leaf rows using the S145 source's exact safe_open_components and interval_measure, not the permissive rounding test.

```cpp
#include<bits/stdc++.h>
using namespace std;
using L=long long;
const L B=1LL<<33;
L p=1,d=14; L target=0;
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
    L m=A.size(),W=0;
    for(auto [a,b]:A)W+=B*b.a/b.b-B*a.a/a.b-1;
    assert(W>0 && m<10000);
    if(!r){if(W<=target){auto z=v;sort(z.begin(),z.end());leaves.insert(z);}return;}
    L den=(d-2*p*r)*W-d*target;
    if(den<=0){fail++; return;}
    L M=B*m*2*p*r*(d-2*p)/(d*den);
    assert(M<100000);maxc[r]=max(maxc[r],M);
    L q=1;
    if(false)for(int i=2;i<=12;i++){
       bool ok=false;for(int x:v)if(x%i==0)ok=true;
       if(!ok)q=lcm(q,L(i));
    }
    vector<pair<L,int>> pick;
    for(int w=(13/q+1)*q;w<=M;w+=q){
       if(forbidden[w])continue;
       L good=0;
       for(auto [a,b]:A)good+=len(b,w)-len(a,w)-1;
       if(good*r>((W+2*m)*(r-1)+target)*w)continue;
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
 int n=atoi(argv[1]); if(argc>3){target=(B*atoll(argv[2])+2*atoll(argv[3])-1)/(2*atoll(argv[3]));}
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

Three archive lenses: [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The quantitative mass gap is a separate invariant from the [maximin opening germ](https://github.com/eliottcassidy2000/each-problem/commit/554aeec0c10fdafc4e87c04fcce8ffb1faa073b4); the exact 9→18 hidden transfer is a particularly clear witness to that distinction. At seven unknown clocks the duty denominator becomes nonpositive, so this method alone cannot remove their height restriction.
