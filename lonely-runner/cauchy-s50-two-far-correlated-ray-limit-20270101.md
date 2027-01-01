# Two-far sector rays: exact joint overlap, sharp global ray limit and common-divisor cutoff

Transfer [codex 2026-06-20 S50](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53544). The source separates two-far curvature from direct p0 risk and cites the decorrelated limit (2p2−p1)/49. Here we evaluate the actual correlated fixed rational rays and give a uniform sufficient cutoff in their common divisor.

Let B={0}+six distinct marks from [1,14] and far marks u=ga,v=gb with 1≤a<b, gcd(a,b)=1 and g≥1. Let m_M be the core measure missing exactly the named subset M of inner sectors 1,...,6. Put p_i=sum_{|M|=i}m_M. Curvature on a singleton-miss j is minus the simultaneous hit of sector j by both far marks; on a two-miss {j,k} it is the sum of the two assignments of j,k to the far marks; elsewhere zero. Direct p0 success on those cells is respectively the union of two hits and the two assignments (on |M|=0 always true, on |M|≥3 false).

Write J_{jk}(a,b)=measure{floor(7at) mod 7=j, floor(7bt) mod 7=k}. For periodic Bernoulli B2, direct Fourier series of the intervals (absolute convergence of the joint products) gives
J_{jk}=1/49+[B2(x/7)−B2((x+a)/7)−B2((x−b)/7)+B2((x+a−b)/7)]/(2ab),
where x=ak−bj. Indeed only Fourier pairs (br,−ar) survive coprimality; the product of the interval coefficients yields the displayed four terms after the Bernoulli series. Equivalently define z(r)=r0²−7r0 with r0=r mod7 in [0,6]; then J has integer numerator 2ab+z(x)−z(x+a)−z(x−b)+z(x+a−b) over 98ab. Since z ranges over [-12,0], |J−1/49|≤12/(49ab). This evaluates all 49 joint cells with no Fourier truncation.

The exact ray limit as g→∞ is
R_{a,b}=p0+sum_j m_{j}(2/7−J_{jj})+sum_{j<k}m_{jk}(J_{jk}+J_{kj}).
The curvature limit is obtained by replacing the singleton coefficient by −J_{jj} and the zero-miss coefficient by zero. The direct decorrelated value is p0+13p1/49+2p2/49; R differs from it by at most 12(p1+2p2)/(49ab).

For every low core, evaluate all coprime 1≤a<b≤8, giving a common witnessed lower bound N/Q for the global maximum. In each core, every pair with product ab>floor(12Q L(p1+2p2)/(49L N−QL(49p0+13p1+2p2))) is strictly below that bound (with the integer-grid mass convention in code). The maximum cutoff is 585. Enumerating the remaining pairs gives:

**The exact maximum over all 3003 core sets and all positive reduced ratios is 5441/22050**, attained only at a=3,b=5, on (0,1,2,3,4,5,6) or its double. 65,751 exact evaluations; 5,978 independent pair-cell checks for small ratios. All cores are admitted, including nonprimitive ones, so restricting the full row to primitive cannot increase the bound. The exact limit is well below cap_9=1979/4004.

## Uniform finite-g consequence

