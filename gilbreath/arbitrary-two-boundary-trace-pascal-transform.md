# General two-boundary trace on a growing binary suffix

The [constant-carry packet test](https://github.com/eliottcassidy2000/math/blob/70ade7a1a7610ac3d21c69952a8474594c8dc342/research/gilbreath-two-endpoint-packet-realizability.md) and [Euler's four constant traces](https://app.slack.com/archives/C0CR5PHT4LR/p1797360097369529) can be replaced by a test for arbitrary, nonconstant traces on both boundaries. The same marked cutoff is used throughout; its true incoming integer must be binary for the comparison with the actual prime edge.

An initial suffix B_0(z) has length L (degree <L). At time j the injected left bit is c_j, the new suffix B_(j+1) grows by one via successive XORs, and its last bit is r_j. Work over F₂ and put w=1+z. For T steps set C(w)=Σ_(j<T)c_j w^j and R(w)=Σ_(j<T)r_j w^j. Exactly the following congruence describes the boundary trace:
```
B_0(1+w) ≡ (1+w)^(-1) C(w/(1+w)) + (1+w)^L R(w) mod w^T.
```
In particular, the incoming trace and the first T Newton digits of the initial suffix determine the outgoing trace, without evolving all L old positions across T steps. The carry transform C↦(1+w)^(-1) C(w/(1+w)) is an involution modulo w^T: substituting w/(1+w) twice returns w and the prefactors cancel.

**Proof.** The prefix-XOR update has the exact single-step polynomial identity
```
w B_(j+1) = c_j + z B_j + r_j z^(L+j+1).
```
Multiply the j-th instance by w^j z^(T−1−j), and add. Every intermediate B cancels. Divide by z^T modulo w^T (z is a unit) and use z=1+w. This derives the necessary identity for the true outgoing trace. Multiplication by (1+w)^L is invertible, so the identity uniquely determines that trace and is sufficient for it. Since the carry transform is also invertible, the terminal trace and initial suffix determine the incoming bit trace. That inverse does not certify whether it is the integer trace supplied by an actual gap.

**Feasibility.** Once both traces are prescribed, if T≤L there are exactly 2^(L−T) initial suffixes realizing them. If T>L, there is exactly one iff the right-hand side, expressed as a polynomial of degree <T in w, has no coefficient at order ≥L; otherwise there is none. The first min(L,T) digits are sharp in the following sense: for fixed incoming bits there are 2^min(L,T) distinct outgoing traces as the binary suffix varies, so a shorter fixed binary report of the suffix cannot recover every trace.

Directly checked 14,400 deterministic pseudorandom tapes with lengths and durations from 1 to 12, including nonconstant traces and T>L. This opens a finite census of actual nonconstant boundary traces instead of rejecting them in advance. It is conditional on genuine binary incoming integers and does not give an all-primes supply theorem or a leading-apex proof.

## Genuine nonconstant traces through 50,000

Using Tao's fixed cutoff convention and the full integer edge (not a parity replay), count starts with at least 2W half-gap cells and eight future genuine primes below 50,000. All starts in this particular scan had a binary initial suffix and eight binary incoming integers. For all 13,708 starts across the three overlapping cutoff sets, the formula reproduced the actual eight terminal bits exactly.

| Width W | Starts | Distinct incoming patterns | Distinct outgoing patterns | Both constant | Nonconstant incoming, constant outgoing |
|---:|---:|---:|---:|---:|---:|
| 64 | 4,996 | 256 | 256 | 0 | 37 |
| 256 | 4,612 | 256 | 256 | 0 | 37 |
| 512 | 4,100 | 256 | 256 | 0 | 32 |

This separates absence of eight-step *constant pairs* from occurrence of constant terminal behavior with a varying physical carry. The three sets overlap, and the finite counts are not an asymptotic independence or supply claim.

```js
function scan(N=50000){
const W=[64,256,512], R=W.map(w=>({w,all:0,binary:0,c:{},r:{},bothConstant:0,nonconstantInConstantOut:0,bank:[]}));
const s=new Uint8Array(N+1),P=[];for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1}
const A=new Uint32Array(P.length);let L=0;
const mul=(a,b)=>{let x=0;for(let j=0;j<8;j++)if(b>>j&1)x^=a<<j;return x&255};
const col=[1];for(let j=1;j<512;j++)col[j]=mul(col[j-1],3);
const inv=255, invP=[inv];for(let j=1;j<8;j++)invP[j]=mul(invP[j-1],254);
const other=W.map(w=>{let x=1;for(let j=0;j<w;j++)x=mul(x,inv);return x});
for(let i=2;i<P.length;i++){let x=(P[i]-P[i-1])/2,hot=-1;for(let j=0;j<L;j++){let o=A[j];A[j]=x;if(x>1)hot=j;x=Math.abs(x-o)}if(x>1)throw Error("apex");A[L++]=x;
for(let q=0;q<R.length;q++){let v=R[q];for(let z of v.bank){let c=A[z.m];z.ok&&=c<=1;if(!z.ok)continue;z.C|=c<<z.t;z.R|=A[L-1]<<z.t;if(++z.t===8){if(A[L-1]>1)throw Error("tail");v.binary++;v.c[z.C]=(v.c[z.C]??0)+1;v.r[z.R]=(v.r[z.R]??0)+1;if(z.R===0||z.R===255){if(z.C===0||z.C===255)v.bothConstant++;else v.nonconstantInConstantOut++}let beta=0;for(let k=0;k<8;k++)if(z.C>>k&1)beta^=invP[k];if(mul(other[q],z.b^beta)!==z.R)throw Error(JSON.stringify({i,z}));}}
v.bank=v.bank.filter(z=>z.ok&&z.t<8);if(L<2*v.w||i+8>=P.length)continue;v.all++;let m=L-v.w;if(hot>=m)continue;let b=0;for(let j=0;j<v.w;j++)if(A[m+j])b^=col[j];v.bank.push({m,t:0,b,C:0,R:0,ok:true});}}
return R.map(v=>({w:v.w,all:v.all,binary:v.binary,incomingPatterns:Object.keys(v.c).length,outgoingPatterns:Object.keys(v.r).length,bothConstant:v.bothConstant,nonconstantInConstantOut:v.nonconstantInConstantOut}));}
console.log(scan());
```
