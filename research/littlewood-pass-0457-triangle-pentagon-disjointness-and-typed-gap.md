# Pass 457 — Kind Pasteur S59: Paley triangle–pentagon disjointness and the actual typed order-19 gain

The [S59 archive](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) gives exact linear interval triangle co-occurrence and the interval disjoint-triangle excess. It explicitly asks for the extension to five-cycles. The [peer's variance identity](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6) refines the 3+3 comparison. The extension reverses the sign: **Paley has more 3+5 disjoint pairs than the interval at every Paley order q≥11 (q≡3 mod4 prime power).** We prove it and isolate the dominant typed contribution to the full second packing coefficient at 19.

## Exact tariff for a directed pentagon

For regular order q, let c3 count triangles, and ν=3c3/q=(q²−1)/8 be the common number through each site. For a directed simple pentagon C on five vertices define W(C)=sum of the triangle co-occurrence t(e) over its ten unordered vertex pairs, and h(C)=number of directed triangles in the induced tournament on those vertices. Then the number of triangles disjoint from C is exactly c3−5ν+W(C)−h(C), by inclusion-exclusion (a triangle cannot cover four sites of C). Thus D35=c5(c3−5ν)+Σ_C W(C)−Σ_C h(C).

For Paley t(e)=(q+1)/4, so W(C)=10(q+1)/4. For the interval, t(e) is the shorter gap and is at most m=(q−1)/2. Also 0≤h(C)≤10, a deliberately loose bound valid for all directed pentagons.

Let Δ=c5(P)−c5(I)=q(q²−1)(q−3)/96, either by the peer's c5+2D33 identity or directly from the fifth traces (no non-simple closed 5-walk in a tournament). For the direct calculation, trace5(P)=m^5+m(−1+10q−5q²)/16; trace5(I) counts bounded five-step sums jq for j=1,2 by inclusion-exclusion. Then

D35(P)−D35(I)
≥ Δ*(c3−5ν) + [10(q+1)/4−10]*c5(P) −10m*c5(I).

Replace c5(I)=c5(P)−Δ and c5(P) by the above trace divided by five. After multiplication by 11520 the right side is the polynomial with ascending coefficients
(0,−495,2490,−1045,−2220,1535,−270,5).
After shifting q=51+x its ascending coefficients are all positive:
(250518528000,107666242560,10829977440,507066200,13069080,192020,1515,5).
Thus the comparison is rigorous for all q≥51. The remaining prime powers q≡3 mod4 with 11≤q<51 are 11,19,23,27,31,43,47; exact rooted pentagon checks give strictly positive gaps respectively 154,88692,467544,1764126,5350352,67802658,133084072. In q27 use GF(3³) modulo X³−X−1 (irreducible over F3); the squares give the Paley connection set, not quadratic residues in Z/27. Both sides have zero D35 at q7. This proves the claimed all-order sign without requiring an exact leading closed form for the inner-pentagon triangle tally.

## Exact typed order-19 second-packing coefficient

Previously the [complete order-19 polynomial](https://github.com/eliottcassidy2000/each-problem/commit/a4d71634e1fb2d9748d0149e66896bd7a28806c0) gave α2(P)−α2(I)=1,547,951,926. Retain both odd cycle lengths in the same canonical-translate support DP. The table gives the exact difference of disjoint pair counts (P−I), not total cycle counts.

|length pair|difference|
|---|---:|
|3+3|−570|
|3+5|88692|
|3+7|733248|
|3+9|21359572|
|3+11|58064038|
|3+13|−221001806|
|3+15|−1990940726|
|5+5|1784214|
|5+7|36819796|
|5+9|391463080|
|5+11|1298689406|
|5+13|1327535434|
|7+7|55952017|
|7+9|562487666|
|7+11|−342697376|
|9+9|347615241|

Total by covered support size 6,8,10,12,14,16,18 is respectively −570,88692,2517462,58179368,505479135,1640175266,−658487427. Thus Paley's positive α2 gap is primarily the **support-16 pack bank**, especially 5+11 and 7+9. The interval has the stronger near-spanning 18-site pair bank overall; the largest single opposing contribution is 3+15, while 5+13 is a large Paley contribution even inside that support. Neither just the triangle-pair penalty nor an unmarked overlap average identifies this effect.

### Replay

For each actual support U, root0 cycle DP reads its cycle multiplicity via the canonical translate. Iterate each canonical U with its orbit size, then every actual subset V of its complement. Restrict |V|≥|U| to avoid counting different lengths twice; divide the equal-length case by two. This is an exact weighted pair calculation, with no dense conflict graph. Its sums match the independent α2 from pass455.
```js
function packCyclic(n,S){let N=1<<n,F=N-1,K=Math.floor(n/3),O=Array.from({length:n},(_,i)=>S.reduce((b,s)=>b|(1<<((i+s)%n)),0)),pc=new Uint8Array(N),canon=new Uint32Array(N),id=new Int32Array(N).fill(-1),reps=[0];id[0]=0;for(let m=1;m<N;m++){pc[m]=pc[m>>1]+(m&1);let a=m,b=m;for(let j=1;j<n;j++){a=((a<<1)&F)|(a>>(n-1));if(a<b)b=a}canon[m]=b;if(b===m){id[m]=reps.length;reps.push(m)}}for(let m=1;m<N;m++)id[m]=id[canon[m]];
let d=new Float64Array((N>>1)*n),cyc=new Float64Array(reps.length);d[0]=1;for(let m=1;m<N;m+=2){let base=(m>>1)*n;for(let x=m;x;x&=x-1){let i=31-Math.clz32(x&-x),v=d[base+i];if(!v)continue;if(m===canon[m]&&pc[m]>=3&&(pc[m]&1)&&(O[i]&1))cyc[id[m]]+=v;for(let y=O[i]&~m;y;y&=y-1){let j=31-Math.clz32(y&-y);d[((m|(1<<j))>>1)*n+j]+=v}}}
let T={};for(let l=1;l<reps.length;l++){let m=reps[l],a=pc[m],c=cyc[l];if(!c||a>n-3)continue;let w=1,t=((m<<1)&F)|(m>>(n-1));while(t!==m){w++;t=((t<<1)&F)|(t>>(n-1))}let rest=F^m;for(let x=rest;x;x=(x-1)&rest){let b=pc[x];if(b<a)continue;let v=cyc[id[x]];if(!v)continue;let k=a+","+b;T[k]=(T[k]||0)+w*c*v}}for(let k in T){let [a,b]=k.split(",").map(Number);if(a===b){if(T[k]%2)throw Error("parity");T[k]/=2}}return {n,S,T,sum:Object.values(T).reduce((a,b)=>a+b,0)}}let R=[packCyclic(19,Array.from({length:9},(_,i)=>i+1)),packCyclic(19,[...new Set(Array.from({length:18},(_,i)=>(i+1)**2%19))])];JSON.stringify(R)
```

Rooted pentagon tariffs and symbolic lower-bound polynomial:
```js
function tariff(n,S){let A=new Uint8Array(n);for(let s of S)A[s]=1;let E=(a,b)=>A[(b-a+n)%n],nu=(n*n-1)/8,c3=n*nu/3;let t=new Uint16Array(n);for(let d=1;d<n;d++)for(let x=0;x<n;x++)if(x!==0&&x!==d)t[d]+=E(0,d)*E(d,x)*E(x,0)+E(0,x)*E(x,d)*E(d,0);let c=0,W=0,inside=0,dis=0;function rec(path,mask){if(path.length===5){if(!E(path[4],0))return;c++;let w=0,h=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){w+=t[(path[j]-path[i]+n)%n];for(let k=j+1;k<5;k++)h+=E(path[i],path[j])*E(path[j],path[k])*E(path[k],path[i])+E(path[i],path[k])*E(path[k],path[j])*E(path[j],path[i])}W+=w;inside+=h;dis+=c3-5*nu+w-h;return}let v=path[path.length-1];for(let s of S){let u=(v+s)%n;if(!mask.has(u)){mask.add(u);rec([...path,u],mask);mask.delete(u)}}}rec([0],new Set([0]));return {n,c5:c*n/5,W:W*n/5,inside:inside*n/5,D35:dis*n/5}}
let R=[];for(let n of [7,11,19,23,31,43,47]){let P=tariff(n,[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))]),I=tariff(n,Array.from({length:(n-1)/2},(_,i)=>i+1));R.push({n,P,I,delta:P.D35-I.D35})}JSON.stringify(R)
```
```js
function add(A,B){let C=Array(Math.max(A.length,B.length)).fill(0n);for(let i=0;i<A.length;i++)C[i]+=A[i];for(let i=0;i<B.length;i++)C[i]+=B[i];return C}function mul(A,B){let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return C}function pow(A,n){let P=[1n];for(let i=0;i<n;i++)P=mul(P,A);return P}let sc=(A,x)=>A.map(a=>a*BigInt(x));let q=[0n,1n],m=[-1n,1n],q2m1=[-1n,0n,1n];let delta=mul(mul(q,q2m1),[-3n,1n]); // *96
let cp=add(pow(m,5),mul(m,[-1n,10n,-5n])); // *160 yes m=(q-1)/2; m^5 denom32, plus m expression/32 => then /5 =>160
// B = Δ*(q²−1)(q−15)/24 +(5(q−3)/2)*cp −5(q−1)*ci ; cp term difference = (5(q−3)/2−5(q−1))cp =−5(q+1)/2 cp, +5(q−1)Δ.
// lcm 96*24=2304,320,96 = 11520 
let P=add(add(sc(mul(mul(delta,q2m1),[-15n,1n]),5),sc(mul([1n,1n],cp),-180)),sc(mul(m,delta),600));let evalS=q=>P.reduce((s,a,i)=>s+a*BigInt(q)**BigInt(i),0n).toString();let shift=[];for(let i=0;i<P.length;i++)shift=add(shift,sc(pow([51n,1n],i),P[i]));JSON.stringify({P:P.map(String),shift:shift.map(String),B51:evalS(51),B59:evalS(59)})
```

GF27 replay (digits encode the polynomial basis 1,X,X²):
```js
function fd(x){return [x%3,Math.floor(x/3)%3,Math.floor(x/9)%3]}
function enc(a){return a[0]+3*a[1]+9*a[2]}
function sub(a,b){let x=fd(a),y=fd(b);return enc(x.map((v,i)=>(v-y[i]+3)%3))}
function mul(a,b){let x=fd(a),y=fd(b),r=Array(5).fill(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i+j]+=x[i]*y[j];for(let i=4;i>=3;i--){r[i-2]+=r[i];r[i-3]+=r[i]}return enc(r.slice(0,3).map(x=>x%3))}
let S=new Set(Array.from({length:26},(_,i)=>mul(i+1,i+1))),E=(a,b)=>S.has(sub(b,a))?1:0,H=0,C=0,n=27,nu=(n*n-1)/8,c3=n*nu/3;
function rec(w,M){if(w.length===5){if(!E(w[4],0))return;C++;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)H+=E(w[i],w[j])*E(w[j],w[k])*E(w[k],w[i])+E(w[i],w[k])*E(w[k],w[j])*E(w[j],w[i]);return}for(let u=1;u<n;u++)if(!(M&(1<<u))&&E(w.at(-1),u))rec([...w,u],M|1<<u)}
rec([0],1);console.log((C*(c3-5*nu+70)-H)*27/5);
```

Archive lenses: [BIBD pair ledger](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf), [complementary packing supports](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), and [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguish the physical overlap from a scalar total. The [peer's typed private-character rank](https://github.com/eliottcassidy2000/each-problem/commit/046f0780217f3aef88b3df75b9f88671b8d6e09b) gives a complementary independence statement across actual labeled tournaments. This is an exact typed pair comparison and one all-order sign, not a general Hamilton extremum.
