# The one-return wrap acts on the entire length-graded odd-cycle gas

Pass 496/5413, pinned index 232 (Kind-Pasteur 2026-03-14 S65).
Source: [HYP-1026–1030 archive packet](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8).

## Audit

The archived permanent-gap claim conflates a formal cubic coefficient decomposition with physical realization by a tournament. The all-order Chan–Pak problem is not settled by this. The later [H=21 component and pancyclicity proof](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-115-h21-permanent-gap.md) is the appropriate source for the actual exclusion, and [THM-4940](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) separates carry-free obstructions from base-dependent ones. The H=I(-1) mod 3 congruence follows from evaluating any integral polynomial at congruent arguments; the Euler characteristic convention must distinguish reduced and unreduced. Previous pass independently exhibited the four eighth-order witnesses. No global realization claim.

## Exact graded transfer

Let L_U(x,y)=sum over vertex-disjoint directed odd-cycle collections C of x^{|C|} y^{s(C)}, where s is the number of occupied vertices. Write P_U(x)=L_U(x,1). Take an arbitrary nonempty n-vertex tournament U and add two anchors a,b, with a→U→b→a. Write W(U) for the result. W is strong. The [December one-return Hamilton wrap](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/tournament_dictionary_one_arc_strong_hamilton_residue_wrap_20261211.md) gives H(W)=H(U)+Q(U), where Q is the complementary pair read. We lift this identity to **every** fugacity and every occupied-length grade:

```
L_W(x,y) = L_U(x,y) + (xy²/2) [
    Σ_C (x+2)^k y^s (1+y)^(n-s)
  − Σ_C (x−2)^k y^s (1−y)^(n-s) ].
```

Proof: Any new directed cycle must contain both anchors and b→a. Therefore at most one new cycle occurs in a packing. Such a cycle corresponds bijectively to a Hamilton path of U[R] for a subset R of odd size, R nonempty. Its weight is xy^{|R|+2}; arbitrary disjoint packs remain on U\R. Expand H(U[R]) by the odd-cycle packing identity (weight 2 per cycle). For a fixed pack C on U, split each constituent cycle between the internal Hamilton-path expansion (weight 2) and an exterior pack (weight x). Each unused site independently joins R or not. To select precisely odd |R|, subtract the signed sum and divide by 2. Every internal odd cycle carries sign −1 in that signed sum; every selected free site carries sign −1. This gives (x−2)^k and (1−y)^(n−s), respectively. Both anchors contribute the displayed xy². The odd projection ensures integer coefficients; no division ambiguity. Empty R is cancelled. This proves the polynomial identity with no approximation.

At y=1:
```
P_W(x)=P_U(x)+(x/2)[Σ_C 2^(n-s)(x+2)^k
                                − Σ_{C:s=n}(x−2)^k].
```
At x=2, the spanning term vanishes for n>0, giving the known complementary pair identity. At x=-1 the same formula also preserves the mod-3 congruence, without identifying the new polynomial with its H read.

## Two independent collisions

Out-neighbor bitmasks (vertices 0,...,n−1):
* n=5: A=[6,12,24,17,3], B=[22,12,24,1,10]. Both have P=1+7x and H=15, but (c3,c5)=(5,2),(4,3). W gives P_A=1+47x+10x² and P_B=1+45x+8x²: H=135 versus 123.
* n=8: A=[62,188,120,240,224,64,131,37], B=[62,188,184,112,224,64,135,41]. Both have P=1+105x+19x², H=287. Their length profiles are:
  * A: c3=15,c5=48,c7=42; two-cycle occupied sizes 6,8 have counts 14,5.
  * B: c3=15,c5=50,c7=40; two-cycle occupied sizes 6,8 have counts 13,6.
  * Wrap A: P=1+1293x+625x²+28x³.
  * Wrap B: P=1+1297x+627x²+26x³.
  Their wrapped H is identically 5311, but ΔP=P_B−P_A=−2x(x−2)(x+1). Thus H and I(-1) and the entire *input* univariate packing polynomial all fail to detect the output difference.