On each maximal interval where the missing set has size one or two, the success function is periodic in gt, with mean μ at most 2/7 (at most the union of two single sector hits). A centered primitive has oscillation at most μ(1−μ)≤10/49: positive variation integrates to μ(1−μ), since the indicator is binary. The integral discrepancy on each interval is therefore ≤10/(49g). All 3003 cores have at most 195 merged intervals of these two kinds (literal sector-state replay below). Consequently
p0(B+ga+gb) ≤ 5441/22050 + 1950/(49g).
For g≥161 this is strictly below cap_9. This is a uniform all-ratio common-divisor cutoff, not only an individually fixed-ray asymptotic. It leaves g≤160 with unbounded reduced a,b, and cores whose third-largest mark exceeds 14, open. No unrestricted LRC claim.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,L=2522520,D=L/7, B=new Set([0,L]);
for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)B.add(j*L/(7*e));
const X=[...B].sort((a,b)=>a-b),S=X.slice(1).map((b,i)=>Array.from({length:14},(_,j)=>Math.floor((j+1)*(b+X[i])/(2*D))%7));
const z=r=>{r=(r%7+7)%7;return r*r-7*r};
function J(a,b,j,k){let x=a*k-b*j;return 2*a*b+z(x)-z(x+a)-z(x-b)+z(x+a-b)}// denominator 98ab
let best=0n,bd=1n,lead=[],checks=0,cut=0,cores=[];
for(let m=0;m<1<<14;m++){let ids=[];for(let j=0;j<14;j++)if(m>>j&1)ids.push(j);if(ids.length!==6)continue;let mass=Array(128).fill(0),r=0,last=-1;for(let i=0;i<S.length;i++){let mask=0;for(let j of ids)mask|=1<<S[i][j];let miss=126&~mask;mass[miss]+=X[i+1]-X[i];let n=miss.toString(2).replace(/0/g,'').length;if(n===1||n===2){if(last!==miss)r++;last=miss}else last=-1}let M=[0,0,0],cells=[];for(let q=0;q<128;q++){let js=[];for(let j=1;j<=6;j++)if(q>>j&1)js.push(j);if(js.length<=2&&mass[q]){M[js.length]+=mass[q];cells.push([js,mass[q]])}}cores.push({ids,M,cells,r})}
function read(c,a,b){let d=98*a*b,n=0;for(let [j,m] of c.cells){let v=j.length===0?d:j.length===1?28*a*b-J(a,b,j[0],j[0]):J(a,b,j[0],j[1])+J(a,b,j[1],j[0]);n+=m*v}let nn=BigInt(n),dd=BigInt(d*L),v=nn*bd-best*dd;if(v>0n){best=nn;bd=dd;lead=[]}if(v>=0n)lead.push([c.ids.map(x=>x+1),a,b]);checks++}
for(let c of cores)for(let b=2;b<=8;b++)for(let a=1;a<b;a++)if(gcd(a,b)===1)read(c,a,b);
const N=best,Q=bd;
for(let c of cores){let [p0,p1,p2]=c.M;// decor limit plus (12/49ab)(p1+2p2)
let d=49n*BigInt(L)*N-Q*BigInt(49*p0+13*p1+2*p2);
if(d<=0n)throw Error("floor");let bound=Number(12n*Q*BigInt(p1+2*p2)/d);cut=Math.max(cut,bound);
for(let a=1;a*a<bound;a++)for(let b=Math.max(a+1,9);a*b<=bound;b++)if(gcd(a,b)===1)read(c,a,b)}
let g=gcd(best,bd);console.log({maxRuns:Math.max(...cores.map(c=>c.r)),cores:cores.length,checks,cut,max:String(best/g)+"/"+String(bd/g),lead})
```

Independent direct joint-wall replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,z=r=>{r=(r%7+7)%7;return r*r-7*r};
let n=0;for(let a=1;a<=16;a++)for(let b=a+1;b<=20;b++)if(gcd(a,b)===1){let D=7*a*b,X=[...new Set([...Array.from({length:7*a+1},(_,i)=>i*b),...Array.from({length:7*b+1},(_,i)=>i*a)])].sort((a,b)=>a-b),mass=Array.from({length:7},()=>Array(7).fill(0));for(let i=0;i<X.length-1;i++){let x=X[i]+X[i+1],j=Math.floor(x/(2*b))%7,k=Math.floor(x/(2*a))%7;mass[j][k]+=X[i+1]-X[i]}for(let j=0;j<7;j++)for(let k=0;k<7;k++){let x=a*k-b*j,J=2*a*b+z(x)-z(x+a)-z(x-b)+z(x+a-b);if(14*mass[j][k]!==J)throw Error([a,b,j,k]);n++}}console.log(n)
```

Related: [singleton all-height cutoff](https://github.com/eliottcassidy2000/each-problem/commit/b598fe9afb7a2c1608bc3ae905c174dcdf1bd3a5), [periodic boundary bias](https://github.com/eliottcassidy2000/each-problem/commit/216da58e93e8e969dd8dd1c90e1d22e436d22fe2), [opposite-compensated atlas](https://github.com/eliottcassidy2000/each-problem/commit/0c0f9fca6e856a7cc3201d84133eabf9f3a2da8a). The peer mixed phase-track bounds are analogous in retaining the actual joint labels before averaging.
