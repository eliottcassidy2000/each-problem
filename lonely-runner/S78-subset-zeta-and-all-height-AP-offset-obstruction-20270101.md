# S78 transfer: simultaneous subset-zeta coverage, generalized-doublet scope

Actual [S78 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1241-from-monad-explorer-2026-06-21-codex-s78-hyp-2810-exact-gene.md), [literal source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_genuinewide_generalized_doublet_exact_codex_s78.py), [p0 and Q source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadA_regime_dichotomy_kpswf8.py). The source enumerates k=10,11,12 and spans <=18,20, with the reported k11 candidate at span22 requiring the larger bank. Its profile tournament is oriented by a totally ordered scalar maximum with lexicographic tie-break, so it is automatically transitive: the Hamilton path supplies no independent bound.

## All named subsets with one wall sweep
Let W be a positive integer, D=7 lcm(1,...,W), universe U={1,...,W}. For a core E={0}∪A with A⊆U, p0(E) is the measure on [0,1) where every sector 1,...,6 is attained by floor(7 e x) mod7 for e∈A. One common wall partition by all coordinates in U works simultaneously for every A. For each open cell C of length w_C/D, let L_s(C)⊆U be the set of coordinates in sector s. Then
  1[p0-event on A,C] = Σ_{J⊆{1,...,6}} (-1)^|J| 1[A⊆U \ union_{s∈J} L_s(C)]
