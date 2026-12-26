# Equal-slope intercept guards in the finite ordinary Collatz ledger

The [finite CRT ceiling](https://github.com/eliottcassidy2000/each-problem/commit/c50e719fb494f9801f647996e38bee141d6fd9e0) rejects on strictly smaller leading slope. The equal-slope bin has an exact secondary test. That test removes **no additional residue class** at inverse depth 12 and forward depths 32 and 36. Inverse fibers really can have distinct intercepts; their information is not automatically redundant at other depths.

If a shortcut receipt is y=(3^a n+C_f)/2^j, an odd inverse word proposes (2^E y−C)/3^h. Equal leading coefficient occurs exactly at h=a,E=j. Thus a feasible inverse word gives a smaller root exactly when C>C_f. For the raw landing 2y use E=j−1 instead. Within one exact slope bin, keep only the maximum C for each low-trit residue and target parity. The maximum is an exact logical OR, not a probabilistic independence approximation. For a>=R the collapsed optimization needs to retain unreduced C_f only at a=R and while a tie with 2^E<3^a is still possible. At a>R the equality is impossible, and when j>cap+1 it cannot occur later. The single-step sign test is unchanged on all strict slopes, apart from a finite set of seed exceptions as in the original bound. The disjoint CRT counts include every unresolved prefix.

Concrete collision in the even-target bin: the reverse words (0,1,1,3,3,1) and (0,1,1,1,4,2) have h=6,E=9 and C=3269,4727. On y=79+729t with positive odd t their positive odd ancestors are 51+512t and 49+512t. For instance y=808 gives 563 and 561. In that example 563 already has the smaller predecessor 375, visible to the earlier strict guard. The comparison between words is genuine even though the full finite scan does not benefit from it.

At (R,K)=(12,36), the strengthened tally is 5,685,685,087,319,405 of 18,260,173,718,028,288, with 78,463,904,074,079 unresolved, unchanged from the strict-slope count. At (12,32) it is 356,678,949,595,182 of 1,141,260,857,376,768, also unchanged. This does not improve the separate [30.57% weighted landing bound](https://github.com/eliottcassidy2000/math/commit/7cdf71e5daf0a7ad210571d77123640145571771), and does not establish either a limiting density or convergence.

## Replay
This is the peer's finite CRT replay with the additional equal-slope register. The integer intercept in an equality comparison is exact for these parameters: it is used only with a≤12 and j≤20, and its size is at most 12·3^11·2^20, strictly below the integer precision limit. Later accumulated intercepts do not enter an equality comparison or a memo key.
```js
function run(R,K){
const mod=3**R,inv2=(mod+1)/2,ip=[1],pow2=[1],pow3=[1];for(let i=1;i<=K+R+4;i++){ip.push(ip[i-1]*inv2%mod);pow2.push(pow2[i-1]*2);pow3.push(pow3[i-1]*3)}
const bestE=[new Int8Array(mod),new Int8Array(mod)],bestR=[new Int8Array(mod),new Int8Array(mod)];const ties=new Map;let words=0,cap=0;while(2**(cap+1)<mod)cap++;
function record(par,r,E,C,mp){if(2**E>=mp)return;let iv=1;for(let k=0;k<E;k++)iv=iv*((mp+1)/2)%mp;let z=(C%mp)*iv%mp;let tk=(((r*(cap+1)+E)*2+par)*mod)+z; ties.set(tk,Math.max(C,ties.get(tk)??0));for(let x=z;x<mod;x+=mp)if(2**E*3**bestR[par][x]<2**bestE[par][x]*mp){bestE[par][x]=E;bestR[par][x]=r}words++}
function walk(par,r,E,C,mp){if(r)record(par,r,E,C,mp);if(r===R)return;for(let e=r===0?par:1;E+e<=cap;e++){let EE=E+e,CC=2**e*C+mp;if(!Number.isSafeInteger(CC))throw Error("carry");walk(par,r+1,EE,CC,mp*3)}}
walk(0,0,0,0,1);walk(1,0,0,0,1);
let lt=Array.from({length:2*(K+R+5)},()=>new Uint8Array(2*(K+R+5)));let B=K+R+5;
for(let i=-B;i<B;i++)for(let j=-B;j<B;j++){let x=(1n<<BigInt(Math.max(0,i)))*3n**BigInt(Math.max(0,-j)),y=(1n<<BigInt(Math.max(0,-i)))*3n**BigInt(Math.max(0,j));lt[i+B][j+B]=x<y?1:0}

let nodes=0,calls=0,cacheHits=0;const memo=new Map;
function reject(y,j,a,par,raw,CF){const E=j-(raw===2?1:0);if(a>0&&a<=R&&E>=0&&E<=cap&&2**E<3**a){let C=ties.get((((a*(cap+1)+E)*2+par)*mod)+y%3**a)??0;if(C>CF)return true;}return lt[bestE[par][y]-j+(raw===2?1:0)+B][bestR[par][y]-a+B]===1}
function g(j,a,c,CF){calls++;if(j>0&&lt[-j+B][-a+B]===1)return [2**(K-j),0];if(j===K)return [1,1];let key=(j*(K+1)+a)*mod+c;if(a===R&&j<=cap+1)key=key+':'+CF;if(memo.has(key)){cacheHits++;return memo.get(key)}let tot=0,tail=0,y=c*ip[j]%mod;
for(let p=0;p<2;p++){if(reject(y,j,a,p,1,CF))continue;let aa=a+p,cc=p?(3*c+pow2[j])%mod:c,CFF=p?3*CF+pow2[j]:CF;if(p&&reject(2*cc*ip[j+1]%mod,j+1,aa,0,2,CFF))continue;let [x,z]=g(j+1,aa,cc,CFF);tot+=x;tail+=z}
let val=[tot,tail];memo.set(key,val);return val;}
function filtHistogram(A,j,a,c,par,raw=1,CF=0){let H=new Uint32Array(A.length),total=0;for(let n=0;n<A.length;n++){if(!A[n])continue;let y=raw*((pow3[a]*n+c)%mod)*ip[j]%mod;if(!reject(y,j,a,par,raw,CF)){H[n]=A[n];total+=A[n]}}return [H,total]}
function collapse(A){let k=A.length/3,H=new Uint32Array(k);for(let i=0;i<k;i++)H[i]=A[i]+A[i+k]+A[i+2*k];return H}
function go(j,a,c,A,total,CF){nodes++;if(!total)return [0n,0n];
if(j>0&&lt[-j+B][-a+B]===1)return [BigInt(total)*(1n<<BigInt(K-j)),0n];if(j===K)return [BigInt(total),BigInt(total)];
if(a>=R){let [x,z]=g(j,a,c,CF);return [BigInt(x)*BigInt(total),BigInt(z)*BigInt(total)]}
let tot=0n,tail=0n;
for(let p of j===0?[1]:[0,1]){let [F,weight]=filtHistogram(A,j,a,c,p,1,CF);if(!weight)continue;let aa=a+p,cc=p?(3*c+pow2[j])%mod:c,CFF=p?3*CF+pow2[j]:CF;if(p){F=collapse(F);if(aa>=R){if(reject(2*cc*ip[j+1]%mod,j+1,aa,0,2,CFF))weight=0}else [F,weight]=filtHistogram(F,j+1,aa,cc,0,2,CFF)}
if(weight){let [x,z]=go(j+1,aa,cc,F,weight,CFF);tot+=x;tail+=z}}return [tot,tail]}
let [acc,nd]=go(0,0,0,new Uint32Array(mod).fill(1),mod,0);let den=BigInt(mod)*(1n<<BigInt(K-1));return {R,K,cap,words,nodes,calls,cacheHits,memo:memo.size,accepted:acc.toString(),full:den.toString(),notdrop:nd.toString(),ratio:Number(acc)/Number(den),tail:Number(nd)/Number(den)}}

for (const K of [32,36]) console.log(run(12,K));
```