The exact count of named representative hits below uses one representative per isomorphism class, not all collision pairs. Nontrivial collisions of input P and wrapped H which split the wrapped P first appear at n=8 in the complete census through eight. To verify strong witnesses, independently enumerate Hamilton paths by endpoint DP and compute cycle packs by a subset DP. Results: `[{"n":2,"classes":1,"n1":0,"n2":0},{"n":3,"classes":2,"n1":0,"n2":0},{"n":4,"classes":4,"n1":0,"n2":0},{"n":5,"classes":12,"n1":1,"n2":0},{"n":6,"classes":56,"n1":3,"n2":0},{"n":7,"classes":456,"n1":76,"n2":0},{"n":8,"classes":6880,"n1":2153,"n2":228}]`. The first witness of the weaker input-P collision occurs at order five. There were 1800 direct graded equality checks at 24 (x,y) evaluation pairs for each class of orders 2–6.

## Infinite same-H, different-P strong family at many bases

Append r singleton sites to each input tournament by an ordinal sum (r≥1). Their input packing polynomials remain equal; these sites are not in old cycles. The first summand of the wrap correction is multiplied by 2^r; the spanning term is zero for r>0 since no old cycle covers a singleton. The n=8 pair has differences in weighted length coefficients +12 for k=1 and −3 for k=2. Hence after padding and wrapping, for every integer r≥1,
```
ΔP = (x/2)2^r [12(x+2) − 3(x+2)^2]
    = −3·2^(r−1)x(x²−4).
```
The resulting order 10+r tournaments are strong, both have H=287+5024·2^r, and **every positive integer base other than 2 separates them**. At r=0 the extra spanning correction is −x(x−2)^2/2. This is an exact base-dependent collision, not a claim about covering arbitrary odd integers; the differing polynomial also distinguishes the strong tournaments.

Structural links: [one-return complementary path read](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/tournament_dictionary_one_arc_strong_hamilton_residue_wrap_20261211.md) generalizes to the occupied-site partition function; [alternate-base repunits](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) explain why x=2 is not universal; [unit-offset rays and extra-vertex mean](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md) similarly separate physical padding from coverage. Peer Abel's strong residue wrapping and the archived 0.5-threshold spectral tail both motivate keeping the finer registers rather than treating one read as sufficient.

## Replay (standalone V8 JavaScript)

All counts here are exactly representable as JS integers. Class construction canonically extends all previous isomorphism types; initial color refinement uses outdegrees, then stable outgoing counts to each current color. All permutations within final color classes are tested, so no isomorphism types can be lost.

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}
function ledger(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let f=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));f[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;for(let q=s;q;q=(q-1)&s)if((q&b)&&C[q])for(let k=1;k<f[s].length;k++)f[s][k]+=C[q]*f[s^q][k-1]}let L=Array.from({length:f[0].length},()=>Array(n+1).fill(0));for(let s=0;s<N;s++)for(let k=0;k<L.length;k++)L[k][pc(s)]+=f[s][k];return L}
function poly(L){return L.map(a=>a.reduce((s,z)=>s+z,0))}
function evalL(L,x,y){return L.reduce((s,a,k)=>s+a.reduce((t,z,l)=>t+z*x**k*y**l,0),0)}
function wrap(A){let n=A.length,B=[((1<<(n+1))-2),...A.map(x=>(x<<1)|(1<<(n+1))),1];return B}
function direct(L,n,x,y){let ans=evalL(L,x,y);for(let k=0;k<L.length;k++)for(let s=0;s<=n;s++)ans+=x*y*y*L[k][s]*y**s*((x+2)**k*(1+y)**(n-s)-(x-2)**k*(1-y)**(n-s))/2;return ans}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}

let rep=[[0]],stats=[],first=null,second=null,checks=0;for(let n=2;n<=8;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let g=new Map,g2=new Map,n1=0,n2=0;
for(let A of rep){let L=ledger(A),p=poly(L).join(),h=direct(L,n,2,1),w=[1,2,3,4].map(x=>direct(L,n,x,1)),z={A,L,p,h,w};let old=g.get(p);if(old&&old.h!==h){n1++;first??={n,old,z}}else if(!old)g.set(p,z);let key=p+";"+h,old2=g2.get(key);if(old2&&old2.w.join()!==w.join()){n2++;second??={n,old:old2,z}}else if(!old2)g2.set(key,z);
if(n<=6){let W=wrap(A),LW=ledger(W);for(let x of [-2,-1,0,1,2,3])for(let y of [-1,0,1,2]){if(direct(L,n,x,y)!==evalL(LW,x,y))throw Error(JSON.stringify([A,x,y,direct(L,n,x,y),evalL(LW,x,y)]));checks++}}}
stats.push({n,classes:rep.length,n1,n2})}console.log(JSON.stringify({stats,first,second,checks}));
```
