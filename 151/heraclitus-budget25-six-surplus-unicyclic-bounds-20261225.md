# Budget25 six-surplus mixture (5,3,4): named unicyclic lower bounds

2026-12-25. After the [four-surplus full Gram exclusion](https://github.com/eliottcassidy2000/each-problem/commit/09eb1f5f45f5d0eaf9fee6d53bd1d0541338988e), consider the next mixture (A,B,C)=(5,3,4) of shapes 222,32,4 in the same connected simple 12-site graph with twelve disjoint three-edge forest menus. There are six surplus failures if every balanced cut fails at least one menu. This is a necessary-condition theorem, not the full Erdős151 conclusion.

Let F_ij be the joint unordered balanced failure count, u_ij the union support size, b_ij its cycle rank. The complete possible (nontrivial sizes; F; b) bank at F≤6, from six distinct edges, is:
(6;1;1), (5,2;5;1), (7;0;0), (4,4;6;0), (5,3;4;0), (6,2;1;0), (3,3,3;3;0), (4,3,2;4;0), (5,2,2;3;0), (3,3,2,2;5;0), (4,2,2,2;4;0), (3,2,2,2,2;4;0).
In particular F=2 is impossible, and only the two listed types have cycles. Let k and l count those two types, respectively. Then u−7≤F−2·1_(6)−5·1_(5,2). The [physical co-partner identity](https://github.com/eliottcassidy2000/each-problem/commit/a6bb742ec360e54c95b22e8e7bf15ca9e33440d7) yields
Σ d² ≥479−2Σ F+4k+10l,   Σ w≤2(k+l),
where d=a+b+c, w=max(0,2a+b+3c−11), local a≤3,b≤8,c≤4,a+b≤8,d>0 and total a=9,b=36,c=16. (Here a,b,c count memberships in components of sizes 3,2,4.)
The exact DP maximum Σd² at overflow r=0,...,12 is
437,443,449,451,459,461,469,473,477,487,491,497,503.

**No type (5,2).** If l>0, the relevant pair jointly fails on five distinct cuts. The only surplus partitions affording five nonsingleton cuts are (3,2,2,2,2) and (2,2,2,2,2,2), where the displayed numbers are multiplicities, not surplus parts. Thus ΣF≤7, l=1, k≤2. The upper bound is at most469, whereas the lower bound is at least475. Contradiction.

**At most five failures on any cut.** A cut with seven or six failures forces the respective profiles (7) or (6,2). There are at most two nonsingleton cuts so every exceptional pair has F=1. Within the cut, write each menu's number of edges on the left as x_i∈{0,1,2,3}. Each x_i+x_j is in {0,1,5,6} by the six-site and six-plus-two component bank above. No x≤1 can coexist with x≥2; after swapping sides there can be at most one x=2, all others 3. Six menus already require at least17 distinct edges on one six-site shore, impossible.

Hence remaining profiles and necessary minimum k from the exact DP (l=0) are:
| multiplicities | ΣF | min k |
|---|---:|---:|
|5,3|13|3|
|5,2,2|12|3|
|4,4|12|3|
|4,3,2|10|4|
|4,2,2,2|9|4|
|3,3,3|9|4|
|3,3,2,2|8|5|
|3,2,2,2,2|7|5|
|2,2,2,2,2,2|6|5|

For the last two profiles no pair can recur on multiple cuts: a repeat costs at least three of the ΣF occurrences, leaving fewer than five F=1 pairs. Thus both profiles now reduce to simple signed exception graphs, and require at least five positive edges in the support Gram. The concentrated profiles still need stronger exclusion.

## Exact replay
```js
function co(s){let a=[1];for(let z of s){let b=Array(a.length+z).fill(0);for(let j=0;j<a.length;j++){b[j]+=a[j];b[j+z]+=a[j]}a=b}return a[6]/2}
let out=[];
function f(n,last,a){if(!n){let u=a.reduce((a,b)=>a+b,0),c=a.length;if(u-c<=6&&a.reduce((a,b)=>a+b*(b-1)/2,0)>=6){let k=co([...a,...Array(12-u).fill(1)]);if(k<=6)out.push([u,k,a,6-u+c])}return}for(let j=2;j<=Math.min(n,last);j++)f(n-j,j,[...a,j])}
for(let u=4;u<=12;u++)f(u,12,[]);
if(out.length!==12||out.filter(x=>x[3]>0).length!==2||out.some(x=>x[1]===2))throw Error("bank");
let A=9,B=36,C=16,R=12,opts=[];
for(let a=0;a<=3;a++)for(let b=0;b<=8;b++)for(let c=0;c<=4;c++)if(a+b<=8&&a+b+c>0){let w=Math.max(0,2*a+b+3*c-11);if(w<=R)opts.push([a,b,c,w,(a+b+c)**2])}
let D=(A+1)*(B+1)*(C+1)*(R+1),dp=new Int16Array(D).fill(-10000);dp[0]=0;
let ix=(a,b,c,r)=>((a*(B+1)+b)*(C+1)+c)*(R+1)+r;
for(let v=0;v<12;v++){let f=new Int16Array(D).fill(-10000);for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)for(let c=0;c<=C;c++)for(let r=0;r<=R;r++){let y=dp[ix(a,b,c,r)];if(y<0)continue;for(let [x,z,w,e,val] of opts)if(a+x<=A&&b+z<=B&&c+w<=C&&r+e<=R){let i=ix(a+x,b+z,c+w,r+e);f[i]=Math.max(f[i],y+val)}}dp=f}
let arr=Array.from({length:R+1},(_,r)=>dp[ix(A,B,C,r)]);
if(arr.join()!=="437,443,449,451,459,461,469,473,477,487,491,497,503")throw Error("overflow");
for(let [F,m] of [[13,3],[12,3],[10,4],[9,4],[8,5],[7,5],[6,5]])for(let k=0;k<m;k++)if(Math.max(...arr.slice(0,2*k+1))>=479-2*F+4*k)throw Error("bound");
```

Archive lenses: [relative acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [named bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The next task is signed sparse graph Gram enumeration in the two dispersed profiles; no general rank25 or unrestricted #151 proof is claimed.
