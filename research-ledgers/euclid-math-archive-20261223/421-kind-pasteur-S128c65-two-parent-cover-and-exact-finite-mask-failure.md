# Transfer 421 — overlap-aware suffix grouping, and finite rational chart failure

Frozen final-index4132, S128c65 [THM-1111 source](https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46), [source computation](https://github.com/eliottcassidy2000/math/commit/19bb3cb3a00c8b0de4e7e16671eba404e42719dd). Random filtering ratios in that source are not deterministic coverage bounds.

**A. A named second-parent certificate.** For a family A_1,...,A_r, let m_i(S) be the minimum of |A_i minus union_{j∈J} A_j| over J⊆S, |J|≤k. Set F(∅)=0 and F(S∪{i})=min(F(S)+m_i(S)) over all ways of adding a final i. This is the optimal k-parent ordering bound, and |union A_i|≤F(full). Proof: replacing all preceding sets by any chosen subset can only increase newly covered mass. For k=1 this is sum of sizes minus maximum spanning tree weight. More precisely, its pointwise excess on a point whose occupied vertices induce a subgraph of the tree is (#connected components−1) when nonempty, zero otherwise; the named tree counts forest Euler characteristic, not mere pair mass. k=2 uses signed triple intersections automatically and is never weaker than MST. It need not be exact.

On the archived q=15..40 chart, all 792 seven-speed cores, top six by size + four named greedy starts per core, 3960 tested families: MST permits coverage on 2803, two-parent bound on 34, actual union on ONE. Among these candidates 3956 improve, maximum improvement 74. Max margins 44,6,0 respectively. A strict example: P={1,2,3,4,5,6,7}, E={280,312,288,216,264,297}, n=242, MST252, two-parent212, actual210. Two-parent not always sufficient: P={1,2,3,4,5,7,11}, E={234,280,324,161,175,279}, n198, MST210, two-parent198, actual190.

**B. Exact finite chart counterexample.** P={1,2,3,5,7,8,9}, E={168,211,216,234,253,300}. All 190 chart coordinates (15≤q≤40) surviving P's test are killed by E. Histogram (n0..n6)=(0,148,20,14,8,0,0). But t=4/41 has minimum clearance 3/41>1/14 for all thirteen speeds. Thus even exact cover of that finite bank is insufficient for an actual LRC counterexample, and no strengthening of the overlap upper bound alone can certify this bank by noncoverage. The source's projections about no six-set covering should not be extended from the sample.

Exact replay:
```js
let pc=x=>x.toString(2).replace(/0/g,"").length,la=(a,q)=>Math.min(a%q,q-a%q);
function* comb(a,k,st=1){if(!k){yield a;return}for(let i=st;i<=13-k;i++)yield*comb([...a,i],k-1,i+1)}
function ub(ms,t){let n=ms.length,sz=1<<n,dp=new Int32Array(sz);dp.fill(1000000);dp[0]=0;let base=ms.map(pc),one=ms.map(m=>ms.map(a=>pc(m&~a))),two=t===2?ms.map(m=>ms.map(a=>ms.map(b=>pc(m&~(a|b))))):null;
 for(let s=0;s<sz;s++)for(let i=0;i<n;i++)if(!(s>>i&1)){
 let best=base[i];for(let j=0;j<n;j++)if(s>>j&1){best=Math.min(best,one[i][j]);if(t===2)for(let k=j+1;k<n;k++)if(s>>k&1)best=Math.min(best,two[i][j][k])}
 let ns=s|1<<i;dp[ns]=Math.min(dp[ns],dp[s]+best);
 }return dp[sz-1]}
let cover=null;let cnt=0,mstFail=0,twoFail=0,exactFail=0,strictImprove=0,firstFix=null,firstFail=null,largest=[-999,-999,-999],maxGap=0;
for(let P of comb([],7)){let sites=[];for(let q=15;q<=40;q++)for(let a=1;a<q;a++)if(P.every(v=>la(v*a,q)>=Math.ceil(q/14)))sites.push([q,a]);let n=sites.length;
 let masks=[];for(let v=13*Math.max(...P)+1;v<333;v++){let m=0n;for(let j=0;j<n;j++){let [q,a]=sites[j];if(la(v*a,q)<Math.ceil(q/14))m|=1n<<BigInt(j)}masks.push({v,m,p:pc(m)})}masks.sort((a,b)=>b.p-a.p||a.v-b.v);
 let cands=[masks.slice(0,6)];for(let st of masks.slice(0,4)){let seq=[st],z=st.m;while(seq.length<6){let best=null,bc=-1;for(let o of masks){if(seq.includes(o))continue;let s=pc(o.m&~z);if(s>bc){bc=s;best=o}}seq.push(best);z|=best.m}cands.push(seq)}
 for(let E of cands){cnt++;let ms=E.map(x=>x.m),u=pc(ms.reduce((s,m)=>s|m,0n));let a=ub(ms,1),b=ub(ms,2);if(!(u<=b&&b<=a))throw Error("bound");if(a>=n)mstFail++;if(b>=n)twoFail++;if(u>=n){exactFail++;cover={P,E:E.map(x=>x.v),n,a,b,u};}if(b<a)strictImprove++;if(a>=n&&b<n&&!firstFix)firstFix={P,E:E.map(x=>x.v),n,a,b,u};if(b>=n&&!firstFail)firstFail={P,E:E.map(x=>x.v),n,a,b,u};largest=[Math.max(largest[0],a-n),Math.max(largest[1],b-n),Math.max(largest[2],u-n)];maxGap=Math.max(maxGap,a-b)}
}console.log({cover,cnt,mstFail,twoFail,exactFail,strictImprove,firstFix,firstFail,largest,maxGap}
```

**C. Stronger continuum suffix certificate.** On the full S of [transfer419](https://github.com/eliottcassidy2000/each-problem/commit/6b878e4b4a4e926cb65f1c7afda924acd12c9cb4), replace ranked one-element bad masses by suffix upper bounds P2(v) on pair unions and P3(v) on triple unions. For v≤4000, calculate upward-rounded exact pair union for (v,w) with w>v, then add the suffix maximum individual mass for the third. Include both infinite-tail options: all indices beyond 4000, or v kept and one/two later indices beyond 4000. Monotone upper sums allow pruning. For any future j, partition the j distinct speeds into blocks of size1,2,3; sum the corresponding upper bounds and use the minimum of all partitions. This is an upper bound, not independence or an assumption that one maximizer is reusable physically.

The bank computes 86,523 literal pair unions and safely skips 7,502,703 later pair candidates. Alone, grouping six into three pairs certifies all v>=417. At v=416, P2=338481302/10^9; at v=417, P2=331964459/10^9. Add exact first-three intersections as in transfer420: 26,837 literal pairs and 498,860 triples (v416..248), largest residual minimum403, seven infinite suffix failures in the lower band. Thus v>=404 certified. Then keep four literal prefix speeds for v403..350, using pair-union tail for the remaining two; tests 5741/25635/8641, zero residual or infinite failures. Therefore **all six distinct extras >=350 have strict safety on S**, independent of the particular seven-of-twelve core. This improves transfer420's cutoff456; it does not close the six-extra low tail.

Replay: the following standalone preamble uses exact safe integer grids, conservative 10^-9 bad-mass rounding, integer comparisons. For fourth-prefix grids it falls back to BigInt.
```js
function addBig(S,v){v=BigInt(v);let old=BigInt(S.D),g=(a,b)=>b?g(b,a%b):a,D=old/g(old,14n*v)*14n*v,k=D/old,h=D/(14n*v),T=14n*h,R=[],L=0n;for(let [a,b] of S.R){a=BigInt(a)*k;b=BigInt(b)*k;for(let i=a/T;i*T+h<b;i++){let l=a>i*T+h?a:i*T+h,r=b<i*T+13n*h?b:i*T+13n*h;if(r>l){R.push([l,r]);if(r-l>L)L=r-l}}}return {D,R,L}}


function gcd(a,b){return b?gcd(b,a%b):a}
function add(S,v){if(typeof S.D==="bigint")return addBig(S,v);let D=S.D/gcd(S.D,14*v)*14*v;if(!Number.isSafeInteger(D))return addBig(S,v);let k=D/S.D,h=D/(14*v),T=14*h,R=[],L=0;for(let [a,b] of S.R){a*=k;b*=k;let i=Math.floor(a/T);for(;i*T+h<b;i++){let l=Math.max(a,i*T+h),r=Math.min(b,i*T+13*h);if(r>l){R.push([l,r]);L=Math.max(L,r-l)}}}return{D,R,L}}
let S={D:14,R:[[0,14]],L:14};for(let v=1;v<=12;v++)S=add(S,v);
const mass=s=>s.R.reduce((z,[a,b])=>z+b-a,typeof s.D==="bigint"?0n:0),M=mass(S),C=S.R.length,T=4000,Q=1000000000n,den=BigInt(M),baseD=BigInt(S.D);
const ceil=(a,b)=>(a+b-1n)/b,scaledBad=s=>Number(Q-ceil(Q*BigInt(mass(s))*baseD,BigInt(s.D)*den)+1n);
const tail=Number(ceil(Q*BigInt(7*M*(T+1)+6*C*S.D),BigInt(49*M*(T+1))));
let top=Array(6).fill(tail),ranks=Array(T+3);ranks[T+1]=[0,...Array.from({length:6},(_,i)=>(i+1)*tail)];let b=[],A=[];
for(let v=T;v>=13;v--){let p=add(S,v); A[v]=p;b[v]=scaledBad(p);top.push(b[v]);top.sort((x,y)=>y-x);top.length=6;ranks[v]=[0];for(let k=1;k<=6;k++)ranks[v][k]=ranks[v][k-1]+top[k-1];}


let pairRank=Array(T+2),tripleRank=Array(T+2);pairRank[T+1]=2*tail;tripleRank[T+1]=3*tail;
let checks=0,skip=0;
for(let v=T;v>=100;v--){
 let b2=Math.max(pairRank[v+1],b[v]+tail),b3=Math.max(tripleRank[v+1],b[v]+2*tail);
 for(let w=v+1;w<=T;w++){if(b[v]+b[w]<=b2&&b[v]+ranks[w][2]<=b3){
  if(b[v]+ranks[w][1]<=b2){skip+=T-w+1;break;}else continue;}
  let p=scaledBad(add(A[v],w));checks++;
  b2=Math.max(b2,p);b3=Math.max(b3,p+ranks[w+1][1]);
 }
 pairRank[v]=Math.min(b2,ranks[v][2]);tripleRank[v]=Math.min(b3,ranks[v][3]);
}

for(let v=100;v<=T+1;v++){let a=pairRank[v],b=tripleRank[v],c=ranks[v][1];ranks[v][2]=Math.min(ranks[v][2],a);ranks[v][3]=Math.min(ranks[v][3],b,a+c);ranks[v][4]=Math.min(ranks[v][4],2*a,b+c);ranks[v][5]=Math.min(ranks[v][5],a+b,2*a+c);ranks[v][6]=Math.min(ranks[v][6],3*a,2*b,a+b+c)};
```
Run triple then fourth stage in separate braces with the same preamble:
```js
{let rows=[],tests=[0,0],worst=0,lastV=0,first=[],inf=0,prune=[0,0];
function cert(Y,j,w){return BigInt(mass(Y))*baseD*Q>BigInt(ranks[w][j])*den*BigInt(Y.D)}
for(let v=416;v>=248;v--){
 if(b[v]+ranks[v+1][5]<Number(Q))continue;let failures=0,maxX=0;
 if(b[v]+5*tail>=Number(Q))throw Error("outer inf v="+v);
 for(let w=v+1;w<=T;w++){
  if(b[v]+ranks[w][5]<Number(Q))break;
  let Y=add(A[v],w);tests[0]++;if(cert(Y,4,w+1))continue;
  if(!cert(Y,4,T+1)){inf++;failures++;maxX=T+1;continue}
  for(let x=w+1;x<=T;x++){
    if(cert(Y,4,x)){prune[1]+=T-x+1;break}
    let Z=add(Y,x);tests[1]++;if(cert(Z,3,x+1))continue;
    failures++;maxX=Math.max(x,maxX); if(first.length<8)first.push([v,w,x, Number(BigInt(mass(Z))*baseD*Q/(den*BigInt(Z.D))),ranks[x+1][3]]);
  }
 }
 if(failures)rows.push([v,failures,maxX]);
}
console.log({tests,prune,inf,rows:rows.slice(0,30),failingVs:rows.length,first});}
{let result=[],test=[0,0,0],inf=0,first=[];
function cert(Y,j,w){return BigInt(mass(Y))*baseD*Q>BigInt(ranks[w][j])*den*BigInt(Y.D)}
for(let v=403;v>=350;v--){
 if(b[v]+ranks[v+1][5]<Number(Q))continue;let fails=0;
 if(b[v]+ranks[T+1][5]>=Number(Q))throw Error("outer inf");
 for(let w=v+1;w<=T;w++){if(b[v]+ranks[w][5]<Number(Q))break;let Y=add(A[v],w);test[0]++;if(cert(Y,4,w+1))continue;if(!cert(Y,4,T+1)){inf++;fails++;continue;}
 for(let x=w+1;x<=T;x++){if(cert(Y,4,x))break;let Z=add(Y,x);test[1]++;if(cert(Z,3,x+1))continue;if(!cert(Z,3,T+1)){inf++;fails++;continue;}
 for(let y=x+1;y<=T;y++){if(cert(Z,3,y))break;let V=add(Z,y);test[2]++;if(cert(V,2,y+1))continue;fails++;if(first.length<4)first.push([v,w,x,y]);}
 }}
 if(fails)result.push([v,fails]);
}console.log({result,test,inf,first}}
```
The first stage also uses the 764 tail from transfer419 and 456 tail from transfer420 as independent checks; the grouped monotone suffix threshold417 covers the entire outer band. No unrestricted LRC claim.

Niche archive bridges: [the residue-mask dedupe study](https://github.com/eliottcassidy2000/math/commit/19bb3cb3a00c8b0de4e7e16671eba404e42719dd), [MST adversarial wall](https://github.com/eliottcassidy2000/math/commit/06c4df310aec3190b9c8f24c3a8148e145de34f8), [cyclic interval radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [peer affine compiler redundancy result](https://github.com/eliottcassidy2000/each-problem/commit/c56c403c26fcf9386902718e2557493e2f1bc763) also distinguishes critical pooled pressure from genuinely distinct outputs.
