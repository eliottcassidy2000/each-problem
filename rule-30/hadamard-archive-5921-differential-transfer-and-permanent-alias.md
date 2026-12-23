# All 256 elementary differential decoders and permanent Rule 30 aliases at every n≥6

Source: [S5921 ternary anchor / Rule 30 decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_ternary_anchor_catalan_20261208/README.md). It proves the exact one-step linear run law. Here obtain a fixed-width decoder for all rules and arbitrarily many observed steps, and classify the immediately coalescing marked fibers of Rule 30. This concerns a specific **differential observer on finite circular rows**, not Wolfram's single-seed center sequence prizes.

## 1. Exact transfer for all elementary rules

Given a fixed coarse input record (differing sites D, common bits elsewhere), let c=|D|. In circular order j_0,...,j_(c−1), set e_i=x_(j_i) XOR x_(j_(i+1)). The e-word has even parity and is in bijection with the marked unordered pair: choose first orientation at 0 and integrate the adjacent e-bits, with parity ensuring closure (global swap is removed). For c=0 or1 the marked pair is unique.

For any Boolean elementary rule f, an observed output difference at a site depends only on the mismatched sites among its three inputs, invariant under simultaneously flipping their orientations. For 0 or1 mismatches it is a fixed coarse value, for two it imposes a unary relation on e_i, and for three it imposes a binary relation on e_i,e_(i+1). Define U_i(s) as conjunction of all unary relations for that edge, V_i(s,t) as conjunction of all binary relations starting there (empty conjunction =1). Incompatible constant observations give zero. The exact number of marked pairs is
```
( tr Π_i M_i + tr Π_i Ḽ_i )/2,
M_i(s,t)=U_i(s)V_i(s,t), Ḽ_i(s,t)=(-1)^s M_i(s,t).
```
The trace closes the circular sequence and the signed trace projects to even parity. Thus two 2×2 transfers suffice, with O(n) ring operations; a two-state parity DP recovers a chosen compatible word as well. This is the all-rule extension of the specific Rule 30 linear rank formula, without an assumption of linearity or independence.

For any fixed number t of time steps, each subsequent output difference has dependency interval length ≤2t+1, and is invariant under global swap. Set the first mismatch orientation to0 in that interval and compute all others by relative e-bits. Each observed difference becomes a factor on at most 2t consecutive e-bits, even across the circular seam. A transfer retaining the last 2t−1 bits and a parity bit, with a fixed initial boundary word enumerated and closed, counts all compatible pairs in O(n·poly(t)·2^(4t)) arithmetic/time for fixed t (including computing local light-cone factors). If n≤2t brute enumeration of the ≤2t mismatch bits suffices. For t=1 the exact two-matrix trace above is considerably smaller. No claim of uniform efficient recovery for unbounded t.

## 2. Complete immediately coalescing Rule 30 fiber theorem

Let R(x)_i=x_(i−1) XOR (x_i OR x_(i+1)). For c>0 but not all sites differing, the observed h=R(x) XOR R(y) is identically zero **iff** all these occur:
* every matched run consists of a single site with common bit 0;
* every differing run has length ℓ≥2;
* the first edge in each differing run has e=1 and all later internal edges have e=0.

Proof: if at least two successive matched sites follow a difference, h at the first matched site is 1 from the left XOR. So each gap is one site. At that site h equals the common bit because both neighboring sites differ. Thus all common bits must be0. At the last differing site (right common bit0), h=1 XOR previous difference, so every run must have at least two sites. When two adjacent sites differ, the archived formula gives h_i=d_(i−1) XOR 1 XOR e_i; vanishing forces e_i=1 exactly at the first edge of the run. Conversely these rules make all rows zero. In the all-different case h is the cyclic boundary of x, hence vanishes just for the complementary constant pair. The all-matched case is trivial.

If the nontrivial pattern has b runs, orientations of these b runs remain independent modulo one global swap, so the immediately coalescing marked fiber is exactly 2^(b−1). After one step each pair has equal words, hence the **entire future output difference tape is zero**. No finite or infinite sequence of subsequent difference observations can separate those marked pairs. This is a real all-time information obstruction, not just a rank loss at t=1.

All n≥6 have permanent ambiguity: take b=2 differing runs of lengths 2 and n−4 separated by single common zeros. More generally b≤floor(n/3), and exact number of coarse patterns for each b≥1 is
```
(n/b) binom(n−2b−1,b−1).
```
Count lengths ℓ_i≥2 summing n−b as ordered compositions; choose the first gap from n sites and divide by b for cyclic starting choices. Thus the largest immediately coalescing fiber has size 2^(floor(n/3)−1), including for n=6 the first size-2 fiber. Exact ambiguity survives every subsequent differential read, though an observation of a common output value may distinguish the pairs.

## 3. Exact finite all-time distinction

For each n, state set is all unordered binary pairs with repetitions. Its deterministic transition applies R to both rows. Initially color by current difference d; iterate the refinement color_new(s)=(d(s),color_old(R(s))). The number of colors strictly increases until the equivalence stabilizes (same count implies no further split). Intersect the final colors with the original coarse record including common values. This determines ALL future difference-stream equivalences exactly:
```
n   marked inputs   final classes   largest fiber
3        36             36              1
4       136            136              1
5       528            528              1
6      2080           2074              2
7      8256           8249              2
8     32896          32876              2
9    131328         131283              4
10   524800         524710              4
```
For n=3,4,5 at most 1,3,3 future difference tapes identify every marked input. For n=6 even two more steps can create permanent aliases, e.g. pairs (45,54) and (46,53), interpreted as binary 6-bit rows with low-bit origin. Their common coarse data is d=27, common-one mask36. Their output differences are both 54 at the first step, and both 0 from the second onward. For n≥6 the constructive one-step family proves permanence at all widths, not merely multiples of a single period. The observed maximal stable fibers through 10 match the lower bound; no general maximality claim.

