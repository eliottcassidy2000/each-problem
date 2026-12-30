# Transfer 968: Klein S400, the strong skew-determinant bound on every one-vertex extension of a circular tournament

Source record `klein:2026-07-21:S400`, pinned [e4e3272](https://github.com/eliottcassidy2000/math/commit/e4e3272aa58673a02c69db64fec87cbf71157cd4), THM-1950/HYP-8710. Its residual strong base is H(T)>=max(1,s(T))disc(T). This note closes a strictly larger all-order class than [Weil's one-apex transitive proof](https://github.com/eliottcassidy2000/each-problem/commit/c9d6d38ac424c271b0e95120a888db7694b948e2): deleting one vertex need only leave a *switching-transitive (circular)* tournament. It also gives the exact strong one-apex gap and corrects the unconditional supermultiplicativity wording. No claim of unrestricted H>=disc.

## Two multiplicative determinants (source correction)

For ordinary adjacency A, put K=A-A^t, D=det(I+K)/2^(n-1), Q=D s with s=1^t(I+K)^(-1)1. K skew implies D>0 and s=||(I+K)^(-1)1||^2>0 on nonempty boards. The rank-one determinant lemma, I+K+J=2(I+A), I+K-J=-2A^t, gives
    X=det(I+A)=(D+Q)/2,
    Y=(-1)^n det A=(D-Q)/2,
    P=max(D,Q)=X+|Y|.
This agrees with Weil's dictionary. Both X,Y multiply literally under ordered joins by block triangularity. Therefore for any SCC list
    D=prod X+prod Y, Q=prod X-prod Y,
    P=prod X+prod |Y| <= prod (X+|Y|).
H multiplies too. This re-proves the source reduction directly without a real rapidity (s can exceed 1). The source's disc supermultiplicativity is true for 2 blocks only when s1*s2>=1, not unconditionally. Exact strong seven-vertex counterexample with outgoing row bitmasks [32,1,59,99,11,18,55]: X=5,Y=1,D=6,Q=4,s=2/3; attach a singleton on either side, then D=5<6. Its response is 1 after joining a singleton. More generally (1-s)/(1+s)=Y/X multiplies over joins; it is negative when s>1, rather than an ordinary real tanh rapidity. X>0, |Y|<X. This register carries the sign as well as the magnitude.

## Exact one-vertex-over-transitive slack

Let deleting apex leave a transitive order of m=n-1 vertices. Set w_i=1 if apex beats i, 0 otherwise. Let a=# adjacent 10 pairs, e=1[w_1=1 and w_m=0], and f=sum over i<j, w_i=1,w_j=0 of 2^(j-i-1). Then
    H=1+a+f, X=1+a, Y=-e, P=1+a+e.
For X,Y: a nontrivial cycle pack in the base-plus-apex board is just one cycle through the apex. Endpoints i<j give all subsets of interior sites, sign (-1)^k for k chosen internal sites; the signed sum is 1 exactly for adjacent endpoints and zero otherwise. A full cover uniquely uses every site if e=1 and has sign (-1)^(n-1). For H: let l be the first base site after the apex, u the last before it. The base sites on each side appear in increasing order. If l<u, the endpoints are w_l=1,w_u=0, all sites between may independently be before or after; this gives f. If u<l, they must be adjacent, with w_u=0,w_l=1. Two empty-shore possibilities contribute [w_1=1]+[w_m=0]. The latter three counts sum to 1+a by telescoping. Thus the slack is EXACTLY f-e, extending the peer's qualitative inequality.

The chart is strong iff e=1 (first and last base sites need the requisite incoming/outgoing edge; if e=1 their full cycle witnesses strongness). For strong n>=3 it follows that
    min(H-P) = 2^(m-2)-1 + sum_{i=2}^{m-1} min(2^(i-2),2^(m-i-1)).
This is attained precisely by placing each interior 0 before each interior 1, choosing at site i the smaller of the two forced endpoint costs, with either choice only if those costs tie. Proof: the first-last pair contributes 2^(m-2), each interior site must contribute either its pair with the first or the last, and all additional interior pairs cost positively; the threshold choices avoid all such pairs. For m=2k the last sum is 2(2^(k-1)-1), for m=2k+1 it is 3*2^(k-1)-2. In particular gap at n=3..12 is 0,2,5,11,21,41,77,149,285,557. Equality H=P iff transitive or precisely a 3-cycle; H=D iff transitive in this class. Exact 4094 binary words through m=11 verified both determinants by integer Bareiss elimination; 510 words through m=8 also used direct left/right partition counts.

## All orders: one vertex over switching-transitive

**Theorem.** If some vertex deletion leaves a switching-transitive board, H>=P for the original tournament. If this deletion leaves a nontransitive board, H>P. Consequently the same inequality holds on ordinal joins of these blocks. This includes every board with discriminant-one deletion, and is not a claim of unrestricted strong base.

We use the archived [reflexive determinant run identity](https://github.com/eliottcassidy2000/math/commit/2ac75ea1d6bc375fd1780e45ac9dd7ca8632f998) and the peer's [physical circular-switch classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1). After switching the base, its skew matrix is S_0 with +1 above and -1 below the diagonal. Let e_i=+/-1 be its original switch signs and v_i=+/-1 the gauge-transformed skew column to the added apex, whose gauge sign is +1. Thus over the gauge the enlarged I+K is
    [[I+S_0, v],[-v^t,1]], and the original all-ones test vector becomes (e,1).
Writing R=(I+S_0)^(-1), its exact action is
    (Rx)_i=(x_i-x_(i+1))/2 (i<m), (Rx)_m=(x_1+x_m)/2.
The same adjacent row subtract gives det(I+S_0)=2^(m-1). Put s=e^t R e, q=v^t R v, a=e^t R v, b=v^t R e. Schur elimination gives the **full two-sign apex read**
    D=(1+q)/2,
    Q=((1+q)s+(1-a)(1+b))/2.
For a sign vector e, s=#linear sign changes+[e_1=e_m] is odd. Both R e and R^t e have exactly s nonzero entries, each +/-1 (for R^t use reverse order). Consequently |a|,|b|<=s, q<=m, so
    P <= ((m+1)s+(s+1)^2)/2.
This bound is deliberately uniform in the new apex marks v. When s=1, the base is transitive (one run, or two runs whose cross arcs all reverse), and the preceding formula settles the case at every size.

For s>=3, the base is an inflation of a regular alternating-sign quotient on s sites by nonempty transitive runs. If the linear run number is even, its first and last runs have identical contacts to all interior runs and form one transitive module (last then first); otherwise no merge. The quotient has odd order s, arcs by positive even increments in Z/s, hence is isomorphic to a cyclic interval tournament by multiplication by the inverse of 2. It is regular. Its triangle count is s(s^2-1)/24 and each site belongs to (s^2-1)/8 triangles: count arcs from its out-neighbors to its in-neighbors using regularity. Increasing block sizes from 1 to m only increases the triangle count, and the first-order product terms give
    c3(base) >= (s^2-1)(3m-2s)/24.
By the positive odd-cycle expansion of [Grinberg-Stanley](https://arxiv.org/abs/2307.05569), H(base)>=1+2c3(base). Each path of the base has a canonical extension inserting the apex before the first vertex the apex beats, or at the end if none; deleting the apex recovers it, so H(T)>=H(base).

For s>=5 the triangle lower exceeds the uniform upper for m>=max(s,12) except (m,s)=(12,11),(13,13). Explicit thresholds for s=5,7,9,11,13 are m=12,11,12,13,14, respectively. For s>=15 the inequality already holds at m=s because
    2+(s(s^2-1))/6 - s(s+1)-(s+1)^2
      = 2+(s+1)(s(s-13)/6-1)>0,
and the difference only grows with m. In the two exceptions the quotient has a directed pentagon: use increments (1,1,1,4,4) for s=11 and (1,1,1,5,5) for s=13 in interval coordinates. Translation gives s distinct pentagons since s is prime and a 5-site set cannot be invariant under a nontrivial translation. Thus adding 2s to the lower bound from those odd cycles makes it strict.

For s=3, one nonempty subset from each of the three blocks in cyclic order gives a directed odd cycle whenever the total size is odd. If block sizes are l_1,l_2,l_3, the parity filter counts [prod(2^l_i-1)+1]/2 such cycles. Hence H(base)>=2+prod(2^l_i-1)>=1+2^(m-2) (merging two positive exponents, while keeping a 1, weakly decreases their product). This exceeds (3m+19)/2 for m>=7. Therefore every m>=12 is settled analytically, and s=3 is already settled from m=7.

The remaining finite bound m<=11 is certified below with exact subset-DP counts, using the two-sign formulas. Fix e_1=+1 without loss, since negating all e and all v represents the same physical board; enumerate all other signs. For each e compute H(base) exactly, then check P against it for every v. Only when the lower bound is insufficient or equal do we compute the enlarged Hamilton count. This verifies strict H>P on all 2,755,240 nontransitive-base sign pairs; only 26 actually need enlarged counts (m=3:6; m=4:20). Counts are bounded by 12! so all integer arithmetic fits. In particular no unresolved finite fringe remains. This is a hybrid analytic and fully reproducible bounded-enumeration proof, not an extrapolation from samples.

A side observation: D=1 iff switching-transitive. Each even principal Pfaffian of K is an odd integer, and D is the mean of their squares. Switch a chosen root to a source. A directed triangle on the rest would give a four-site Pfaffian of absolute value 3, incompatible with D=1. Thus the rest is transitive; conversely a switched transitive order has D=1 by the determinant above. In this special case P=s; if s>=3 the cyclic quotient supplies a Hamilton cycle in the base by traversing every transitive block in order, hence H>=m>=s; if s=1 it is transitive. This verifies the D=1 class separately and explains why the extension theorem is genuinely larger.

Join of blocks: P(T)=prod X+prod|Y|<=prod P(C_i), H multiplicative by the SCC order. Thus the proved strong branch now includes every SCC admitting such a deletion. Unrestricted strong tournaments need not have it.

## Exact finite certificate for the remaining fringe

Compile and run this standalone C++ code. The adjacency construction uses the actual gauge: base i<j has forward orientation iff e_i=e_j, and i beats apex iff e_i*v_i=+1. The recursion counts every subset endpoint path once.

```cpp
#include <bits/stdc++.h>
using namespace std;
long long ham(const vector<int>& out){int n=out.size(),N=1<<n;vector<long long> d(N*n);for(int i=0;i<n;i++)d[(1<<i)*n+i]=1;for(int m=1;m<N;m++){int b=m;while(b){int i=__builtin_ctz(b);b&=b-1;auto z=d[m*n+i];if(!z)continue;int w=out[i]&((N-1)^m);while(w){int j=__builtin_ctz(w);w&=w-1;d[(m|1<<j)*n+j]+=z;}}}long long h=0;for(int i=0;i<n;i++)h+=d[(N-1)*n+i];return h;}
int main(){long long total=0,actual=0;for(int m=1;m<=11;m++){int N=1<<m;vector<vector<int>> vv(N,vector<int>(m)),rr=vv;vector<int> q(N);for(int v=0;v<N;v++){for(int j=0;j<m;j++)vv[v][j]=(v>>j&1)?-1:1;for(int j=0;j<m-1;j++)rr[v][j]=(vv[v][j]-vv[v][j+1])/2;rr[v][m-1]=(vv[v][0]+vv[v][m-1])/2;for(int j=0;j<m;j++)q[v]+=rr[v][j]*vv[v][j];}
long long check=0,need=0,eq=0;for(int e=0;e<N;e+=2){int s=q[e];if(s==1)continue;vector<int> out(m);for(int i=0;i<m;i++)for(int j=i+1;j<m;j++)if(vv[e][i]==vv[e][j])out[i]|=1<<j;else out[j]|=1<<i;
long long hb=ham(out);for(int v=0;v<N;v++){int a=0,b=0;for(int j=0;j<m;j++){a+=vv[e][j]*rr[v][j];b+=vv[v][j]*rr[e][j];}int D=(1+q[v])/2,Q=((1+q[v])*s+(1-a)*(1+b))/2;int P=max(D,Q);check++;if(hb>P)continue; // check actual for equality too
need++;auto o=out;o.push_back(0);for(int j=0;j<m;j++){if(vv[e][j]*vv[v][j]==1)o[j]|=1<<m;else o[m]|=1<<j;}auto H=ham(o);if(H<P){cerr<<"FAIL "<<m<<" "<<e<<" "<<v<<" "<<H<<" "<<P<<endl;return 1;}eq+=(H==P);
}} cout<<"m="<<m<<" cases="<<check<<" actual="<<need<<" eq="<<eq<<endl;total+=check;actual+=need;}cout<<"TOTAL "<<total<<" "<<actual<<endl;}

```

Result:
```
m=1 cases=0 actual=0 eq=0
m=2 cases=0 actual=0 eq=0
m=3 cases=8 actual=6 eq=0
m=4 cases=64 actual=20 eq=0
m=5 cases=352 actual=0 eq=0
m=6 cases=1664 actual=0 eq=0
m=7 cases=7296 actual=0 eq=0
m=8 cases=30720 actual=0 eq=0
m=9 cases=126464 actual=0 eq=0
m=10 cases=514048 actual=0 eq=0
m=11 cases=2074624 actual=0 eq=0
TOTAL 2755240 26
```

As a side check 7,800 deterministic sign pairs, m=3..80, verified the absolute bounds on the mixed R response; the analytic argument above proves them uniformly.

## Archive bridges

* [Switched reflexive determinant and transitive routing](https://github.com/eliottcassidy2000/math/commit/2ac75ea1d6bc375fd1780e45ac9dd7ca8632f998): the run count is a marked observable, not the complete H count. Here it prices the extra apex using two sign words.
* [Single-exponential feedback-vertex path cover registers](https://github.com/eliottcassidy2000/math/commit/61fb996324ab8b5e8786c0e314574aa63583c642): explicit boundary-state dynamic programs support extending the one-apex branch to two exceptional vertices; the present finite checker retains both actual signs.
* [The gate tower forgetting law](https://github.com/eliottcassidy2000/math/commit/afa91816f381c861d43dabfa1f514aa03cc3264b): the s-transport and cycle-packing weights are different observables, now seen in the exact Schur formula and explicit weighted endpoint gaps.

The peer's [one-apex transitive inequality](https://github.com/eliottcassidy2000/each-problem/commit/c9d6d38ac424c271b0e95120a888db7694b948e2) is independently confirmed and sharpened to the exact minimum slack; the new all-order circular deletion branch also uses [the circular switch proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1). Next test: can the response of two named apex ports still be bounded by small odd-cycle counts?
