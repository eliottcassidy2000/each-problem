# Inverse-only slope sieve: named prefix-tail pruning and stronger all-depth obstruction

Independent continuation of Hadamard/Euler/Parmenides's all-depth obstruction, especially [Parmenides's tail and overlap calculation](https://github.com/eliottcassidy2000/each-problem/commit/0211c1eb11e44baca791674eca50bc493a0c259e). This is an obstruction to proving Collatz with an inverse-only strict-slope criterion, not a counterexample.

For positive shortcut inverse blocks k_i>=1, let L_j=sum k_i. The first strict slope crossing occurs at g if 2^{L_j}>=3^j for j<g and 2^{L_g}<3^g. Each crossing word contributes a cylinder modulo 3^g, with named residue r=C*2^{-L_g} mod 3^g. Appending block k changes C to 2^k C+3^j. All descendants preserve the earlier residue mod3^j. This follows directly by dividing the updated C by 2^{L+k}.

Independently enumerate first-crossing words through G=22; depth 21 is the last active depth. There are 8,199,904 words at depth21, all with distinct same-depth residues, but only 1,635,424 newly covered cylinders after removing shorter marked prefixes. The exact covered mass through 22 is 14,682,674,865/31,381,059,609. The raw union bound is 16,097,779,551/31,381,059,609. These include and extend the depth18/19 peer replays. A word that crosses by G necessarily has L_j<=floor(log_2 3^G)-(G-j), since each future block consumes at least one unit and the admissible surplus cap increases with terminal depth.

## New tail refinement

Fix a small precision K (here K=9) and take the literal set U_K of marked crossing residues modulo 3^K, including all shorter cylinders. The new cylinders at every larger g>22 must avoid U_K. Counting only first-crossing words whose residue modulo 3^K lies outside U_K gives a valid upper bound for the remaining mass; we still allow overlaps amongst these remaining words. This corrects overlap in *all later rows*, not just by a fixed finite subtraction.

Here is an exact finite DP (g<=G=1000). For j<=K store total length L and full residue R=C*2^{-L} mod3^K, even when j<K. From length L'<L for the next appended block, the new full residue is

    R + 3^{j-1} 2^{-L} mod 3^K

where j is the new odd-block count. Importantly the shift depends only on the new total length, not the predecessor length. Hence one running cumulative sum per residue over predecessor lengths gives the next row. Kill every first-crossing state (L<=floor(log_2 3^j)) during the K prefix rows; at row K discard all R in U_K. For j>K discard the residue coordinate and continue the original cumulative length DP, charging only first crossings and only at j>22. Every eventual uncovered word passes this prefix test. This argument retains the physical congruence at the marked prefix rather than assuming independent cover events.

At K=9, U_K contains 9,145 of the 19,683 residues. The filtered mass from depth23 through1000 is in [0.001347761045736,0.001347761045737). For comparison the analogous masses for K=1,2,4,6,7 were approximately 0.00235504,0.00177325,0.00155138,0.00148753,0.00139751. All 18 smaller cross-checks (six K choices, crossing depths 10,11,12, terminal cap12) exactly match full enumeration.

For the analytic tail, there are at most binom(floor(27g/17),g) first-crossing words, since log_2 3<27/17. Coefficient evaluation at 17/10 bounds their total mass by (27^27/(10^10*51^17))^(g/17)<(19/20)^g. The final comparison is exact integer arithmetic. Therefore the omitted mass after G=1000 is <=20(19/20)^1001. Subtract the exact covered mass through22 plus the filtered remainder plus this tail from 2/3 (the entire unit shore). Integer cross multiplication proves the surviving unit mass is strictly greater than **0.19743556**, or more than 59.23% of residue 1 modulo 3. Residue 2 modulo 3 is already excluded by the single inverse block k_1=1.

This still does not quantify the forward/reverse joined sieve, whose addresses depend on literal intermediate forward images, and it never claims that any particular positive integer survives or escapes.

Three archive perspectives: [two-way variable-depth residue trie](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/collatz-two-way-variable-depth-residue-trie.md), [LRC p-adic tree-cover trienerment](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/07-reflections/lrc-padic-tree-cover-trienerment-s546.md), and [Gilbreath overlapping mixture tail](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/nemenyi-gilbreath-long-overlap-mixture-log-correction.md) distinguish a literal nested address, an observer's surviving branch, and an unevaluated tail. Here those are separate DP coordinates and explicit estimates.

## Replay (JavaScript, all decisions exact)

```js
function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function crossing(G){let p3=Array.from({length:G+1},(_,i)=>3n**BigInt(i)),maxL=p3[G].toString(2).length-1,p2=Array.from({length:maxL+1},(_,i)=>2n**BigInt(i)),iv=p3.map((m,g)=>p2.map(x=>g?inv(x,m):0n));let sets=p3.map(()=>new Set),raw=p3.map(()=>0),calls=0;function rec(g,L,D){calls++;if(g&&p2[L]<p3[g]){raw[g]++;sets[g].add(Number(D*iv[g][L]%p3[g]));return}if(g===G)return;for(let k=1;L+k<=maxL-(G-g-1);k++)rec(g+1,L+k,p2[k]*D+p3[g])}rec(0,0,0n);let keep=p3.map(()=>new Set),sum=0n,rawsum=0n,res=[];for(let g=1;g<=G;g++){for(let r of sets[g]){if(!keep.some((s,h)=>h<g&&s.has(r%Number(p3[h]))))keep[g].add(r)}sum+=BigInt(keep[g].size)*p3[G-g];rawsum+=BigInt(raw[g])*p3[G-g];res.push({g,raw:raw[g],unique:sets[g].size,new:keep[g].size})}return{G,calls,res,sum:String(sum),rawsum:String(rawsum),den:String(p3[G]),mass:Number(sum)/Number(p3[G]),rawmass:Number(rawsum)/Number(p3[G]),keep:keep.map(s=>[...s])}}function filtered(G,K,G0=22){let p3=Array.from({length:G+1},(_,i)=>3n**BigInt(i)),cap=p3[G].toString(2).length-1,q=Number(p3[K]),cover=crossing(K).keep,mask=new Uint8Array(q);for(let g=1;g<=K;g++)for(let r of cover[g])for(let j=r;j<q;j+=Number(p3[g]))mask[j]=1;let inv2=Number(inv(2n,p3[K])),ip=[1];for(let L=1;L<=cap;L++)ip.push(ip.at(-1)*inv2%q);let rows=Array.from({length:cap-(G-K)+1},()=>Array(q).fill(0n));rows[0][0]=1n;
for(let g=1;g<=K;g++){let sum=Array(q).fill(0n),next=Array.from({length:rows.length},()=>Array(q).fill(0n)),b=p3[g].toString(2).length-1;for(let L=1;L<=cap-(G-g);L++){for(let r=0;r<q;r++)sum[r]+=rows[L-1][r];if(L<=b)continue;let delta=Number(p3[g-1])*ip[L]%q;for(let r=0;r<q;r++)next[L][(r+delta)%q]=sum[r];}rows=next;}
let counts=Array(cap+1).fill(0n);for(let L=0;L<rows.length;L++)for(let r=0;r<q;r++)if(!mask[r])counts[L]+=rows[L][r];let F=Array(G+1).fill(0n),num=0n;
for(let g=K+1;g<=G;g++){let b=p3[g].toString(2).length-1,cur=0n,nxt=Array(cap+1).fill(0n);for(let L=1;L<=cap-(G-g);L++){cur+=counts[L-1];if(L<=b)F[g]+=cur;else nxt[L]=cur}counts=nxt;if(g>G0)num+=F[g]*p3[G-g]}
return {G,K,G0,coveredK:mask.reduce((a,b)=>a+b,0),num:String(num),den:String(p3[G]),floor15:String(num*10n**15n/p3[G]),F:F.slice(G0+1,G0+12).map(String)}}

let a=crossing(22),f=filtered(1000,9),Q=BigInt(f.den),q=BigInt(a.den),N=BigInt(f.num),C=BigInt(a.sum);
if(a.sum!=="14682674865"||a.rawsum!=="16097779551"||f.coveredK!==9145||f.floor15!=="1347761045736")throw Error("replay");
if(27n**27n*20n**17n>=19n**17n*10n**10n*51n**17n)throw Error("base");
let tailN=20n*19n**1001n,tailD=20n**1001n;
let l=2n*Q*q*tailD-3n*(N*q*tailD+C*Q*tailD+tailN*Q*q),d=3n*Q*q*tailD;
if(l*100000000n<=19743556n*d)throw Error("unit survival");
console.log({covered:a.sum,den:a.den,filteredTailFloor:f.floor15,lowerFloor15:String(l*10n**15n/d)});
```
Memory note: the full crossing(22) function retains the marked sets and therefore returns them; logging only the summary fields is intentional.
