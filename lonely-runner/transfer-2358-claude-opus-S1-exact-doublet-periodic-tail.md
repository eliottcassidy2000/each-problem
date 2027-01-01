# Adjacent doublets: the exact periodic part, the true residual, and an all-height finite-base certificate

Transfer 2358, actual 2094/raw 2095, [Claude-opus June21 S1 close-out](https://github.com/eliottcassidy2000/math/commit/80c28f040558743cda22e6ea1c0a6b44677856e2). Read [THM-564 actual statement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md), which labels a general bounded-base R-tail proof as missing while claiming a closure for binding bases. The previous [exact translated-block compiler](https://github.com/eliottcassidy2000/each-problem/commit/61f1b57c60fc396d18b5ee6b52d6a05ac0ed45aa) now replaces the empirically inferred tail, and exposes two errors in the archived P/R split. This is a theorem for actual adjacent doublets; “the genuine-wide binding leg is closed” does not follow for arbitrary unspecified far configurations.

## 1. Exact two denominators, all integer heights

For B a finite anchored nonnegative integer offset set and M>max B, put E_M=B union {M,M+1}. Let D clear the base u-stripe endpoints and period L=7D. Let Φ be the exact shared-slow two-torus measure with C={0,1}. The general strip formula gives **exactly**, for r=M mod L,

    p0(E_M) = Φ + α0(r)/M + α1(r)/(M+1).                     (1)

Only slopes c=0,1 occur. The same compiler with C={0} gives
    p0(B union {f}) = Φ1 + β(f mod L)/f.
All α,β are finite, exact rational phase tables: signed endpoint values of φ(t)={t}(1−{t}) divided by 2, with slopes retained. One may take L=7*lcm of positive B (C={0,1} introduces no additional denominator). This is an exact arithmetic identity, not just a limiting discrepancy.

The genuine periodic-plus-decaying split IS
    g(M)=M(p0(E_M)−Φ)=P*(r)+R*(M),
    P*(r)=α0(r)+α1(r), R*(M)=−α1(r)/(M+1).                  (2)

Thus the correct R* is O(1/M) for every fixed base, with exact bound max_r|α1(r)|/(M+1). The period part generally includes curvature, not just the separate one-far responses.

## 2. What fails in the historical P,R claim

THM-564 writes A(f)=p0(B union {f})−p0(B); a_inf=Φ1−p0(B). Its exact inclusion-exclusion d2 definition is valid and d_inf=Φ−p0(B)−2a_inf. But its chosen P and R are instead

    P_old = β(r) + [M/(M+1)] β(r+1),
    R_old = [α0(r)−β(r)] + [M/(M+1)] [α1(r)−β(r+1)] .

The claim P_old is exactly periodic dropped a factor 1/(M+1) (A(M+1)−a_inf itself is periodic coefficient divided by M+1, not periodic). The claim R_old=O(1/M) also fails: it tends along the residue to
    γ(r)=α0(r)+α1(r)−β(r)−β(r+1),
which need not be zero. In particular:

|consecutive base size|L|residue r|α0|α1|β(r)|β(r+1)|γ(r)|
|--:|--:|--:|--|--|--|--|--|
|6|420|216|957/1225|1187/2100|162/245|−1/20|386/525|
|7|420|342|−1419/9800|3967/50400|−114/245|34/35|−8075/14112|
|8|2940|916|3182/7203|113/280|2248/5145|−269/1470|170393/288120|

The AP6 values were independently recovered via two exact physical wall measures M=216,636 and the exact frozen torus value Φ=1559/14700, then checked against single-far plateau Φ1=11/294. Nonzero γ and β(r+1) prove both failures, not merely numerical discrepancies. The observed archived sup|R| near .735,.572,.591 is precisely the nonvanishing limiting mode, which is why the numerical data did not show the asserted decay. The formula (2) restores genuine decay without imposing a false hypothesis.

### Exact per-residue optimization

For each residue and M>=M0, g, P_old and R_old are affine functions of u=M/(M+1), an increasing variable tending to1. Their signed extrema and absolute suprema occur at the first admissible M in the residue or the limiting endpoint (which need not be attained). For p0 itself on that residue, derivative is −α0/M²−α1/(M+1)². It has at most one positive zero unless identically constant. A maximum occurs at first admissible M, at infinity, or at one of the two residue heights surrounding the unique positive local maximum. A local maximum in the interior can occur only if α0<0 and α1>−α0. Locate it by rational integer comparisons of −α0(M+1)²−α1 M²; doubling then binary search in the progression avoids floating square-root rounding. This is a finite exact all-height optimizer for any fixed base; it also produces sharp uniform tail coefficients if needed. Independent analytic audit confirmed both formulas and the optimization argument.

Fixed-base exact maxima for M>=15 (from residue-by-residue optimizer):
|K|base|period|max p0|one maximizing M|sup abs g|
|---:|---|---:|---|---:|---|
|8|0..5|420|85/588|20|10159/7350|
|9|0..6|420|9371/32340|21|148493/117600|
|10|0..7|2940|1301/2940|21|88427/57624|
|11|0..8|5880|5617/10780|21|433093/288120|
|12|0..9|17640|14302/24255|21|197451943/124467840|
|8|2*(0..5)|840|431/3510|26|3239/2100|
|9|2*(0..6)|840|47489/170520|28|199249/100800|
|10|2*(0..7)|5880|265/588|15|176443/76832|

In particular the K10 even base p0=265/588 already gives a margin below .16 against cap55/91; the archived .16 margin claimed for the binding consecutive base is not a uniform margin across width14 bases.

## 3. All bounded base pairs B⊂0..14, adjacent doublet M>=15

Primary exhaustive **all-height** result (8437 ordered bases, including bases whose gcd is repaired by adjacent far clocks; M>=15):
|K|base count|target exact max|unique maximizing B|M|final finite tests|max cutoff|gap to cap|
|--:|--:|--|---|--:|--:|--:|--|
|8|2002|348487/1681680|0,10,11,12,13,14|15|140103|274|293011/1681680|
|9|3003|321/980|0,4,6,8,10,12,14|15|266244|313|11681/70070|
|10|3432|265/588|0,2,4,6,8,10,12,14|15|337618|510|1175/7644|

Exact maxima of frozen Λ over B are 1559/14700,92339/352800,7895/19208 respectively and are attained by consecutive bases. Every Λ is strictly below the final maximum at that K. 743,965 final exact comparisons + analytic tails, zero violations, one equality at each K. Exploratory scans with the consecutive-base maxima as thresholds found 14 exceeds at K8 and 3 at K9; the exact maxima given above are obtained by raising the target and replaying all permitted height rows. The three final witness values and cap margins were independently recovered by direct physical wall integration. In particular the margin is at least .1537 on this literal full B⊂0..14/M>=15 bank, but not .16 uniformly. At K8,9 the global maximum lies at M15 immediately after the top base slot: these are not necessarily 'genuine-wide' under a stronger relative gap condition, so it is a counterexample ONLY to the literal unrestricted bounded-base adjacent-doublet maximizer assertion, not a counterexample to an unambiguously defined stricter wide subfamily. At K10 the binding base is indeed even AP. The exact cap is safe throughout this whole architecture.

The all-height scan is not a finite sample in M; the analytic signed endpoint bound of transfer2355 covers the tail. Each B profile is compiled once. Let A be the total positive grouped endpoint coefficient mass for p0. For any target T>Φ, all M>=floor(A/(8(T−Φ)))+1 are strictly below T. Scan the remaining heights starting at15 with exact formula (1). For actual arithmetic with D clearing u cuts and P=7D, alpha_j numerator is sum of signed coefficients r(P−r) over endpoints of slope j, divided by 2P². Then
    p0 = [H M(M+1)+a0(M+1)+a1 M]/[2P² M(M+1)]
with H the Haar numerator. This is exact BigInt arithmetic after grouping the safe integral endpoint products. No fit or numerical threshold is used. Absolute errors typically far smaller than the signed-variation bound, so this is a deliberately conservative but rigorous cutoff.

## 4. Replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function bitcnt(v){let c=0;while(v){v&=v-1;c++}return c}
function base(E,p=7){let D=1;for(let e of E)if(e)D=D/gcd(D,e)*e;let U=new Set([0,p*D]);for(let e of E)if(e)for(let j=0;j<=p*e;j++)U.add(j*D/e);U=[...U].sort((a,b)=>a-b);let z=Array(p).fill(0);for(let i=1;i<U.length;i++){let m=0;for(let e of E)m|=1<<(Math.floor(e*(U[i]+U[i-1])/(2*D))%p);z[p-bitcnt(m)]+=U[i]-U[i-1]}return{den:p*D,z}}
function compile4(B,C,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cut=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cut.add(j*D/a);let U=[...cut].sort((a,b)=>a-b),M=2*D,per=p*D;let hist=Array(p).fill(0),T=new Map;function add(c,k,u,w){if(!w.some(Boolean))return;let key=c+","+((u%per+per)%per)+","+((k%p+p)%p);let old=T.get(key)||[0,0,0,0];T.set(key,old.map((x,i)=>x+w[i]))}for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let W=new Map([[0,[0,0]],[p*M,[0,p]]]);for(let c of C)if(c)for(let k=Math.ceil(c*u/M);k<=Math.floor(p+c*u/M);k++)W.set(k*M-c*u,[c,k]);for(let j=1;j<p;j++)W.set(j*M,[0,j]);let V=[...W.keys()].sort((a,b)=>a-b);for(let j=1;j<V.length;j++){let v=V[j-1]+V[j],mm=mask;for(let c of C)mm|=1<<(Math.floor((2*c*u+v)/(2*M))%p);let t=p-bitcnt(mm),w=[+(t===0),+(t>=5),+(t===6),+(t===0)+ +(t>=5)+4*+(t===6)];hist[t]+=(b-a)*(V[j]-V[j-1]);if(!w.some(Boolean))continue;let [c,k]=W.get(V[j-1]);add(c,k,b,w);add(c,k,a,w.map(x=>-x));[c,k]=W.get(V[j]);add(c,k,b,w.map(x=>-x));add(c,k,a,w)}}let terms=[];for(let [key,w] of T)if(w.some(Boolean)){let [c,u,k]=key.split(",").map(Number);terms.push([c,u,k,w])}let sum=[0,0,0,0];for(let x of terms)for(let i=0;i<4;i++)sum[i]+=Math.max(0,x[3][i]);let num=[hist[0],hist[5]+hist[6],hist[6],hist[0]+hist[5]+5*hist[6]],den=p*p*D*M;return{D,per,hist,terms,sum,num,den}}

