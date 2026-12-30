# Independent audit: added physical forward descent and adaptive shared-q B32 refinement

30 December 2026. Reviewed [the forward descent extension](https://github.com/eliottcassidy2000/each-problem/commit/ae01b2454d352fd142e4eb61c0f48a1bea995570), companion to the independently audited [joint physical three-rail mask](https://github.com/eliottcassidy2000/each-problem/commit/8af5e2d1bdc521eb1d7fab2a6a3398c6ed7ad2f2). **Pass.** All 56 initial incidence bins and every adaptive precision through B32 reproduced exactly by an independent literal-subset bank and incremental actual odd-state trajectory checker. This is finite physical descent evidence, not unrestricted Collatz. Prior theorem priority remains with original authors.

## 1. Exact monotone forward test and unresolved-valuation bound

For the actual odd source x_p=2^(33b+1)q−p and its valid marked corridor, let J be its odd depth. At tail length t and final formal denominator exponent E, the actual terminal is
```
u=(3^(J+t)q+H)/2^E.
```
The condition u<x_p rearranges exactly to
```
q (2^(33b+E+1)−3^(J+t)) > p·2^E+H.
```
When its slope D=2^(33b+E+1)−3^(J+t)>0, the condition is monotone in q, so testing the least positive odd representative of its complete dyadic cylinder certifies every larger representative. If D≤0, this test does not mark the whole cylinder; no necessary condition for actual descent is asserted beyond the literal inequality for a known q.

The extra global p5 high guard is exact: for first a≥5, the same-cycle phase7 alternate tail (5,a−4) has cost a+1 and a one-shorter periodic prefix costs33b−2, giving saving1. The earlier audit checked both the formula and a positive physical example. Thus p5 high classes P5≡13 mod16 may be marked fully in this extension, not merely through E18. The p1 and p17 high masks already apply globally to their respective first exit labels.

At B bits of q, if a formal numerator N=3^(J+t)q+H is zero mod2^B, then every positive integer representative in that q-class has N divisible by2^B. Its cumulative denominator exponent is at least B. Since N is the positive actual return numerator, the unknown next physical value is at most N/2^B (even if the truncated quotient is even). The same height inequality at E=B with positive slope D can therefore certify this entire unresolved class. It does not assume the value is odd at the cutoff or pretend to know the remaining valuation. If the test fails, continuation stops until precision is increased. All resolved earlier valuations remain exact throughout each q-cylinder.

For b1 the seven-cycle first forced exit a≥2 gives E≥1 and direct strict descent already. Indeed 2^35−3^22>9, so at E=1 the uniform inequality q(2^35−3^22)>17·2−25=9 holds for all positive odd q. Any larger denominator only decreases the positive return value.

## 2. Independent exact initial bank

The replay below starts from the prior independent literal-subset all-ten-phase enumeration. Each actual prefix is represented by its subset of intermediate denominator exponents; alternate numerators are sorted packed keys rather than multiplicity dictionaries. At a surplus-contact or forward-inequality hit it marks the exact P cylinder. The inverse of 3^J modulo2^19 pulls that cylinder to its least positive q representative for the slope test. The final seven shared-q histograms are evaluated by applying each physical address map to the same q, not by assuming probabilistic independence. All exponent-slope arithmetic uses BigInt, and modular products and packed keys fit exact integer range.

```js
const initial=(()=>{const R=18,N=1<<(R-1),Q=2**(R+1),Nq=Q/2,Bs=[1,2,3,4,6,8,12],ps=[1,5,17],Js=[33,22,21],csource=[1,7,25],P3=Array.from({length:R+1},(_,i)=>3**i);
let H0=new Float64Array(N),len=new Uint8Array(N);for(let m=1;m<N;m++){let bit=31-Math.clz32(m),p=m-(1<<bit);H0[m]=3*H0[p]+2**(bit+1);len[m]=len[p]+1}
const cyc=[[1],[5,7],[17,25,37,55,41,61,91]],ph=[];
for(let ring of cyc)for(let i=0;i<ring.length;i++){let c=3*ring[i]-1,a=0;while(c%2===0){c/=2;a++}if(c!==ring[(i+1)%ring.length])throw Error("cycle");ph.push({ring,i,c,a})}
function cost(j,J){if(J<0)return Infinity;let{ring,i}=ph[j],S=0;for(let k=1;k<=J;k++){let x=3*ring[(i-k%ring.length+ring.length)%ring.length]-1;while(x%2===0){x/=2;S++}}return S}
let tasks=ps.map((p,i)=>Bs.map(b=>{let act=new Uint8Array(N),mask=new Uint8Array(Nq),J=Js[i]*b;act[0]=1;
if(p===1)for(let k=1;k<Nq;k+=2)mask[k]=1;if(p===5)for(let k=6;k<Nq;k+=8)mask[k]=1;if(p===17)for(let k=1;k<Nq;k+=8)mask[k]=1;
let win=ph.map((_,j)=>Array.from({length:2*R+1},(_,k)=>33*b-cost(j,J+k-R)+1-ph[j].a>0));let qi=((egcd(mul3(J),Q)[0]%Q)+Q)%Q;let D=Array.from({length:R+1},(_,E)=>Array.from({length:R+1},(_,t)=>(1n<<BigInt(33*b+E+1))-3n**BigInt(J+t)));return {p,b,J,act,mask,win,qi,D}}));
function lookup(A,h){let k=h*32+31,l=0,r=A.length;while(l<r){let m=(l+r)>>>1;if(A[m]<=k)l=m+1;else r=m}return l&&A[l-1]>=h*32?A[l-1]-h*32:0}
function egcd(a,b){if(!b)return [1,0];let [x,y]=egcd(b,a%b);return [y,x-Math.floor(a/b)*y]}
for(let E=1;E<=R;E++){let n=1<<(E-1),M=2**(E+1),banks=ph.map(({c})=>{let bank=new Float64Array(n);for(let m=0;m<n;m++){let k=len[m];bank[m]=(H0[m]-c*P3[k])*32+k+1}bank.sort();return bank}),inv=((egcd(3,M)[0]%M)+M)%M,ip=[1];for(let t=1;t<=E;t++)ip.push(ip[t-1]*inv%M);
for(let i=0;i<3;i++)for(let m=0;m<n;m++){
 if(!m&&(i===0&&E>=2||i!==0&&E>=4))continue;let ts=tasks[i].filter(t=>t.act[m]);if(!ts.length)continue;
 let k=len[m],H=H0[m]-csource[i]*P3[k],t=k+1,alts=banks.map(A=>lookup(A,H)),r=(((2**E-H)%M+M)%M)*ip[t]%M;if(!(r%2))throw Error("odd address");
 for(let task of ts){let D=task.D[E][t],q0=(r*task.qi)%M,forward=D>0n&&BigInt(q0)*D>(BigInt(task.p)<<BigInt(E))+BigInt(H);if(forward||alts.some((t2,j)=>t2&&task.win[j][t-t2+R])){for(let z=(r-1)/2;z<Nq;z+=2**E)task.mask[z]=1}else if(E<R)task.act[m+n]=1}
}}
function mul3(j){let m=1;for(let k=0;k<j;k++)m=m*3%Q;return m}
let rows=[],union=[],ind=[],residual=[];for(let bi=0;bi<Bs.length;bi++){let tt=tasks.map(t=>t[bi]),mul=tt.map(t=>mul3(t.J)),hist=Array(8).fill(0),total=tt.map(t=>t.mask.reduce((a,b)=>a+b,0));for(let q=1;q<Q;q+=2){let code=0;for(let i=0;i<3;i++){let P=q*mul[i]%Q;if(tt[i].mask[(P-1)/2])code|=1<<i}hist[code]++;if(Bs[bi]===2&&code===0)residual.push(q)}rows.push(hist);union.push(Nq-hist[0]);ind.push(total)}
return {rows,union,ind,residual};})();
console.log({rows:initial.rows,union:initial.union,ind:initial.ind,
 residualCount:initial.residual.length,residualPrefix:initial.residual.slice(0,10)});
```

Every initial row matches the source:

```
b=1:      0,    0,    0,    0,27929, 7696,89885,136634
b=2:   1123,  317, 8323, 1163,15458,57683,92910, 85167
b=3:   7365, 1331, 5486, 1568,52234,32538,52729,108893
b=4:   2415,   38,12884, 2481,26964,70711,75551, 71100
b=6:   9720, 4626,13507, 5848,17758,70890,76829, 62966
b=8:   4640, 9942,28285, 7153,24870,63563,60019, 63672
b=12: 11831,19807,37644,16781,18004,53373,50335, 54369
```
Exact union hit counts: 262144,261021,254779,259729,252424,257504,250313. The b2 residual is exactly1123 odd q classes modulo2^19; first ten least representatives 533,1173,1237,1685,1733,3221,3349,4117,4613,4629 as reported.

## 3. Independent actual odd-state adaptive replay to B32

Rather than updating a formal numerator H and recomputing cumulative valuation from scratch at every step, the independent adaptive replay starts at the actual positive endpoint Y=2·3^J q−p for the representative q, and performs explicit odd returns with a decreasing dyadic precision budget. Let K be the sum of the actual tail return exponents so far, not the formal denominator exponent E=K−1. At initial endpoint two positive integers in the same q mod2^B class differ by a multiple of2^(B+1). After K exact halving bits the current residue is known modulo2^(B+1−K). For the next numerator 3u+1, count the valuation only to this remaining budget. If it is exhausted then K_new=B+1 is only a lower bound (E≥B); the divided representative is used as an upper bound. If not exhausted, the return is the actual odd next state. This is independent incremental arithmetic implementing precisely the unresolved-valuation certificate above.

The forward slope condition for total accumulated physical exponent K at tail depth t is 2^(33b+1+K)>2·3^(J+t), equivalent to the source's D>0 at E=K−1. Testing the truncated or exact representative state against the original root is then valid uniformly over its q class. The code stops if precision is exhausted and that test does not succeed. It never silently continues with an even unresolved upper state.

Use the residual array produced by the first independent computation:
```js
const adaptive=((residual)=>{let p=[1n,5n,17n],J=[66,44,42],init=1n<<67n,P=J.map(j=>3n**BigInt(j)),R=32,sign=J.map(j=>Array.from({length:R+2},(_,t)=>Array.from({length:R+2},(_,K)=>(init<<BigInt(K))>2n*3n**BigInt(j+t))));
function down(q,B,i){let start=init*q-p[i],u=2n*P[i]*q-p[i],K=0;
for(let t=1;t<=B;t++){
 let z=3n*u+1n,a=0,rem=B+1-K;
 while(a<rem&&!(z&1n)){a++;z>>=1n}
 K+=a;if(sign[i][t][K]&&z<start)return true;
 if(K>=B+1)return false;
 u=z
}return false}
let classes=residual.map(BigInt),rows=[];
for(let B=19;B<=32;B++){let surv=[];for(let q of classes)if(!down(q,B,0)&&!down(q,B,1)&&!down(q,B,2))surv.push(q);rows.push([B,surv.length]);if(B===32)break;let d=1n<<BigInt(B);classes=[];for(let q of surv)classes.push(q,q+d)}
return rows;})(initial.residual);
console.log(adaptive);
```

All 14 precision counts reproduced exactly:
```
B19   668
B20   1336
B21   2171
B22   3067
B23   6134
B24   9845
B25   13904
B26   27808
B27   44264
B28   88528
B29   150091
B30   224341
B31   448682
B32   746808
```
This independently verifies both the immediate extra reduction at B19 and the complete B32 count. In particular there are 2^31 odd residue classes at B32 and the unresolved fraction 746808/2^31≈0.00034776 is still positive. The method only refines the initial jointly uncaught classes by a sufficient direct forward descent rule; an uncaught class need not consist exclusively of nondescent trajectories, and later alternative-contact masks were not recomputed.

**Scope:** actual finite positive integer forward drops and verified smaller equal-length coalescing roots for the stated finite three-rail address masks, plus adaptive b=2 sufficient descent certificates through precision32. The residual class count grows, even while normalized density declines. This neither proves the residual set empty nor makes any claim about every Collatz orbit.
