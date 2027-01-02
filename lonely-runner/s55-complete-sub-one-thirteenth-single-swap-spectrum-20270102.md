# S55: complete sub-1/13 spectrum of arbitrary-height AP13 single swaps

Actual [S55 close](https://github.com/eliottcassidy2000/math/commit/232143334a6b0603d207aa67aa012649b9f73d50) correctly concludes the local divisor/residue battery is insufficient, but its printed M values at 12->48 and 12->60 are incorrect. The earlier [exact penultimate multiple spectrum](https://github.com/eliottcassidy2000/each-problem/commit/29a848ab36b5a5fedfa267dc822ff511021141db) already supplies the corrected values. We strengthen the [all-height one-swap census](https://github.com/eliottcassidy2000/each-problem/commit/83bc89433b070e2debe18c8ed68e76864b204da9) to the entire first accumulation spectrum.

For V_{r,w}={1,...,13}\{r} union {w}, 1<=r<=13, w>=14, the complete pairs satisfying M(V)<=1/13 are:
- r<=12: exactly (r,w,M)=(6,69,3/40), (10,20,2/27), (12,24,1/14), (12,36,3/41), (12,48,4/53), (12,60,1/13).
- r=13: if w=13j, j>=2, then M=j/(13j+1), strictly below 1/13; otherwise M=1/13.

In particular the first positive strict margin in the full one-swap family is 3/41-1/14=1/574, at the unique row 12->36; the next four distinct spectral values are 2/27,3/40,4/53,5/66. The infinite tail j/(13j+1) accumulates at 1/13, and these are ALL one-swap values below that first accumulation. This is not a classification of arbitrary lifts of the cofinite residue shadow or all 13-speeds.

## 1. A stronger collar: directly at 1/13

For each r<=12 take the strictly safe piece of the punctured original core C_r at h=1/13. The table gives a longest interval (reflection choice in [0,1/2]), its length, and floor(2h/length):
```
r   open endpoints             length       cap
1   1/26,12/169                11/338        4
2   79/169,25/52                9/676       11
3   9/26,51/143                 3/286       14
4   27/104,38/143               7/1144      25
5   27/130,25/117               7/1170      25
6   9/52,25/143                 1/572       88
7   7/52,25/169                 9/676       11
8   14/117,12/91               10/819       12
9   14/65,38/169                8/845       16
10  27/91,51/169                6/1183      30
11  14/39,19/52                 1/156       24
12  27/65,38/91                 1/455       70
```
Each interval is verified exactly by cutting at the danger arc endpoints for the actual speed set. If w>cap, its closed h-danger components have length 2h/w smaller than the open core interval. No connected interval can be contained in that disjoint family of smaller closed arcs, giving a strict time at threshold 1/13. Hence only the finite w bank from 14 through each cap needs an exact maximum, 188 pairs.

For a maximum of the minimum of finitely many triangle waves, an increasing/decreasing contact gives a denominator v+u, including v=u for a cusp. On the half-circle evaluate every k/(v+u), 1<=2k<=v+u, using exact integer residues. The table and the following replay yield exactly the six listed rows. In particular old S55's 12->36,48,60 values are respectively 3/41,4/53,1/13, NOT 3/41,3/41,4/53.

## 2. The final-hole infinite arm

For r=13 the core is 1,...,12, whose maximum is 1/13 by Dirichlet. If w is not divisible by 13, at t=1/13 the full set attains this height.

If w=13j, the [exact AP Farey-tent formula](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38) says its only cores above 1/14 occur on the tents at p/13, with descending side slopes the two Farey parent denominators, hence each at least one. At distance delta from p/13, the core is at most 1/13-delta and added clock distance at most w*delta. Thus M<=w/[13(w+1)]=j/(13j+1) (other cells max<=1/14, smaller for j>=2). Equality is attained on the slope-one side at t=j/(13j+1), also directly: v*t lies between j/(13j+1) and 12j/(13j+1) for 1<=v<=12, and w*t has distance j/(13j+1). The slope-one Farey contact occurs uniquely up to reflection, so the only maximizing times here are t=j/(13j+1) and 1-t. Thus the full infinite spectrum is exact.

## 3. Replay (all integer comparisons)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},cmp=(A,B)=>A[0]*B[1]-B[0]*A[1];
let T=[],tests=0,small=[],equal=[];
for(let r=1;r<=12;r++){
 let S=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==r),cuts=[[0,1],[1,2]];
 for(let v of S)for(let k=0;k<=v;k++)for(let s of [-1,1]){let p=k*13+s,q=13*v;if(p>0&&2*p<q)cuts.push(red(p,q))}
 cuts.sort(cmp);let C=cuts.filter((c,i)=>!i||cmp(c,cuts[i-1])!==0),best=[0,1],L=null;
 for(let j=0;j<C.length-1;j++){let a=C[j],b=C[j+1],p=a[0]*b[1]+a[1]*b[0],q=2*a[1]*b[1];let ok=S.every(v=>{let z=p*v%q;return 13*Math.min(z,q-z)>q});
  if(ok){if(!L)L=a;let len=red(b[0]*L[1]-L[0]*b[1],b[1]*L[1]);if(cmp(len,best)>0)best=len}else L=null
 }
 if(!best[0])throw Error("missing collar");
 let cap=Math.floor(2*best[1]/(13*best[0]));T.push(cap);
 for(let w=14;w<=cap;w++){let V=[...S,w],bn=0,bd=1;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let d=V[i]+V[j];for(let k=1;2*k<=d;k++){
 let m=d;for(let v of V){let z=v*k%d;m=Math.min(m,z,d-z)}if(m*bd>bn*d){bn=m;bd=d}
 }}
 tests++;if(13*bn<bd)small.push([r,w,red(bn,bd)]);if(13*bn===bd)equal.push([r,w])
 }}
if(JSON.stringify(T)!=="[4,11,14,25,25,88,11,12,16,30,24,70]"||tests!==188||
 JSON.stringify(small)!=="[[6,69,[3,40]],[10,20,[2,27]],[12,24,[1,14]],[12,36,[3,41]],[12,48,[4,53]]]"||
 JSON.stringify(equal)!=="[[12,60]]")throw Error("spectrum");
```
This is an all-height quantitative isolation result, not a finite check merely at 1/14. The universal unrestricted LRC remains separate.
