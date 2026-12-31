# Exact suffix memory of prime wheel residues: growing panels and no universal wheel-language bound
Following the [74-site localized certificate](https://github.com/eliottcassidy2000/each-problem/commit/3b3f8520ab7100b8a953250aab45a911bd24c236), distinguish predicate-specific collars from exact reconstruction of the full reachable residue mask.

For parity-supplied clipped dyadic buckets V_i define T_i(B)={u+2h mod M:u∈B,h∈V_i}∩U, U the unit residues. Apply the actual starting exceptions for 3→5→7. Let F_j be the full forward reachable mask after j letters. For each j≥3, retain all masks attainable from U at any earlier boundary ≥3, annotated by their shortest suffix length. Propagate and merge masks by minimum length, include U at length zero. Induction gives EXACT minimal suffix length for recovering F_j, or no such suffix. It is permissible to use actual initial exceptions for the first few sites. These are only residue masks, not absolute-difference states, so the method is independent of row cutoff and remains inexpensive.
 
For 8192,32768,262144 genuine half-gaps, cap 36,56,74 respectively, mod15 maximum lengths 34,34,46 (zero-based boundary after 1920,1920/17352,155633/229296 letters). mod105 maxima 40,62,108 (3428,23532,208112). All boundaries j≥6 (mod15), j≥8 (mod105) have a suffix representation with departure at a unit boundary ≥3. Peak number of distinct suffix masks across 262144: 8 (mod15), 17 (mod105). Thus the forward mask entering each reported quarter-million row128 window is reconstructed using at most 108 predecessor letters, giving a 129+108=237-letter forward-only register. A certificate that also used suffix feasibility still needs a backward mask (or a new forward-only predicate replay); the forward collar alone does not imply its row128 guarantee. The residue compiler independently checks the collar, not the row certificate.

There cannot be a universal exact-mask collar theorem for arbitrary compatible bucket tapes even mod15. Consider a known starting residue 7, repeat singleton buckets 2,3,3,4,3 (all singleton given dyadic/parity side information: {2},{3},{3},{4},{3}), total 15, so mod15 returns to 7. Starting residue 13 also survives every period, returns to 13: the two trajectories are 7,11,2,8,1,7 and 13,2,8,14,7,13. Every suffix beginning with arbitrary U contains both trajectories' endpoints. The full mask from the known start is singleton; no suffix forgetting that start ever recovers it. Such tapes need not encode consecutive primes, nor do they refute predicate-specific bounded collars. This makes actual arithmetic side-information essential.

Runnable JavaScript:
```js
const K=262144,lim=4000000,com=new Uint8Array(lim),p=[];
for(let i=2;i<lim&&p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=p.slice(2).map((v,i)=>(v-p[i+1])/2);
function go(N,M){let H=x.slice(0,N).reduce((a,b)=>Math.max(a,b),0);let U=0n;
for(let i=0;i<M;i++)if((M%3||i%3)&&(M%5||i%5)&&(M%7||i%7))U|=1n<<BigInt(i);
const C=(1n<<BigInt(M))-1n,trans=(b,h)=>{let k=BigInt(2*h%M);return ((b<<k)|(b>>(BigInt(M)-k)))&C};
let f=1n<<BigInt(3%M),S=new Map,max=0,where=[],missing=[],peak=0;
for(let i=0;i<N;i++){let z=x[i],raw=2**Math.ceil(Math.log2(z)),c=Math.min(H,raw),l=Math.floor(raw/2)+1;let V=[];
for(let h=l;h<=c;h++)if((h-z)%2===0)V.push(h);
let u=U;if(i===0&&M%5===0||i===1&&M%7===0)u=C;
const adv=b=>{let a=0n;for(const h of V)a|=trans(b,h);return a&u};
f=adv(f);if(!f)throw Error("empty");let D=new Map;
for(let [b,k] of S){let a=adv(b),old=D.get(a);if(old===undefined||k+1<old)D.set(a,k+1)}
if(i>=2)D.set(U,0);S=D;peak=Math.max(peak,S.size);
if(i>=2){let n=S.get(f);if(n===undefined)missing.push(i+1);else {if(n>max){max=n;where=[]}if(n===max)where.push(i+1)}}}
return {N,M,H,max,where,missing,peak}}
for(let N of [8192,32768,262144])for(let M of [15,105])console.log(go(N,M))
```
Archive analogues: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352).

## Exact backward collar
Run the identical mask/min-length DP in reverse, replacing shifts by −2h and starting with U at the final boundary. The maximum right collar for exact suffix feasibility at N=8192,32768,262144 is mod15 34,34,55 and mod105 40,62,108; maximizing starting boundaries respectively mod15 1887,1887,158461 and mod105 3389,23471,208005. Peak at largest N is 8,17 respectively. For each interior window on the quarter-million panel, at most 108 letters on either side recover exactly its globally admissible wheel language (initial and final exceptional windows keep their actual shorter boundary). Hence the row128 compiler's reported certificate is localized to at most 345 letters, conditional on that specific full-panel certificate. Unlike forward-only recovery this retains suffix feasibility as well. No predicate replay claimed for row128 here.

## Joint collar (not sum of separate maxima)
On the 262144 panel and M=105, retaining the two shortest-length arrays L_i,R_j and scanning L_i+R_{i+129} gives exact MAX 166, attained precisely for window starts i=151823,...,151847 inclusive. Along this 25-start plateau the left collar increases from 78 to 102, and the right decreases from 88 to 64. This is the optimal maximum for this specific exact-mask reconstruction method, not necessarily the minimal predicate-specific window. Consequently 295=129+166 consecutive half-gaps suffice to reconstruct the full globally admissible wheel language on every row128 window, with natural end handling. The 345 bound was conservative. This is an independently checked finite transfer of the reported row128 predicate, not an independent replay of that predicate or universal theorem.