function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function Q(a,b){a=BigInt(a);b=BigInt(b);let g=G(a,b);return[a/g,b/g]}function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}function coeff(M,N){let g=[0n,0n];for(let[c,u,k,w]of M.terms){let r=((N+c)*u-k*M.D)%M.per;if(r<0)r+=M.per;g[c]+=BigInt(w[0])*BigInt(r)*BigInt(M.per-r)}return g}
function optim(B){let M=compile4(B,[0,1]),P=BigInt(M.per),base=Q(M.num[0],M.den),best=base,Nbest=null,gmax=null,rbest=null,alphamax=0n;for(let r=0;r<M.per;r++){let[a,b]=coeff(M,r),N=BigInt(r<15?r+Math.ceil((15-r)/M.per)*M.per:r),Cand=[N];if(b<0n?-b>alphamax:b>alphamax)alphamax=b<0n?-b:b;let der=x=>-(a*(x+1n)**2n+b*x*x);if(a<0n&&b> -a&&der(N)>0n){let t=1n;while(der(N+t*P)>0n)t*=2n;let lo=0n,hi=t;while(hi-lo>1n){let m=(lo+hi)/2n;if(der(N+m*P)>0n)lo=m;else hi=m}Cand.push(N+lo*P,N+hi*P)}for(let n of new Set(Cand)){let x=Q(BigInt(M.num[0])*n*(n+1n)+a*(n+1n)+b*n,BigInt(M.den)*n*(n+1n));if(cmp(x,best)>0n){best=x;Nbest=n}}for(let x of [Q(a+b,M.den),Q(a*(N+1n)+b*N,BigInt(M.den)*(N+1n))]){if(x[0]<0n)x=[-x[0],x[1]];if(!gmax||cmp(x,gmax)>0n){gmax=x;rbest=r}}}return{B,per:M.per,base:base.map(String),best:best.map(String),Nbest:Nbest?.toString()??"limit",gmax:gmax.map(String),rbest,alphamax:Q(alphamax,M.den).map(String)}}

