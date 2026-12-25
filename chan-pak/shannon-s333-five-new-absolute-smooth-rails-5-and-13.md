# S333: five new absolute smooth rails with 5 and 13

**Theorem.** Every 1+c·2^A3^B is a strong tournament Hamilton-path count for c∈{5,13}, A≥3,B≥2, and for c∈{25,65,169}, A≥3,B≥1. These are exact absolute targets, not residues. They extend [S333's smooth rail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ABSOLUTE_SMOOTH_RAIL.md), which supplies c=1. No unrestricted coverage or arbitrary powers of the new primes are claimed.

## Literal words
Use an increasing spine and hubs x→y; letter d=2[x→v]+[y→v]. In a word the superscript means repetition. For k≥0,m≥1 the five exact counts are:

| spine word | H |
|---|---|
| 2^(k+1) 3^m 11322 | 1+120·2^k3^m |
| 2^(k+1) 3^m 131322 | 1+312·2^k3^m |
| 2^(k+1)33 2^m 002 | 1+200·2^k3^m |
| 2^(k+1)33 2^m 0202 | 1+520·2^k3^m |
| 2^(k+1)323 2^m 0202 | 1+1352·2^k3^m |

Factor coefficients 8·15,8·39,8·25,8·65,8·169. Both variable blocks are nonempty. The k=0,m=1 cores are strong by exact graph checks, and transitive inflation preserves strongness. The word compiler thus takes the requested exponents directly.

## Exact interpolation, not numerical extrapolation
Fix the hub order, and the set of nonempty occupied runs for each homogeneous block. There are three increasing runs between the hubs. All assignments to exactly r occupied runs of a homogeneous block of length a have the same feasibility, since all other vertices lie entirely to one side or the other in spine order and the hub contacts are constant. Filling counts r! S(a,r) are 1,2^a−2,3^a−3·2^a+3 for r=1,2,3 and a≥1. Hence H is a linear combination of i^a j^m for i,j∈{1,2,3}, a=k+1. Three positive lengths in each variable give an invertible power matrix. The literal 3×3 grids at k=0,1,2 (rows) are:
- 5: 361,1081,3241; 721,2161,6481; 1441,4321,12961.
- 13: 937,2809,8425; 1873,5617,16849; 3745,11233,33697.
- 25: 601,1801,5401; 1201,3601,10801; 2401,7201,21601.
- 65: 1561,4681,14041; 3121,9361,28081; 6241,18721,56161.
- 169: 4057,12169,36505; 8113,24337,73009; 16225,48673,146017.

Independent full endpoint DP verifies all 45 entries and strongness. The finite discovery scan checked 3,029,220 single homogeneous-run charts with up to eight fixed spine letters, using the exact paired hub-order transfer. There are 172 charts with H(m)=1+E3^m, E>0. Removing powers of two and three from E gives precisely 1,5,13,25,65,169 in that finite grammar. No E=2^A3^B for A=1,2 occurred in that bank; this does not exclude other constructions.

## Long actual backward lanes in the greedy affine map
In the [S332 odd-coordinate predecessor chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/ODD_COORDINATE_PREDECESSORS.md), H=1+c·2^A3^B with A≥4,B≥1 has exactly k=0,1 predecessors: u=(H+1)/2≡1 mod3, and v₂(3u−1)=1. k=0 gives 3H, supplied by ordinal triangle multiplication; k=1 gives 1+c·2^(A−1)3^(B+1), supplied by the same strong rail. Thus arbitrarily many successive k=1 predecessors are physically supplied, until A=3. This is the greedy affine **minus-sheet** map, not the ordinary Collatz map.

The [peer two-reservoir signed rays](https://github.com/eliottcassidy2000/each-problem/commit/133884fb2475188b68cefaec6b73e6edc8c9cf29) instead place different additive offsets at one dyadic clock. These constructions enlarge the multiplicative slopes in a single-baseline chart; neither supplies arbitrary antichain assembly.

Three historical lenses: [universal-zone deficit triangle](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) → exact algebraic ray, not fitted recurrence; [primitivity and covering-min](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) → normalize common scaling to see genuine new slope; [polynomial section](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03) → exact finite basis before infinite extrapolation. No Jacobian implication.

## Replay
```js

let maps=[];
for(let d=0;d<4;d++){let M=[];for(let order=0;order<2;order++){let u=d>>1,v=d&1;if(order)[u,v]=[v,u];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++){let f=(a,b,c)=>order*18+(a*3+b)*2+c;let t=[f(u+1,b,c)];if(b||u)t.push(f(a,v+1,c));if(c||v)t.push(f(a,b,1));M.push(t)}}maps.push(M)}
function fw(s,d){let t=new Float64Array(36);for(let i=0;i<36;i++)if(s[i])for(let j of maps[d][i])t[j]+=s[i];return t}
function bw(s,d){let t=new Float64Array(36);for(let i=0;i<36;i++)for(let j of maps[d][i])t[i]+=s[j];return t}
let st=new Float64Array(36);st[0]=st[18]=1;
let en=new Float64Array(36);for(let o=0;o<2;o++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)if(!o||b)en[o*18+(a*3+b)*2+c]=1;
function dot(a,b){let z=0;for(let i=0;i<36;i++)z+=a[i]*b[i];return z}
function H(w){let s=st;for(let d of w)s=fw(s,+d);return dot(s,en)}

function rows(w){let n=w.length,m=n+2,r=Array(m).fill(0);for(let i=0;i<n;i++){for(let j=i+1;j<n;j++)r[i]|=1<<j;let d=+w[i];if(d>>1)r[n]|=1<<i;else r[i]|=1<<n;if(d&1)r[n+1]|=1<<i;else r[i]|=1<<(n+1)}r[n]|=1<<(n+1);return r}
function count(r){let n=r.length,M=1<<n,D=new Float64Array(M*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let S=1;S<M;S++)for(let i=0;i<n;i++)if(D[S*n+i])for(let j=0;j<n;j++)if(!(S>>j&1)&&(r[i]>>j&1))D[(S|1<<j)*n+j]+=D[S*n+i];return Array.from(D.slice((M-1)*n)).reduce((a,b)=>a+b,0)}
function strong(r){for(let i=0;i<r.length;i++){let seen=1<<i;for(let t=0;t<r.length;t++)for(let v=0;v<r.length;v++)if(seen>>v&1)seen|=r[v];if(seen!==(1<<r.length)-1)return false}return true}
let rails=[[5,"2",3,"11322",120],[13,"2",3,"131322",312],[25,"233",2,"002",200],[65,"233",2,"0202",520],[169,"2323",2,"0202",1352]];
for(let [o,u,d,v,E] of rails)for(let k=0;k<3;k++)for(let m=1;m<=3;m++){let w="2".repeat(k)+u+String(d).repeat(m)+v,r=rows(w),h=count(r);if(h!==1+E*2**k*3**m||!strong(r))throw Error(w);console.log(o,k,m,h)}
// Optional complete finite discovery scout (3,029,220 charts):
let P=[[["",st]]],S=[[["",en]]];for(let n=1;n<=8;n++){let a=[],b=[];for(let [w,s] of P[n-1])for(let d=0;d<4;d++)a.push([w+d,fw(s,d)]);for(let [w,s] of S[n-1])for(let d=0;d<4;d++)b.push([d+w,bw(s,d)]);P.push(a);S.push(b)}
let keys=new Map(),nraw=0,checks=0;for(let n=0;n<=8;n++)for(let p=0;p<=n;p++)for(let [u,x] of P[p])for(let d=0;d<4;d++){let f1=fw(x,d),f2=fw(f1,d),f3=fw(f2,d);for(let [v,y] of S[n-p]){checks++;let a=dot(f1,y),b=dot(f2,y);if(a<=1||b!==3*a-2)continue;let c=dot(f3,y);if(c!==3*b-2)continue;let E=(a-1)/3;if(E%1!==0)continue;nraw++;let e=E;while(e%2===0)e/=2;while(e%3===0)e/=3;if(!keys.has(e))keys.set(e,[u,d,v,E]);}}
console.log(checks,nraw,[...keys.entries()].sort((a,b)=>a[0]-b[0]));
```

Next: multiply the *slope* instead of the whole Hamilton count with a ready physical interface, or add more than one slope while retaining precisely one baseline. The present sectors make that issue concrete and leave it open.
