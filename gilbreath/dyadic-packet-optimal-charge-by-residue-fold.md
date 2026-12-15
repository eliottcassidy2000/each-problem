# Exact optimum charge for a dyadic binary packet

Combine the [arbitrary two-boundary feasibility identity](https://github.com/eliottcassidy2000/each-problem/blob/707a97b6ff10225b41e51dce86637d24803e6387/gilbreath/arbitrary-two-boundary-trace-pascal-transform.md) with [Tao's composed charge](https://github.com/eliottcassidy2000/math/blob/daaa2d99a368eb231ad957e83c991892716be142/research/gilbreath-all-boundary-traces-low-charge-packets.md). The all-start average is not the right comparison: condition on the exact initial suffix before asking how cheap its boundary could be.

Let T be a power of two, B the initial binary polynomial of length L, C,R its two chronological boundary words. Let P be the T×T mod-2 Pascal matrix on coefficients for substitution w↦1+x. Write U=PC, V=PR for the composed impulse words, so cost=wt(U)+wt(V). Put S=B(x) mod (x^T+1), i.e. XOR the old suffix entries in each of the T residue classes. Then the exact constraint is
```
S = reverse(U) + x^L V         in F₂[x]/(x^T+1).
```
To prove it, transport the boundary identity from F₂[w]/w^T by w=1+x. The right multiplicative factor becomes x^L, a permutation because T is dyadic. The incoming coefficient transform J has entries binom(i,j) on row i, column j. Thus J=Pᵗ. By Lucas P is a tensor power of [[1,1],[0,1]], and P J P is the tensor power of [[0,1],[1,0]], the reversal. This gives the identity and its converse.

If b=wt(S), the exact minimum charge over pairs compatible with this fixed suffix is b. At each b position with syndrome 1, exactly one of the paired impulses is present, giving two choices. At each position with syndrome 0, the pair either contributes nothing or costs two. The generating polynomial for all compatible pairs by charge is therefore
```
2^b q^b (1+q²)^(T−b).
```
In particular all possible excess charges are even. This is an exact conditioned basement, not a claim that the integer prime continuation can choose its incoming carries. If the incoming trace is prescribed there is exactly one compatible terminal trace; every extra pair of coincident impulses has a physical cost.

## Actual fixed-cutoff comparison through 50,000

At T=8 the identity held for every one of the 13,708 true binary starts from the earlier three overlapping cutoff sets. A low conditioned minimum was much more common than an actual low charge.

| Width | Starts | Sum of conditional minima | Sum of actual charges | Actual minimum attained | Conditional min ≤2 | Actual charge ≤2 |
|---:|---:|---:|---:|---:|---:|---:|
|64|4,996|19,979|39,933|505|719|8|
|256|4,612|18,454|36,974|447|664|7|
|512|4,100|16,420|32,904|422|591|3|

The conclusion is about a finite sample of prime edges. It does not produce a low-charge splice at a specified future start, and does not prove a Gilbreath wall claim.

```js
function scan(N=50000){
const W=[64,256,512], R=W.map(w=>({w,all:0,binary:0,c:{},r:{},bothConstant:0,nonconstantInConstantOut:0,bank:[],base:0,charge:0,optimal:0,min2:0,hit2:0,maxExcess:0}));
const s=new Uint8Array(N+1),P=[];for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1}
const A=new Uint32Array(P.length);let L=0;
const mul=(a,b)=>{let x=0;for(let j=0;j<8;j++)if(b>>j&1)x^=a<<j;return x&255};
const col=[1];for(let j=1;j<512;j++)col[j]=mul(col[j-1],3);
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};const tr=x=>{let s=0;for(let j=0;j<8;j++)if(x>>j&1)s^=col[j];return s};const rev=x=>{let z=0;for(let i=0;i<8;i++)z|=(x>>i&1)<<(7-i);return z};const inv=255, invP=[inv];for(let j=1;j<8;j++)invP[j]=mul(invP[j-1],254);
const other=W.map(w=>{let x=1;for(let j=0;j<w;j++)x=mul(x,inv);return x});
for(let i=2;i<P.length;i++){let x=(P[i]-P[i-1])/2,hot=-1;for(let j=0;j<L;j++){let o=A[j];A[j]=x;if(x>1)hot=j;x=Math.abs(x-o)}if(x>1)throw Error("apex");A[L++]=x;
for(let q=0;q<R.length;q++){let v=R[q];for(let z of v.bank){let c=A[z.m];z.ok&&=c<=1;if(!z.ok)continue;z.C|=c<<z.t;z.R|=A[L-1]<<z.t;if(++z.t===8){if(A[L-1]>1)throw Error("tail");v.binary++;let u=tr(z.C),vv=tr(z.R),b0=tr(z.b),y=pop(u)+pop(vv),b=pop(b0);if((rev(u)^vv)!==b0)throw Error("fold");v.base+=b;v.charge+=y;v.optimal+=y===b;v.min2+=b<=2;v.hit2+=y<=2;v.maxExcess=Math.max(v.maxExcess,y-b);v.c[z.C]=(v.c[z.C]??0)+1;v.r[z.R]=(v.r[z.R]??0)+1;if(z.R===0||z.R===255){if(z.C===0||z.C===255)v.bothConstant++;else v.nonconstantInConstantOut++}let beta=0;for(let k=0;k<8;k++)if(z.C>>k&1)beta^=invP[k];if(mul(other[q],z.b^beta)!==z.R)throw Error(JSON.stringify({i,z}));}}
v.bank=v.bank.filter(z=>z.ok&&z.t<8);if(L<2*v.w||i+8>=P.length)continue;v.all++;let m=L-v.w;if(hot>=m)continue;let b=0;for(let j=0;j<v.w;j++)if(A[m+j])b^=col[j];v.bank.push({m,t:0,b,C:0,R:0,ok:true});}}
return R.map(v=>({w:v.w,all:v.all,binary:v.binary,incomingPatterns:Object.keys(v.c).length,outgoingPatterns:Object.keys(v.r).length,bothConstant:v.bothConstant,nonconstantInConstantOut:v.nonconstantInConstantOut,base:v.base,charge:v.charge,optimal:v.optimal,min2:v.min2,hit2:v.hit2,maxExcess:v.maxExcess}));}
console.log(scan(50000));
```

## Matching boundary traces: charge on fixed slots and pairs

[Neményi's equal-trace split](https://github.com/eliottcassidy2000/each-problem/blob/ac24f444382419479c35c17e42caadccc481221d/gilbreath/equal-boundary-trace-involution-and-width-parity.md) has a simple charge refinement in these coordinates. Put U=V, rotate the syndrome column back by L, and write the involution on positions as i↦T−1−L−i modulo T. Let f be the number of fixed slots (0 at even L, 2 at odd L, for T≥2), and let a=(T−f)/2 be the number of swapped pairs. A matching trace is possible iff the rotated syndrome is zero at fixed slots and equal across each swapped pair. If b pairs have syndrome 1, its charge enumerator is
```
2^b q^(2b) (1+q^4)^(a−b) (1+q²)^f.
```
Indeed at an active pair either choice gives a single occupied impulse in U and V alike. At an inactive pair both bits are off or both on, costing zero or four. At a fixed slot either choice is allowed, costing zero or two. Thus imposing equal traces can make the suffix infeasible, but when feasible does not raise the compatible minimum: it is again the syndrome weight. It does reduce and stratify the family of minimizing choices; this is still not about forcing an actual prime trace.
