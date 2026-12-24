# Nonsplit rank-eight Gewirtz candidate has a 1,107-line observer and mod-three guard

Chronological transfer S6530. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/polygon_mersenne_apex_gewirtz_20261201/README.md).

The source's conditional signed Gewirtz model gives symmetric B=S−I over F3, B²=0, rank≥8, with 57 projectively distinct norm−1 row lines and no orthogonal pair in a rank factorization B=YQYᵀ. Rank8 split Q is impossible; examine the remaining nonsplit Q=diag(1,1,1,1,1,1,1,2), the nonsquare determinant type.

The orthogonality graph on the normalized norm2 projective lines has exact parameters (1107,378,117,135), replayed below over all 612,171 unordered pairs. Its nonprincipal eigenvalues solve x²+18x−243=0, namely 9 and −27; Hoffman gives α≤floor(1107·27/(378+27))=73, so this bound does NOT yet exclude the required57. The square-zero property adds a stronger marked combinatorial guard: Y full column rank and Q invertible imply from B²=0 that YᵀY=0. For any test vector v, Σ_i(vᵀQY_i)²=0 mod3. Every nonzero square is1 in this field, so since there are57 selected lines, **every ambient norm2 line has a multiple of three selected orthogonal neighbors**. For an outside line, the degree into the candidate is therefore a multiple of3; for an inside line it is zero. This is an exact additional test beyond independence. The first two SRG moment totals on the 1050 outside lines are Σd=21546 and Σd²=452466, derived by counting edges and ordered pairs of selected neighbors. It provides a small constrained degree-bank problem for future searches; not an impossibility proof.

Exact bit-packed replay:
```js
const d=[1,1,1,1,1,1,1,2],vs=[];const dot=(a,b)=>{let x=0;for(let i=0;i<8;i++)x+=d[i]*a[i]*b[i];return x%3};for(let c=1;c<6561;c++){let a=[],z=c;for(let i=0;i<8;i++){a.push(z%3);z=Math.floor(z/3)}if(a.find(x=>x)===1&&dot(a,a)===2)vs.push(a)}
const n=vs.length,L=Math.ceil(n/32),adj=vs.map(()=>new Uint32Array(L));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(dot(vs[i],vs[j])===0){adj[i][j>>>5]|=1<<(j&31);adj[j][i>>>5]|=1<<(i&31);}
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
if(n!==1107)throw Error("order");for(let i=0;i<n;i++){if(adj[i].reduce((x,y)=>x+pop(y),0)!==378)throw Error("degree");for(let j=i+1;j<n;j++){let v=0;for(let k=0;k<L;k++)v+=pop(adj[i][k]&adj[j][k]);if(v!==((adj[i][j>>>5]>>>(j&31)&1)?117:135))throw Error("pair");}}
```
This specifies the remaining rank-eight chart in exact terms, without claiming actual Gewirtz transports or an unrestricted Moore conclusion.
