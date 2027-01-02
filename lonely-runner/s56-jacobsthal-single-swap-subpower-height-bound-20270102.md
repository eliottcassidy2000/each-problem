# S56: subpower height bound for every tight AP single swap, via marked Jacobsthal gaps

Actual [S56 close](https://github.com/eliottcassidy2000/math/commit/f3e5dacce8b060d6943cae808466d7dfc172ca72) proposes a universal cutoff 2(n-1). That proposed cutoff is false: the earlier [penultimate multiple spectrum](https://github.com/eliottcassidy2000/each-problem/commit/29a848ab36b5a5fedfa267dc822ff511021141db) gives q=30,j=3, n=q+2=32 and w=90>62, tight. This pass gives a different universal height bound for the literal single-swap family: w <= n^{1+o(1)}, with an explicit marked high-hole tariff and an elementary proof.

Let V = ({1,...,n-1} minus {r}) union {w}, w>=n, and M(V)=max_t min_v ||vt||. Say tight when M=1/n. Let J(r) be the maximum gap between consecutive integers coprime to r, including the wrap in one period; every J(r) consecutive integers contains a unit. Put J(1)=1.

## 1. High hole: exact witness for any replacement multiple

For r>=ceil(n/2), tightness forces r|w, since t=1/r gives clearance >=1/r>1/n otherwise (no other present speed is a multiple of r). Write w=jr, j>=2, d=n-r. For each a in [1,r-1] coprime to r set
```
L(a)=a+r if a<d, and a otherwise;
Lmin = min_a L(a).
```
This is the largest speed in the positive binding class a mod r in the punctured core, minimized over all unit classes. Let p be the inverse of a modulo r. At
```
t = p/r - 1/[r(w+L(a))]
```
the clearance of the entire row is EXACTLY
```
w/[r(w+L(a))] = j/(jr+L(a)).
```
Indeed define delta=1/[r(w+L(a))]. At p/r the positive binding class has phase 1/r; shifting left by delta leaves smallest clearance 1/r-L(a)delta, attained at the largest speed in this class (both representatives a and a+r are present precisely when a<d). Negative binding classes start at 1-1/r and shift toward the middle; because every core displacement is <=1/r, they stay at clearance >=1/r for r>=3. Every nonbinding class starts with distance >=2/r, so by the same displacement bound it stays >=1/r. For r=2 the two signs coincide and all odd speeds are in the positive class, so the same result applies directly. Finally w has phase integral at p/r and w delta<1/r<=1/2, hence the new speed binds exactly alongside L(a). The displacement bound holds because w=jr>=n and v<=n-1.

Consequently tightness requires **j*d <= Lmin**. For d<r, the least unit at or above d lies at most d+J(r)-1 and below r (at worst r-1 is a unit), so
```
j <= 1+(J(r)-1)/d.
```
In particular d<=J(r)-1 for a genuine tight replacement. Since Lmin<=r-1 for d<r, no r in [ceil(n/2), floor(2n/3)] can admit a genuine tight swap. At d=r, Lmin=r+1<2r for r>=2, so that endpoint is also impossible. For d=2 this reproduces the coprime penultimate tariff of the prior source, but no sufficiency is claimed for general holes. For a high-hole tight row w<=r*(1+(J(r)-1)/d).

## 2. Low hole: elementary sublinear gap gives linear cutoff

For r<ceil(n/2), choose D the first integer >=n+r coprime to r. Thus D<=n+r+J(r)-1, and D<2n (also D<=n+2r-1, or D=n+1 for r=1). At the inverse phase t=p/D with pr=1 mod D, all speeds in the punctured core have distance >=2/D: none is 0 mod D, and the two residues mapping to ±1 are r and D-r>=n, both absent. If Vmax=n-1, the open interval of radius (2/D-1/n)/Vmax is strictly safe for the core at height 1/n. Each connected closed danger interval of the new speed has width 2/(nw), so w>Vmax D/(2n-D) forces a strict witness. This is the prior [all-height punctured-AP method](https://github.com/eliottcassidy2000/each-problem/commit/3ae7527722f86ee250595f010ab3d15dc83fd982) sharpened by the actual coprime gap rather than the worst full period.

The elementary inclusion-exclusion count in an integer interval of length H differs from H*phi(r)/r by at most 2^omega(r), where omega counts prime factors without multiplicity. Since r/phi(r)<=2^omega(r), H=4^omega(r)+1 suffices. Thus J(r)<=4^omega(r)+1=r^{o(1)}: for each fixed epsilon>0, factors p>=4^{1/epsilon} pay their factor 4 with p^epsilon, and the finitely many smaller primes cost a constant. Uniformly for r<=n, J(r)=n^{o(1)} in the upper-bound sense. Hence D<=3n/2+o(n), and any low-hole tight replacement has w<=(3+o(1))n. Combined with the high-hole tariff this proves w<=n^{1+o(1)} for all tight single swaps, i.e. the candidate census has n^{2+o(1)} possible slots rather than the older general quadratic-height bound. The ratio w/n cannot be uniformly bounded: for any j choose q divisible by all primes <=2j, then the cited penultimate-axis theorem gives a tight w=jq at n=q+2. This is a height result for a SINGLE actual omitted speed, not for cofinite residue multisets or arbitrary LRC tight sets.

## Replay

70,389 exact high-hole witnesses, n=3..160, j=2..12; all satisfy the stated equality at the explicit phase, 70,351 strict by this test. The middle-band exclusion and coprime-gap inequality checked separately for every such r.
```js
let tests=0,strict=0,middle=0;const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=3;n<=160;n++)for(let r=Math.ceil(n/2);r<n;r++){
 let d=n-r,a=1,L=1e10;
 for(let z=1;z<r;z++)if(gcd(z,r)===1){let ell=z+(z<d?r:0);if(ell<L){a=z;L=ell}}
 let J=0,last=1;for(let z=2;z<=r+1;z++)if(gcd(z,r)===1){J=Math.max(J,z-last);last=z}
 if(d<r&&L>d+J-1)throw Error("gap");if(2*d>=r&&L>=2*d)throw Error("middle");if(2*d>=r)middle++;
 let p=1;while(p*a%r!==1)p++;
 for(let j=2;j<=12;j++){
 let w=r*j,den=r*(w+L),num=p*(w+L)-1,m=den;
 for(let v=1;v<n;v++)if(v!==r){let z=num*v%den;m=Math.min(m,z,den-z)}
 let z=num*w%den;m=Math.min(m,z,den-z);
 if(m!==w)throw Error("witness");tests++;if(j*d>L)strict++;
 }}
if(tests!==70389||strict!==70351||middle!==2212)throw Error("census");
```
No universal LRC theorem or classification of multi-swaps.
