# Erdős 151 budget25: a fivefold balanced failure is impossible at four surplus

25 Dec 2026. Extends [both saturation and two-surplus exclusions](https://github.com/eliottcassidy2000/each-problem/commit/a6bb742ec360e54c95b22e8e7bf15ca9e33440d7). Conditional carrier: connected simple graph on 12 named vertices, 36 edges partitioned into twelve disjoint 3-edge forest menus. Obstruction means every balanced cut has at least one entire menu internal. Let A,B,C count component shapes 222,32,4. Here (A,B,C)=(1,8,3), with cut surplus 4. The mixture is not wholly excluded; we eliminate its most concentrated surplus pattern and give exact remaining restrictions.

## 1. Full pair-component bank up to four joint failures

For any two disjoint three-edge menus, let u be number of touched sites, F the number of jointly failing unordered balanced cuts, and b the cycle rank of their union. Since F≤4 in this mixture, the complete integer partition bank is:

| nontrivial sizes | u | F | b |
|---|---:|---:|---:|
| (6) |6|1|1|
| (7) |7|0|0|
| (5,3) |8|4|0|
| (6,2) |8|1|0|
| (3,3,3) |9|3|0|
| (4,3,2) |9|4|0|
| (5,2,2) |9|3|0|
| (4,2,2,2) |10|4|0|
| (3,2,2,2,2) |11|4|0|

Here F is half the coefficient of x^6 in the product of (1+x^s) over all component sizes, including isolated sites. The graph has 6 edges, so u−number of nontrivial components≤6≤Σ binom(s,2). The replay below is complete. Only type (6) can repeat an unordered physical co-partner between its two respective component partitions, and at most one, by the bipartite block incidence argument in the prior proof.

## 2. A single cut with five failures cannot consume the whole surplus

Suppose the entire surplus occurs at one unordered balanced cut L|R with five internal menus U. Every pair among U fails on this cut only; every other pair has F=0. Thus any U-pair has union either (6) or (6,2). If b_i is its number of edges in L, all sums b_i+b_j lie in {0,1,5,6}: in the (6) case all edges are on one shore; in the (6,2) case five are on the six-site component and one on the other shore.

No low count (0 or1) and high count (2 or3) can coexist, and in the low case at most one menu can have count1 (otherwise pair sum2). Swapping shores, at least four of the five menus have all three edges in L, and the fifth has at least two there. The five menus thus occupy at least fourteen of the fifteen K6 edges on L.

There are seven other menus V. Each V and each U has union a seven-site tree (F=0). In particular:
1. Every nontrivial component of V must meet every wholly-L menu's support; otherwise it lies as a separate component of their union. Hence each contains a site of L.
2. Any two L sites in the same V component must be the endpoints of the at most one L edge not used by U. Indeed if their edge lies in some U, they are co-partners in both menus, contradicting the forest union. Thus at most one V component can contain two L sites, none can contain three. Every V has either exactly three sites outside L (one L site per component) or exactly two sites outside L (one extra L attachment).

Since C=3 and there are at least four wholly-L menus, some has support of size at least five. Its union with EVERY V touches just seven sites. Hence every V has at most two sites outside L, forcing the second alternative for each V. It follows that all seven V menus contain the same pair of L sites in a common component (the endpoints of the unique unused edge). But any pair of V menus has F=0, so its union is a tree and cannot repeat a co-partner. Contradiction.

This argument uses actual edge names; an aggregate cut count would permit the fivefold pattern. It applies more generally to a four-surplus carrier with C≤3.

## 3. Remaining patterns: exact overflow constraint

Let k count exceptional pairs of union shape (6), and Ftot=Σ F_ij. The table shows u_ij−7≤F_ij−2·1_{shape(6)}. Thus, since Σ d_v=58,
    Σ d_v²=410−2Σ(u_ij−7) ≥410−2Ftot+4k.
The total repeated co-partner overflow Σ_v max(0,2a_v+b_v+3c_v−11) is at most 2k. The local membership masses are Σa=24, Σb=22, Σc=12; with a≤8, b≤9, c≤3, a+b≤9, d>0.

The DP below gives exact maximum Σd² at total overflow r=0,…,20:
    382,384,390,396,400,406,414,420,426,430,432,442,444,448,462,464,468,474,476,480,486.
The remaining multiset of failure multiplicities at non-singleton cuts is one of (4,2),(3,3),(3,2,2),(2,2,2,2), and Ftot is respectively 7,6,5,4. Comparison with the required lower bound forces k≥3 in every remaining pattern. A (6) pair has six occupied edges on one shore of its unique common balanced cut, so all remaining hypothetical obstructions require at least three such literal unicyclic pairs. No rank25 closure is claimed.

## Replay

```js
function co(s){let a=[1];for(let z of s){let b=Array(a.length+z).fill(0);for(let j=0;j<a.length;j++){b[j]+=a[j];b[j+z]+=a[j]}a=b}return a[6]/2}
let out=[];
function f(n,last,a){if(!n){let u=a.reduce((a,b)=>a+b,0),c=a.length;if(u-c<=6&&a.reduce((a,b)=>a+b*(b-1)/2,0)>=6){let k=co([...a,...Array(12-u).fill(1)]);if(k<=4)out.push([u,k,a,6-u+c])}return}for(let j=2;j<=Math.min(n,last);j++)f(n-j,j,[...a,j])}
for(let u=4;u<=12;u++)f(u,12,[]);
if(out.length!==9||out.filter(x=>x[3]>0).length!==1)throw Error("table");
let A=24,B=22,C=12,R=20,opts=[];
for(let a=0;a<=8;a++)for(let b=0;b<=9;b++)for(let c=0;c<=3;c++)if(a+b<=9&&a+b+c>0){let w=Math.max(0,2*a+b+3*c-11);if(w<=R)opts.push([a,b,c,w,(a+b+c)**2])}
let D=(A+1)*(B+1)*(C+1)*(R+1),dp=new Int16Array(D).fill(-10000);dp[0]=0;
let ix=(a,b,c,r)=>((a*(B+1)+b)*(C+1)+c)*(R+1)+r;
for(let v=0;v<12;v++){let f=new Int16Array(D).fill(-10000);
 for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)for(let c=0;c<=C;c++)for(let r=0;r<=R;r++){
  let y=dp[ix(a,b,c,r)];if(y<0)continue;
  for(let [x,z,w,e,val] of opts)if(a+x<=A&&b+z<=B&&c+w<=C&&r+e<=R){let i=ix(a+x,b+z,c+w,r+e);f[i]=Math.max(f[i],y+val)}
 }dp=f}
let arr=Array.from({length:R+1},(_,r)=>dp[ix(A,B,C,r)]);
if(arr.join()!=="382,384,390,396,400,406,414,420,426,430,432,442,444,448,462,464,468,474,476,480,486")throw Error("overflow");
for(let F of [7,6,5,4])for(let k=0;k<3;k++)if(Math.max(...arr.slice(0,2*k+1))>=410-2*F+4*k)throw Error("restriction");
```

Archive lenses: [physical overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [fixed versus varying moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70), and [isolated named first-return cores](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The preceding finite moment dual [adjacent roots](https://github.com/eliottcassidy2000/each-problem/commit/a086a815994305fa04600026b297cc3e4c9b2d64) gives a different perspective on why a surplus distribution needs to be priced before closing it; the proof here goes further by using literal component intersections.