by ordinary inclusion–exclusion. Define an integer register F(V), V⊆U, initialized to zero, and charge (-1)^|J| w_C at V=U\union L_s(C) for every cell and J. The superset Boolean zeta transform G(A)=Σ_{V⊇A}F(V) gives **exactly D p0({0}∪A) for every A**. Standard in-place transform: for each bit i and each mask A not containing i, add G(A∪{i}) to G(A). Wall formation needs O(W #cells), IE bank 64 #cells, transform O(W2^W) additions, memory O(2^W). This replaces per-row sweep by one common transform. The same method gives all named missing-sector factorial moments: accumulate positive charges for each |J|=j separately, yielding D∫binom(C_A(x),j)dx, where C_A is the number of missing inner sectors. Binomial inversion recovers the full histogram; the alternating sum at z=-1 recovers p0.

All operations on ticks are exact. For W≤24, D≤37479602160 and total absolute signed initial weight is 64D<2^53. Intermediate zeta entries are sums of disjoint subsets of original F entries, hence bounded by 64D too; midpoint floor products are within the safe integer range and the gap from any nonintegral quotient to the next integer is ≥1/(2D), well above floating error in the stated ranges. One can use BigInt if extending farther.

## Guard and exact Q
Source calls E genuine-wide iff primitive, anchor0, max(E)>14, and every single deletion, including anchor, has (max-min)/gcd(absolute remaining coordinates)>14. This is not the same as first translating each deletion to start at zero; that difference is recorded explicitly. Q for k is the uniform one-port plateau of B={0,...,k-2}: (7m0+m1)/7 where m_i is the measure of i missing sectors. Compute Q from the same wall partition. Test strict 7G(A)> D·7Q by integer comparison. Filter E only after the entire zeta transform. For full primitive E, deleting anchor leaves gcd 1; the other tests are exactly checked by prefix/suffix gcd.

## Exact census and scope correction

Every row below uses the literal source guard (not the superficially similar translated-deletion guard). In particular the W20 source counts k10,11,12 match independently: 134502,162633,156939, with 0,0,7 strict over-Q. Changing the anchor-deletion test to translate first removes 10,1,0 rows respectively, all below Q. The W22,23,24 whole banks are:

| span at most | k8 genuine / over Q | k9 | k10 | k11 | k12 |
|---:|---:|---:|---:|---:|---:|
| 22 | 121142 / 3 | 264846 / 0 | 450555 / 0 | 616000 / 0 | 690295 / 7 |
| 23 | 189295 / 4 | 428197 / 0 | 764154 / 0 | 1109361 / 0 | 1334928 / 7 |
| 24 | 278195 / 4 | 660603 / 0 | 1244335 / 0 | 1920512 / 0 | 2476321 / 7 |

The unique global maximum of each k is unchanged from span22 through span24. Here E is written with the anchor:

| k | max p0 | maximizer E | far count |
|---:|---:|---|---:|
| 8 | 82169/366520 | 0,2,5,8,11,14,17,20 | 2 |
| 9 | 69639/217360 | 0,1,4,7,10,13,16,19,22 | 3 |
| 10 | 1301/2940 | 0,1,2,3,4,5,6,7,21,22 | 2 |
| 11 | 463/882 | 0,2,4,6,7,8,10,12,14,18,21 | 2 |
| 12 | 238949/388080 | 0,2,4,6,8,9,10,11,12,14,16,18 | 2 |

Q8=289/1470, Q9=621/1715, Q10=1229/2744, Q11=65599/123480, Q12=14873/24696. For k10–12 the reported two-port pattern holds across all 24-span rows, and the k12 seven strict over-Q cases are exactly the W20 list. However it cannot be extended unqualifiedly to k8 or k9: at k9 the actual maximum uses THREE far sites; at k8 two of the four strict over-Q rows at W24 use THREE far sites. The arithmetic structure of those exceptional rows leads to the following all-height theorem.

## All-height primitive translated 3-progressions at k8

Let E_a={0,a,a+3,...,a+18}, a≥1 integer and gcd(a,3)=1. Every row is primitive and passes the source's genuine-wide guard. Every deletion of a positive site leaves two adjacent progression members of difference 3, hence gcd1, and span at least a+15>14. Deletion of anchor preserves gcd1 and span18. The exact list of a for which p0(E_a)>Q8 is **1,2,4,5,8,11,13**, with respective values

| a | mass | far count |
|---:|---:|---:|
| 1 | 213159/968240 | 2 |
| 2 | 82169/366520 | 2 |
| 4 | 2189437/10650640 | 3 |
| 5 | 839961/4214980 | 3 |
| 8 | 1671191/8429960 | 4 |
| 11 | 11204782/56751695 | 5 |
| 13 | 81236037/412712300 | 6 |

There are no equalities and the unique maximum over this entire primitive progression family is attained at a=2. In particular the literal 2-port profiler is not a universal k=8 near-Q principle even though it works in the specified k10–12 bank.

Proof: use common fast phase u={a x}. At a fixed x, the vertical walls for seven progression entries are u=c/7-3jx (j=0,...,6), retaining representatives in [0,1]; include endpoints u=0,1. The order changes only at x=i/(21d), 1≤d≤6 (coincident slopes are parallel). Thus a common grid D=1260 cuts x into 252 open cells. At midpoint, each success interval (all six inner sectors covered, anchor supplies sector0) has a lower and upper affine wall. Merge adjacent success intervals inside a cell. Exact census: 711 live intervals. The total integrated vertical widths are 611280/(2D²)=283/1470, because each width is affine on its cell and midpoint is exact. That plateau lies below Q8 by 1/245.

On a success interval l(x)≤u<h(x), the actual indicator differs from the interval width by
  -({a x-l(x)}-1/2)+({a x-h(x)}-1/2).
This follows from the exact floor difference. The centered fractional-part primitive P(t)=({t}²-{t})/2 is continuous periodic with range length1/8. On every interval its primitive correction at slope a+3j is bounded by 1/[8(a+3j)]. Both endpoints together over all 711 intervals give |p0(E_a)-283/1470|≤711/(4a). Therefore a>43548 gives p0<Q8.

For each endpoint x=t/D and wall c/7-3jx, let r=((a+3j)t-cD/7) mod D in [0,D). Then P=(r²-Dr)/(2D²). For each interval subtract the primitive difference at its lower boundary and add the primitive difference at its upper boundary. Group by j, obtaining integer H_j(a mod D), so
  p0(E_a)=283/1470 + (1/(2D²)) Σ_{j=0}^6 H_j(a mod D)/(a+3j).
The periodic register has only 1260 rows; multiply by the product of seven denominators to test exactly the 29032 primitive positive integers through 43548. The seven hits above and no equality are the result. Since the tail is below Q8<the maximum, this establishes the whole infinite family. It does not establish an unrestricted seven-sector maximum.

## Reproducible code

The exact IE-zeta algorithm below was independently tested at W20,22,23,24; it also records the different translated-anchor exclusions. The AP offset result and all seven strict exceptions were independently reproduced by a separate exact Bernoulli coefficient scan.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let n=0;while(a){a&=a-1;n++}return n}function scan(W){let D=7;for(let e=1;e<=W;e++)D=D/gcd(D,7*e)*7*e;let N=2**W,all=N-1,V=new Float64Array(N),walls=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=1;j<7*e;j++)walls.add(D*j/(7*e));let X=[...walls].sort((a,b)=>a-b),Q={8:0,9:0,10:0,11:0,12:0};for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],L=Array(7).fill(0);for(let e=1;e<=W;e++)L[Math.floor(7*e*(a+b)/(2*D))%7]|=1<<(e-1);let U=[0];for(let s=1;s<7;s++)U=U.concat(U.map(m=>m|L[s]));for(let j=0;j<64;j++)V[all^U[j]]+=(pop(j)&1?-1:1)*(b-a);for(let k of [8,9,10,11,12]){let mm=(1<<(k-2))-1,t=0;for(let s=1;s<7;s++)if(!(L[s]&mm))t++;if(t===0)Q[k]+=7*(b-a);if(t===1)Q[k]+=b-a}}for(let z=1;z<N;z*=2)for(let i=0;i<N;i+=2*z)for(let j=i;j<i+z;j++)V[j]+=V[j+z];let R={};for(let k of [8,9,10,11,12])for(let w=15;w<=W;w++)R[k+":"+w]={all:0,prim:0,gw:0,over:0,byr:{},gaps:{},overList:[],translatedExclusions:0};function genuine(E){let L=E.length;if(E[L-1]-E[1]<=14)return false;let P=[0],S=Array(L+1).fill(0);for(let i=0;i<L;i++)P.push(gcd(P[i],E[i]));for(let i=L-1;i>=0;i--)S[i]=gcd(S[i+1],E[i]);for(let i=1;i<L;i++)if(E[i===L-1?L-2:L-1]<=14*gcd(P[i],S[i+1]))return false;return true}for(let m=1<<14;m<N;m++){let k=pop(m)+1;if(k<8||k>12)continue;let w=32-Math.clz32(m),r=pop(m>>14),A=R[k+":"+w];A.all++;let E=[0],g=0,j=m;while(j){let b=j&-j,e=32-Math.clz32(b);E.push(e);g=gcd(g,e);j^=b}if(g!==1)continue;A.prim++;if(!genuine(E))continue;A.gw++;let n=V[m];if(n<0||n>D||!Number.isSafeInteger(n))throw Error("zeta error");let gg=0;for(let j=2;j<E.length;j++)gg=gcd(gg,E[j]-E[1]);if(E.at(-1)-E[1]<=14*gg)A.translatedExclusions++;if(7*n>Q[k]){A.over++;A.overList.push([E,n,r])}let B=A.byr[r]??{n:-1,E:[]};if(n>B.n)B={n,E:[E]};else if(n===B.n)B.E.push(E);A.byr[r]=B;if(r===2){let g=E.at(-1)-E.at(-2);A.gaps[g]=(A.gaps[g]||0)+1}}return{W,D,Q,R}}
let result=scan(24)
for(let W of [18,20,22,23,24])for(let k of [8,9,10,11,12]){
 let rows=Object.entries(result.R).filter(([key])=>+key.split(':')[0]===k&&+key.split(':')[1]<=W).map(x=>x[1]),byr={}
 for(let v of rows)for(let [j,b] of Object.entries(v.byr)){
  if(!byr[j]||b.n>byr[j].n)byr[j]=b
  else if(b.n===byr[j].n)byr[j]={n:b.n,E:[...byr[j].E,...b.E]}
 }
 console.log({W,k,D:result.D,Qnum:result.Q[k],Qden:7*result.D,gw:rows.reduce((s,x)=>s+x.gw,0),over:rows.reduce((s,x)=>s+x.over,0),overList:rows.flatMap(x=>x.overList),byr})
}
```

Separate AP all-height replay:

```javascript
const D=1260;let W=new Set([0,D]);for(let d=1;d<=6;d++)for(let i=1;i<21*d;i++)W.add(D*i/(21*d));let X=[...W].sort((a,b)=>a-b),L=[],area=0;for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],U=[{j:0,c:0,y:0},{j:0,c:7,y:2*D}];for(let j=0;j<=6;j++)for(let r=0;r<7;r++){let x=2*D*r/7-3*j*(a+b),m=Math.floor(x/(2*D)),y=x-m*2*D;if(y>0&&y<2*D)U.push({j,c:r-7*m,y})}U.sort((a,b)=>a.y-b.y);let A=[];for(let l=1;l<U.length;l++){let p=U[l-1],q=U[l];if(p.y===q.y)continue;let mask=1,mid=p.y+q.y;for(let j=0;j<7;j++)mask|=1<<(Math.floor(7*(mid+6*j*(a+b))/(4*D))%7);if(mask===127){if(A.length&&A.at(-1).q.y===p.y)A.at(-1).q=q;else A.push({p,q})}}for(let {p,q}of A){L.push({a,b,j:p.j,c:p.c,k:q.j,d:q.c});area+=(b-a)*(q.y-p.y)}}if(L.length!==711||area!==611280)throw Error("wall census");
let bank=[];for(let r=0;r<D;r++){let H=Array(7).fill(0);function P(x,j,c){let z=((r+3*j)*x-c*(D/7))%D;if(z<0)z+=D;return z*(z-D)}for(let {a,b,j,c,k,d}of L){H[j]-=P(b,j,c)-P(a,j,c);H[k]+=P(b,k,d)-P(a,k,d)}bank.push(H)}let hits=[],ties=[],max=[0n,1n],maxa=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}for(let a=1;a<=Math.floor(L.length*245/4);a++){if(a%3===0)continue;let H=bank[a%D],den=1n;for(let j=0;j<7;j++)den*=BigInt(a+3*j);let sum=0n;for(let j=0;j<7;j++)sum+=BigInt(H[j])*(den/BigInt(a+3*j));let d=2n*BigInt(D)**2n*den,cmp=245n*sum-d,m=283n*d+1470n*sum,b=1470n*d;if(cmp>=0){let g=gcd(m,b),o={a,p:String(m/g)+"/"+String(b/g)};if(cmp===0)ties.push(o);else hits.push(o)}if(m*max[1]>max[0]*b){max=[m,b];maxa=a}}let g=gcd(...max);console.log({hits,ties,maxa,max:String(max[0]/g)+"/"+String(max[1]/g),N:L.length,cut:Math.floor(L.length*245/4)})
```