for(let [k,d] of [[8,1],[9,1],[10,1],[11,1],[12,1],[8,2],[9,2],[10,2]])console.log(k,d,optim(Array.from({length:k-2},(_,i)=>i*d)));
```

```js
function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function Q(a,b){a=BigInt(a);b=BigInt(b);let g=G(a,b);return[a/g,b/g]}function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function walk(k,target){let max=target,limmax=Q(-1,1),limW=null,wins=[],over=0,ties=0,rows=0,tests=0,maxJ=0,maxA=0,nonGap=0,maxW=null;for(let B of comb(14,k-3)){rows++;let M=compile(B,[0,1],[1,0,0,0,0,0,0]),L=Q(M.num,M.den);if(cmp(L,limmax)>0n){limmax=L;limW=B}let gn=target[0]*L[1]-L[0]*target[1];if(gn<=0n){nonGap++;continue}let J=Number(BigInt(M.sum)*target[1]*L[1]/(8n*gn))+1;maxJ=Math.max(maxJ,J);maxA=Math.max(maxA,M.sum);for(let N=15;N<=J;N++){let v=[0,0];for(let[c,u,k,w]of M.terms){let r=((N+c)*u-k*M.D)%M.per;if(r<0)r+=M.per;v[c]+=w*r*(M.per-r)}if(!v.every(Number.isSafeInteger))throw Error("unsafe");let n=BigInt(N),raw=BigInt(M.num)*n*(n+1n)+BigInt(v[0])*(n+1n)+BigInt(v[1])*n,den=BigInt(M.den)*n*(n+1n);tests++;let a=raw*target[1]-den*target[0];if(a===0n){ties++;wins.push({B,N})}if(a>0n)over++;if(raw*max[1]>den*max[0]){max=Q(raw,den);maxW={B,N}}}}return{k,rows,tests,maxJ,maxA,nonGap,over,ties,wins,max:max.map(String),maxW,limmax:limmax.map(String),limW}}
// paste the compile4 source above and use its scalar specialization compile from transfer2355;
// equivalently adapt compile4 by returning its p0 numerator and first weight coordinates:
function compile(B,C,_){let M=compile4(B,C);return {...M,num:M.num[0],sum:M.sum[0],terms:M.terms.filter(x=>x[3][0]).map(x=>[x[0],x[1],x[2],x[3][0]])}}
for(let [k,a,b] of [[8,348487,1681680],[9,321,980],[10,265,588]])console.log(walk(k,Q(a,b)));
```
If running both snippets together, call the previously defined Q or keep the two BigInt helpers in separate scopes. The full scan's scalar compiler is exactly the p0 projection of compile4.

## Connections

The [signed single-far periodicity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md) is recovered by setting C={0}; the second slope is precisely the missing denominator. The later [doublet P/R source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md) had the correct centering but incorrect periodic coefficient. [The Dedekind barrier residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-barrier-residual-is-a-dedekind-sum-self-concordant-only-in-cotangent-form-kps.md) isolates the weight-two sawtooth primitive; [HYP-2900 totient curvature](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2900-lrc-totient-curvature-of-tournament-recursion-modes.md) treats signed residuals as the information missing from an additive recurrence. Here two actual denominators are the missing register. Peer [grouped endpoint primitive](https://github.com/eliottcassidy2000/each-problem/commit/30678056dc4193690fc67874cf9fbe56ad4c8d39) gives the horizontal version of this signed residue compiler. All claims here are finite-base adjacent-doublet, not an unrestricted LRC or proof of far-count monotonicity.