## Reproducible checks
152,384 nonempty initial-coarse/one-step fibers over all 256 rules and n=3,4,5 were compared to the exact relative-edge transfer computation. The following is the independent finite-state all-time calculation and explicit immediate coalescence law check.
```js
function evo(rule,x,n){let y=0;for(let i=0;i<n;i++){let j=((x>>>((i+n-1)%n)&1)<<2)|((x>>>i&1)<<1)|(x>>>((i+1)%n)&1);y|=((rule>>>j)&1)<<i}return y}
function pc(x){let c=0;for(;x;x&=x-1)c++;return c}
for(let n=3;n<=10;n++){let q=1<<n,ns=q*(q+1)/2;let off=x=>x*q-x*(x-1)/2,id=(x,y)=>x<=y?off(x)+y-x:off(y)+x-y;let nx=new Int32Array(ns),ds=new Int32Array(ns),cs=new Int32Array(ns),R=Array.from({length:q},(_,x)=>evo(30,x,n));let immediate=new Map;
for(let x=0;x<q;x++)for(let y=x;y<q;y++){let i=id(x,y);nx[i]=id(R[x],R[y]);ds[i]=x^y;cs[i]=ds[i]|((x&y)<<n);if(x!==y&&R[x]===R[y])immediate.set(cs[i],(immediate.get(cs[i])||0)+1)}
let bin=(a,b)=>{let v=1;for(let j=1;j<=b;j++)v=v*(a-j+1)/j;return Math.round(v)};
let hist=new Map;for(let [key,count]of immediate){let d=key&(q-1),b=n-pc(d);if(!b){if(count!==1)throw Error('complement');continue}if(count!==2**(b-1))throw Error('run fiber');hist.set(b,(hist.get(b)||0)+1)}
for(let b=1;b<=n;b++){let expect=3*b<=n? n*bin(n-2*b-1,b-1)/b:0;if((hist.get(b)||0)!==expect)throw Error('hist')}
let color=ds.slice(),num=q,stats=[];for(let t=0;;t++){let counts=new Map;for(let i=0;i<ns;i++){let k=cs[i]+color[i]*q*q;counts.set(k,(counts.get(k)||0)+1)}let max=0;for(let v of counts.values())max=Math.max(v,max);stats.push([t,counts.size,max]);let next=new Int32Array(ns),m=new Map;for(let i=0;i<ns;i++){let k=ds[i]+q*color[nx[i]];if(!m.has(k))m.set(k,m.size);next[i]=m.get(k)}if(m.size===num){console.log(n,ns,stats.at(-1));break}color=next;num=m.size}}
```
Three archive roots: ternary coarse anchor, Catalan 8–9–10 distinction, and Rule 90 parity-transfer seam; Gauss S130's overlapping-window graph rank and Neményi S143's binary carousel recall the same need to retain relative edge bits. Here the permanent loss mechanism is actual coalescence of pair dynamics, not an assertion about irreducibility of the single-row process.

### Literal all-rule transfer replay
```js
function fiber(rule,n,d,common,h){let idx=[],rank=Array(n).fill(-1);for(let i=0;i<n;i++)if(d>>>i&1){rank[i]=idx.length;idx.push(i)}let c=idx.length;if(!c)return h===0?1:0;let U=Array.from({length:c},()=>[1,1]),V=Array.from({length:c},()=>[1,1,1,1]);for(let i=0;i<n;i++){let p=[(i+n-1)%n,i,(i+1)%n],dif=p.filter(j=>d>>>j&1),m=dif.length;for(let b=0;b<1<<Math.max(0,m-1);b++){let x=0,y=0,z=0,k=0;for(let j of p){let bit;if(d>>>j&1){if(k)z^=b>>(k-1)&1;k++;bit=z;}else bit=common>>>j&1;x=(x<<1)|bit;y=(y<<1)|(bit^(d>>>j&1))}let ok=((rule>>>x^rule>>>y)&1)===(h>>>i&1);if(!ok){if(m<=1)return 0;if(m===2)U[rank[dif[0]]][b]=0;else V[rank[dif[0]]][b]=0}}}if(c===1)return U[0][0];let out=0;for(let start=0;start<2;start++){let dp=[[0,0],[0,0]];dp[start][start]=1;for(let i=0;i<c-1;i++){let next=[[0,0],[0,0]];for(let a=0;a<2;a++)for(let z=0;z<2;z++)for(let b=0;b<2;b++)next[b][z^b]+=dp[a][z]*U[i][a]*V[i][a+2*b];dp=next}for(let a=0;a<2;a++)out+=dp[a][0]*U[c-1][a]*V[c-1][a+2*start]}return out}
let checks=0;for(let n=3;n<=5;n++){for(let rule=0;rule<256;rule++){let map=new Map;for(let x=0;x<1<<n;x++)for(let y=x;y<1<<n;y++){let d=x^y,common=x&~d,h=evo(rule,x,n)^evo(rule,y,n),key=d|(common<<n)|(h<<(2*n));map.set(key,(map.get(key)||0)+1)}for(let [key,count] of map){let mask=(1<<n)-1,d=key&mask,common=(key>>>n)&mask,h=key>>>(2*n);let f=fiber(rule,n,d,common,h);if(f!==count)throw Error('transfer');checks++}}}
console.log(checks); // 152384. Uses evo() from the preceding block.
```
