# Budget25: both balanced-cut saturations and the four-tree/two-surplus case are impossible

25 Dec 2026. Continuing the [rank25 carrier reduction](https://github.com/eliottcassidy2000/each-problem/commit/da7958587f25142d5ef0f61e9b072180e25207a1) and [five-tree saturation exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4c1b2b99be0d3b19f5a27de243743ced453f88ce). This proves two more menu-mixture exclusions for the remaining connected simple twelve-site carrier with 36 edges divided into twelve disjoint three-edge forest menus. It does not close rank25 or Erdős #151.

Let A,B,C count menu component shapes 222,32,4. Every balanced cut must leave at least one menu entirely internal in an obstruction. There are 462 cuts up to complement, and a menu of each shape fails on respectively 46,42,28 such cuts. Thus the nonnegative total surplus in the number of failing menus is S=90−4B−18C. The earlier argument excludes C≥5. Here we exclude (A,B,C)=(0,9,3) and (4,4,4), leaving B≤8 when C=3 and B≤3 when C=4.

## 1. Literal pair intersections

Write u_ij for the total touched vertices of two menus. Their six distinct edges form components with nontrivial sizes s_1,...,s_j and isolated sites; their common failure count F_ij is half the x^6 coefficient of the component product Π(1+x^s). Six edges require Σ(s−1)≤6 and Σ binom(s,2)≥6. Enumerating integer partitions of the touched sites gives the complete possibilities for F≤2:

| nontrivial sizes | u | F | cycle rank |
|---|---:|---:|---:|
| (6) | 6 | 1 | 1 |
| (7) | 7 | 0 | 0 |
| (6,2) | 8 | 1 | 0 |

Consider the bipartite multigraph whose vertices are components of each of the original two forest menus (including singleton components), with an edge for each physical site joining its two components. Its cycle rank is exactly the cycle rank of the six-edge union, by the Euler characteristic identity and equality of connected-component counts. In particular if the union is a forest, no pair of physical sites can belong to the same component in both menus; if it is unicyclic there can be at most one such unordered pair (parallel-edge multiplicities of 3 or two double edges would cost two cycle dimensions).

For a physical vertex v let a_v,b_v,c_v count its memberships in components of sizes 3,2,4, and d_v=a_v+b_v+c_v its number of menus. Then the total named co-partners counted with multiplicity is 2a_v+b_v+3c_v. Define w_v=max(0,2a_v+b_v+3c_v−11). Counting repeated unordered co-partners gives Σw_v≤2 times the total number of repeated pairs across pairs of menus. A vertex in t menus contributes binom(t,2) to the sum of support intersections. Hence
    Σ d_v² = 23 Σ d_v − 2 Σ_{i<j} u_ij.
Connectedness ensures d_v>0.

## 2. Zero surplus, B=9,C=3

Every pair has F=0, hence u=7 and no repeated co-partners. Totals are Σa=27,Σb=18,Σc=12, Σd=57. The support identity forces Σd²=387. But each physical vertex satisfies a+b≤9,c≤3,2a+b+3c≤11. On the 79 possible integer triples with positive d there is the exact inequality
    d² ≤ 6a+11b+5c−4.
Summation yields Σd²≤162+198+60−48=372, impossible.

## 3. Two surplus, A=B=C=4

There are either two cuts with two failures or one cut with three failures. Consequently Σ F_ij≤3, each F_ij≤2; the table in §1 even excludes F=2. Let k_− count exceptional pairs of type (6), k_+ of type (6,2); k_−+k_+≤3. Here Σa=12,Σb=32,Σc=16 and Σd=60, so
    Σ d²=456+2k_−−2k_+ ≥450,
    Σ w≤2k_−.
The exact integer DP below maximizes Σd² for the twelve local triples with a≤4,b≤8,c≤4,a+b≤8,d>0, the three prescribed global masses, and given total overflow r=Σw. For r=0,...,6 the maxima are 420,422,426,434,438,442,452.

If k_−≤2 the maximum is at most 438<450. If k_−=3 then k_+=0 and the required sum is 462>452. Either way impossible. The proof uses all three menu shapes and the physical duplicate-pair budget, not simply the aggregate first moment.

## Exact replay (dependency-free JS)

```js
function co(s){let a=[1];for(let z of s){let b=Array(a.length+z).fill(0);for(let j=0;j<a.length;j++){b[j]+=a[j];b[j+z]+=a[j]}a=b}return (a[6]??0)/2}
let out=[];
function f(n,last,a){if(!n){let u=a.reduce((a,b)=>a+b,0),c=a.length;if(u-c<=6&&a.reduce((a,b)=>a+b*(b-1)/2,0)>=6){let k=co([...a,...Array(12-u).fill(1)]);if(k<=2)out.push([u,k,a])}return}for(let j=2;j<=Math.min(n,last);j++)f(n-j,j,[...a,j])}
for(let u=4;u<=12;u++)f(u,12,[]);
if(JSON.stringify(out)!==JSON.stringify([[6,1,[6]],[7,0,[7]],[8,1,[6,2]]]))throw Error("union census");
let count=0;
for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(let c=0;c<=3;c++)if(a+b<=9&&a+b+c>0&&2*a+b+3*c<=11){count++;if((a+b+c)**2>6*a+11*b+5*c-4)throw Error("inequality")}
if(count!==79)throw Error("inequality census");
let A=12,B=32,C=16,R=6,opts=[];
for(let a=0;a<=4;a++)for(let b=0;b<=8;b++)for(let c=0;c<=4;c++)if(a+b<=8&&a+b+c>0){let w=Math.max(0,2*a+b+3*c-11);if(w<=R)opts.push([a,b,c,w,(a+b+c)**2])}
let D=(A+1)*(B+1)*(C+1)*(R+1),dp=new Int16Array(D).fill(-10000);dp[0]=0;
let ix=(a,b,c,r)=>((a*(B+1)+b)*(C+1)+c)*(R+1)+r;
for(let v=0;v<12;v++){let f=new Int16Array(D).fill(-10000);for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)for(let c=0;c<=C;c++)for(let r=0;r<=R;r++){let y=dp[ix(a,b,c,r)];if(y<0)continue;for(let [x,z,w,e,val] of opts)if(a+x<=A&&b+z<=B&&c+w<=C&&r+e<=R){let i=ix(a+x,b+z,c+w,r+e);f[i]=Math.max(f[i],y+val)}}dp=f}
if(Array.from({length:7},(_,r)=>dp[ix(A,B,C,r)]).join()!=="420,422,426,434,438,442,452")throw Error("overflow envelope");
```

Roots: the archived [mixed-cycle rank identity](https://github.com/eliottcassidy2000/math/commit/839a4e2599ffd282d65add98be2bc03fd026f90e) applies directly to the component incidence graph; [Pascal fixture's sharp incidence/span trade](https://github.com/eliottcassidy2000/math/commit/6d2b0572e7ab6e10e4a5eba05fca3fb3cba2a572) motivates retaining both incidence and repeated-partner budgets; the unrelated [Frobenius grid rank tariff](https://github.com/eliottcassidy2000/math/commit/01c6f1969d00009e9216b637a188e0ff3f48b915) motivates charging actual rank rather than counting all nominal overlaps. Littlewood's [double-overload pair condition](https://github.com/eliottcassidy2000/math/commit/48b7487e3c374aab75569683921fd3da0d59c9e7) is a parallel: the pair of literal endpoints, not only a one-sided degree, matters.

Next question: the four-surplus mixture (A,B,C)=(1,8,3) requires a joint-failure bank at F≤4; can the additional partitions be priced by the same component-cycle rank?
