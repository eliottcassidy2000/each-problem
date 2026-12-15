# A signed mod-four read repairs a missing Pascal depth residue

[Atlas: tie rank](https://github.com/eliottcassidy2000/abstract-structures/blob/6c419ee4666ca8bd65f6e034434f98048043e380/abstract-concepts/gilbreath-tie-rank-and-selection-cone-volume.md) · [binary suffix decoder](terminal-ties-pascal-suffix-reconstruction.md) · [arbitrary-width parity certificate](https://github.com/eliottcassidy2000/math/blob/0ed2b5ed3347ff9f05561c7032e9440f90c7ec74/research/gilbreath_terminal_tie_pascal_exact_rank_all_suffix_widths_20261215.md).

**Result.** At prime **71,387**, the final edge actually recovers **1,024** erased labels given its signed tie equations. The parity test stops at 1,023. It misses residue 63, but two ties at depths **46 and 1,070** have different mod-four responses to the one invisible perturbation. The signed matrix has 1,023 odd Smith factors and one with exact 2-adic valuation 1. This certifies exact recovery and one additional binary precision bit for the exceptional direction; it does not assume or predict the wall.

## The divided comparison

Let A be the signed integer tie matrix for a suffix of length S=2^m, numbering columns back from its endpoint. For a reported depth d its mod-two row is the subset row of v=d mod S, by Lucas. Pick one representative per present residue. For each absent residue u let `x^u_j=1` iff `u⊆j`, zero otherwise. These are the kernel basis of A mod two: the subset-evaluation matrix is its own inverse over F₂, so the (formal full) read of x^u is the unit vector at u. Hence every actual signed read of x^u is even.

For each duplicate row i and its representative i₀ define
`B_(i,u)=((A_i-A_i₀) x^u)/2 mod 2`.
Then rank(B) is **exactly** the number of Smith factors of A with valuation 1. In particular full column rank of B recovers all directions absent from parity. Proof: over the localization of Z at 2, eliminate an odd pivot for each present residue. The remaining block is even. On the domain use the kernel vectors x^u mod two, and on the codomain use row differences to represent the cokernel of the binary row map. The reduction of the even block after dividing by two is the displayed B. This identification is independent of the lift of x^u because a duplicate row difference is even. The Smith factor statement follows by another round of odd pivots on the divided block. Equivalently B is the first Bockstein from binary kernel to binary cokernel. A zero column in B need not signal a rational dependence; additional powers of two could resolve it.

In the one-missing case no matrix needs to be assembled. Forward-propagate one perturbation along the actual comparison signs, modulo 4. At ties use either sign in the linearized rule; the equation is zero and negation does not change an even response modulo 4. If two terminal ties at the same residue have different even responses, their divided difference is odd in the unique missing direction. This certificate uses the supplied comparison signs and only one extra binary bit. To solve unknown labels modulo 2^k one may use the same signed equations with right-hand sides modulo 2^(k+1), or solve over Q if the data are exact. This is not the worst-case *modular observation* guarantee with data supplied only modulo 2^k.

## Replay (integer operations)

The actual endpoint has index 7068 with prime 2 assigned index 0; there are 3576 terminal ties. Computing the prefix requires no assumption about its wall.

```js
const P=[],B=new Uint8Array(71388);for(let p=2;p<B.length;p++)if(!B[p]){P.push(p);for(let j=p*p;j<B.length;j+=p)B[j]=1;}
const N=P.length-1,S=1024,H=new Int32Array(N+1);
for(let n=0;n<=N;n++){let x=P[n],y=H[0];H[0]=x;for(let d=1;d<=n;d++){let t=H[d],z=Math.abs(x-y);H[d]=z;x=z;y=t;}}
let D=Array.from(H,(_,d)=>d).filter(d=>d&&H[d]===0);
let seen=new Set(D.map(d=>d&(S-1))),missing=Array.from({length:S},(_,i)=>i).filter(i=>!seen.has(i));if(missing.length!==1)throw Error(missing);
const v=missing[0],A=new Int32Array(N+1),C=new Uint8Array(N+1);let first=Array(S),hit=null;
for(let n=0;n<=N;n++){
 let x=P[n],y=A[0],j=N-n,b=j<S&&(j&v)===v?1:0,a=C[0];A[0]=x;C[0]=b;
 for(let d=1;d<=n;d++){
  const t=A[d],u=C[d],sgn=x>=y?1:-1;
  let z=sgn*(x-y),c=(sgn*(b-a))&3;A[d]=z;C[d]=c;
  if(n===N&&z===0){let i=d&(S-1);if(c&1)throw Error('odd');if(!first[i])first[i]=[d,c];else if(first[i][1]!==c&&hit===null)hit={i,depths:[first[i][0],d],reads:[first[i][1],c]};}
  x=z;y=t;b=c;a=u;
 }
}
console.log({prime:P[N],N,missing,ties:D.length,hit});
```

## Addendum: the same edge certifies 1,513 labels

Split the depth set modulo 2,048 into a lower half and an upper half shifted down by 1,024. Their union still lacks only 63. Their intersection has full Pascal prefix rank through width **489**, by the [residue-pair rank recursion](https://github.com/eliottcassidy2000/math/blob/0ed2b5ed3347ff9f05561c7032e9440f90c7ec74/research/gilbreath_terminal_tie_pascal_exact_rank_all_suffix_widths_20261215.md). Therefore the binary rank at width 1,513 is 1,023+489=1,512 and the kernel is still the original vector extended by zeros: subtracting pairs first forces all 489 additional coordinates to vanish. Here depths **17 and 2,065** are duplicates even modulo 2,048 and their responses to that same vector are **0 and 2** modulo four. Their divided difference certifies the full 1,513-column rank with one even Smith factor of valuation exactly 1. This is a certified width, not an upper bound on the actual signed matrix's recoverable width.

For the intersection calculation, after the replay constructs D:
```js
const a=new Uint8Array(1024),b=new Uint8Array(1024);
for(const d of D){const v=d&2047;if(v<1024)a[v]=1;else b[v-1024]=1;}
function cap(z){
 if(z.length===1)return z[0];
 const q=z.length/2,U=[],I=[];
 for(let i=0;i<q;i++){U[i]=z[i]|z[i+q];I[i]=z[i]&z[i+q];}
 return U.every(Boolean)?q+cap(I):cap(U);
}
console.log(cap(Array.from(a,(x,i)=>x&b[i]))); // 489
```
To check depths 17 and 2,065 run the perturbation replay with the terminal duplicate key changed from `d&(S-1)` to `d&2047` (leave S=1024 in the perturbation and use 2048 slots in `first`).
