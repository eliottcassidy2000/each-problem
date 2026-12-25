# Transfer 370 — S128c37: exact sweep consumer and optimal moment certificate census through height 24

Source: [kind-pasteur S128c37 / LRCLeverageIdentity.lean](https://github.com/eliottcassidy2000/math/commit/68ec4eb2d8ac5e393bb00a2d37947a8abad049fc). Chronological index3934, 370/5047. The archived Lean file proves the finite weighted algebra (and reports a green kernel build); it explicitly leaves the rational endpoint sweep consumer to be encoded. No Lean executable is present in this session, so the following is a mathematical proof of the consumer, exact integer/rational replay, and a proposed kernel-ready finite interface, **not a fresh Lean build**.

## 1. The finite certificate really yields a checkable rational time

For distinct positive integer speeds V, rational threshold λ=A/M with 0<A/M<1/2, collect 0,1 and all distinct endpoints in [0,1] of the open bad intervals around j/v, ±A/(Mv), splitting the wrapping intervals. On each open cell between consecutive endpoints the set of bad runners is constant. With L=lcm(V) every endpoint is an integer divided by D=ML. Thus on cells take integer weights differences of sorted endpoint numerators (or divide by D); depth is the number of active bad sets. The histogram h_d of these weights divided by D is exact. Positivity of an odd Bonferroni truncation via the archived finite identity, or of any polynomial Q with Q(0)≤1 and Q(d)≤0 on d=1,…,n, implies a depth-zero open cell: E Q(C)≤h_0. Such a cell has strict distance >λ at every interior point.

For explicit output, let its endpoints in unreduced form be a/(Mv), b/(Mw) (allow 0/1 or 1/1 as endpoints). The mediant (a+b)/(M(v+w)) is strictly between them; after reducing, the denominator q≤2MV_max. Thus a positive certificate guarantees a rational witness t=u/q with linear denominator bound q≤2MV_max, and its strict clearance over λ is at least 1/(Mq), since M·min(vu mod q, q−(vu mod q))−Aq is a positive integer for all v. Endpoint rationality is a proof of the finite consumer, not a discretization approximation. The witness checker is merely that integer comparison. For λ=1/14, height≤24, denominator ≤672. For the named packet in §3 the cell (1/1372,13/5544) has mediant 1/494 and actual minimum strict excess 439/3458.

**Closed endpoints are a separate read.** At a marked endpoint t, let d_minus be the depth just before it, L_t the number of ending open intervals, R_t the number beginning. Actual endpoint depth is d_minus−L_t and right-hand depth is d_minus−L_t+R_t. It is safe for the nonstrict ≥λ problem iff d_minus=L_t; it is an isolated safe point iff both adjacent open-cell depths are positive as well. This retains exactly the information the measure histogram discards. In particular zero h_0 is not a counterexample. If λ=A/M reduced, such a lonely endpoint other than 0,1 has reduced denominator divisible by M, since its unreduced numerator Mj±A is coprime to M.

Certificate interface for later Lean work: finite strictly increasing integer endpoints e₀=0,e_m=D; active-mask update at each endpoint verified from integer interval endpoints; nonnegative cell weights e_(i+1)−e_i; pointwise polynomial inequalities proved by finite decide; positive weighted polynomial sum; pick a positive-length depth-zero cell and verify the mediant using integer modular comparisons. This separates the kernel-proved algebra from the endpoint verification. There is no assumption that the original theorem already formalizes real circle coverage.

## 2. The whole optimal moment ladder, not only the alternating row

Credit [the prior all-order discrete moment LP proof](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) and the archived [danger-count moment-dual gate](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/hypotheses/HYP-2973-lrc14-danger-count-moment-dual-gate.md). I reproduce the short proof here to state the exact meaning of the new physical census.

Given moments through degree d≤13, maximize E Q(C) subject to Q(0)≤1, Q(j)≤0 for j=1,…,13, deg Q≤d. The primal is the minimum possible h_0 among distributions with those moments. Finite linear-program duality applies. If the bound is positive, normalize Q(0)=1 (scaling cannot lower positive expectation), and take an optimal vertex on that pointed face. A vertex needs d independent active positive-node constraints, and any d distinct positive evaluations are independent on the d remaining coefficients (Vandermonde). Hence its roots must be d distinct positive integers. Starting from Q(0)=1, the sign restrictions force first root 1, each subsequent positive gap between roots to be empty of integers (consecutive pairs), and a final root 13 for even d, since the post-root tail would otherwise be positive. Conversely every such root pattern satisfies all pointwise inequalities. If all normalized expectations are nonpositive, zero is the optimal bound. Thus the exact best bound for d is max(0,max_R E Π_(r∈R)(1−C/r)), with R as above. Degree 5 gives precisely 45 normalized polynomials; all thirteen degree counts are 1,1,11,10,45,36,84,56,70,35,21,6,1. Plain Bonferroni at odd degree is the consecutive root subset 1,2,…,d, only one candidate.

No need to know the full histogram for evaluation: Newton finite differences give Q(c)=Σ_{j=0}^d [Δ^j Q(0)] binom(c,j), so the certificate is an explicit rational linear functional of binomial moments. For roots (1,3,4,9,10) the coefficients are [1,−1,121/135,−31/45,17/45,−1/9]. The deep origin atom is automatically priced using the selected polynomial, not a universally fixed leverage 792.

## 3. Exact physical census: adaptive degree five rescues the apparent transition zone

Independent endpoint sweep with the same MT19937 seed368 as transfer 368, plus new samples seed370:

| speed interval | packets | plain B5>0 | optimal degree5>0 | mean optimal positive bound |
|---|---:|---:|---:|---:|
|[30,400]|200|0|200|.0923114464|
|[300,4000]|200|200|200|.1107853695|
|[3000,40000]|100|100|100|.1260014690|
|[40,600]|200|0|200|.0958248762|
|[60,800]|200|0|200|.0963970680|
|[80,1120]|200|106|200|.0991453802|
|[1,30]|200|0|195|.0516594037|

Overall 406/1300 plain positive vs **1295/1300** optimal positive, 889 newly certified. All five remaining sampled [1,30] packets are rescued at odd degree7. This dissolves the sampled finite-scale transition for the adaptive moment test, rather than proving the entire structured stratum. Maximal degree-five root pairs in the [30,400] sample are (3,9) in 176 cases, (3,10) in 24 (pair means roots a,a+1 and b,b+1, plus root 1).

Actual witness V={98,124,130,132,186,259,279,282,286,309,311,373,396}: plain B5=−114248760631633197/631870201045463380≈−.1808; roots (1,3,4,9,10) yield positive 87811430633684481023/767722294270238006700. Its rational time certificate appears in §1.

## 4. Full optimal-degree census through maximum speed 24: degree 9 suffices except two isolated-point cards

For every one of C(24,13)=2,496,144 distinct positive 13-subsets of {1,…,24}, computed the exact cell histogram and tested the degree-bank roots in increasing order, using integer signs. There are exactly two h_0=0 cards, both genuinely lonely at the six t=a/14, gcd(a,14)=1, and only those safe times:
- (1,…,13), mask 8191;
- (1,…,11,13,24), mask 8394751.

Every other card has a strictly positive optimal lower bound by degree 9. Exact minimum positive degree across **all degrees**, not only odd:

| degree | count |
|---:|---:|
|1–3|0|
|4|1,004,482|
|5|1,306,076|
|6|185,221|
|7|355|
|8|6|
|9|2|
|10–13|0|
|no positive certificate (h0=0)|2|

Both degree-nine packets genuinely fail every moment-only certificate through degree 8 by the dual theorem. With bit i−1 marking speed i:
- mask 531967, V={1,2,3,4,5,6,7,8,9,11,12,13,20}: best normalized degree8 = −2777/1524600, best degree9 = 10753/28108080 with roots (1,2,3,5,6,8,9,12,13).
- mask 8918527, V={1,2,3,4,5,6,7,8,9,11,13,20,24}: best normalized degree8 = −18289/19819800, best degree9 = 4351/11498760 with roots (1,2,3,5,6,9,10,12,13).
The actual optimal degree8 lower bound for both is zero (include zero polynomial).

For comparison if using **only odd** degrees, 2,310,558 first succeed at5, 185,576 at7, eight at9, two never positive. The eight odd-degree9 masks are 531967,73695,597471,794079,8918527,4202463,4726239,4791773. All are explicitly verified via rational histograms. The ordinary degree-eight bank resolves six of those. This is a finite theorem for the bounded speed range, not the unrestricted LRC or proof that degree9 always suffices.

## Reproduction (integer endpoint sweep for exhaustive census)

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
int H=24;vector<pair<unsigned,ll>> cells;
vector<array<ll,14>> P[13];map<int,array<ll,14>> stats;
void build(int l,int k,vector<int> roots,int g){
    if(k==0){if(g%2==1) roots.push_back(13);
        array<ll,14>x{};for(int d=0;d<=13;d++){ll a=1;for(int r:roots)a*=r-d;x[d]=a;}P[g].push_back(x);return;}
    for(int a=l;a<=13-(g%2)-2*k+1;a++){
        auto y=roots;y.push_back(a);y.push_back(a+1);build(a+2,k-1,y,g);}
}
void rec(int i,int r,unsigned s){
    if(!r){
        ll h[14]={};for(auto [m,w]:cells)h[__builtin_popcount(s&m)]+=w;
        int last=32-__builtin_clz(s);auto &v=stats[last];v[0]++;
        int first=0;
        for(int g=0;g<=12;g++){
            for(auto &p:P[g]){I z=0;for(int d=0;d<14;d++)z+=(I)p[d]*h[d];
                if(z>0){first=g+1;break;}}
            if(first)break;
        }
        if(!first){assert(h[0]==0);cout<<"zero mask "<<s<<"\n";}
        else{v[first]++;if(first>=9) cout<<"degree "<<first<<" mask "<<s<<"\n";}
        return;
    }
    for(int k=i;k<=H-r;k++)rec(k+1,r-1,s|(1u<<k));
}
int main(){
    ll L=1;for(int v=1;v<=H;v++)L=lcm(L,(ll)v);
    ll D=14*L;map<ll,unsigned>E;
    for(int v=1;v<=H;v++){
        ll step=L/v;unsigned bit=1u<<(v-1);E[step]^=bit;E[D-step]^=bit;
        for(int j=1;j<v;j++){E[(14*j-1)*step]^=bit;E[(14*j+1)*step]^=bit;}
    }
    unsigned m=(1u<<H)-1;ll last=0;
    for(auto [x,t]:E){cells.emplace_back(m,x-last);m^=t;last=x;}
    cells.emplace_back(m,D-last);
    for(int g=0;g<=12;g++)build(2,g/2,{1},g);
    rec(0,13,0);
    for(auto [M,v]:stats){cout<<M;for(ll x:v)cout<<" "<<x;cout<<"\n";}
}
```
Unsigned bit masks represent the active set before an endpoint; XOR events correctly bundle coincident endpoint flips. Histogram signs in 128-bit integer arithmetic never use approximate time or approximate dual solver. For random-speed replays sort rational endpoints by cross products (cf. transfer368); instead of using the full LCM, accumulate for each d,v the change of indicator 1_{depth=d} multiplied by the endpoint numerator, then sum with denominator 14v and include the terminal indicator. This computes exact histograms with integer ledgers and Python Fraction. Sample the first three rows with std::mt19937 seed368 in the displayed order, then the final four rows with seed370. For each interval insert uniform_int_distribution<int>(lo,hi) samples into a set until size13. Evaluate the 45 rational candidate products and check moments sum h=1, E C=13/7. All counts above are exact.

## Cross-archive lenses

- [Farey-cell void reduction](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/01-canon/theorems/THM-622-farey-cell-void-reduction.md): mediant construction preserves a literal interior cell; can the first feasible witness denominator distinguish sparse high-degree dual exceptions?
- [Danger-count moment-dual gate](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/hypotheses/HYP-2973-lrc14-danger-count-moment-dual-gate.md): now an exact physical height24 audit of its degree ladder, not only an abstract dual bound.
- [Kleene fixed point and integer tensor endpoint orbit at p=31](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/lonely-runner-p31-kleene-and-integer-tensor-endpoint-orbit.md): zero-length endpoint witnesses require a literal residue register; a measure-only polynomial cannot see them.
- Peer [suffix-gcd branch law](https://github.com/eliottcassidy2000/each-problem/commit/e1f8e789126974df348ec8e0e89c51da81538d2d) independently extends the prior geometric test; could one combine per-block dominance with the optimized degree-five payoff (which need not be monotone) using conditional full count moments rather than claiming stochastic dominance of that payoff? Credit also the [exact general moment dual](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36), which supplied the root bank.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Exact translation: depth cells ↔ integer histogram ↔ finite moments via binomial transform; moments of bounded degree provide tight dual certificates but discard isolated zero-mass witnesses. All-degree inversion recovers the histogram, not geometry.

Open: all-height upper bound on required degree, physical classification of high-degree strata, and verified Lean encoding of the integer sweep-to-real witness interface.
