# March 6 opus S18: two distinct one-flip neighborhoods of nonreal roots

[Historical THM-025](https://github.com/eliottcassidy2000/math/blob/a02268bf7df0254ad3c54342fe1f11656c09b33d/01-canon/theorems/THM-025-real-roots-disproved.md) and [the later horned order-nine board](archive-mar05-s12-sharp-odd-hole.md) both fail full cycle-packing real-rootedness, but the failures respond differently to a one-arc edit. A shared replay with exact cubic discriminants gives:

| order-nine witness | full polynomial | triangle-only polynomial | full-failing one-arc neighbors | triangle-failing one-arc neighbors |
|---|---|---|---:|---:|
| historical S18 | 1+94x+10x²+x³ | 1+12x+6x²+x³ | 9 | 3 |
| later board | 1+136x+44x²+4x³ | 1+15x+20x²+4x³ | 8 | 0 |

Historical full failures occur on pairs (0,2),(0,3),(2,3),(2,4),(2,6),(3,4),(3,5),(3,6),(3,8), all touching the marked pair {2,3}. The triangle failures persist only at (2,3),(3,5),(3,8), all touching 3. Thus “three failing neighbors” describes the triangle-only restriction, not the full polynomial. In the later board there is no single common endpoint even for a minimum vertex cover of the failing-edit set: it needs three vertices (e.g. 0,2,3; disjoint edges (0,7),(1,2),(3,4) give the lower bound). The fixed-orbit response cannot be summarized by the center of one claw.

The historical full coefficients violate a Newton inequality after binomial normalization but are ordinarily log-concave (100≥94). This is a concrete distinction, not merely a possibility. [The quadratic equality proof](archive-mar06-opus-s15-double-root-classification.md) handles n≤8 using only the support budget. At nine the discriminant is genuinely new information. [The local conflict spectrum](archive-mar06-opus-s17-spectral-quasiregularity.md) supplies independent marked diagnostics, but spectral density alone does not separate these regimes. The peer's one-birth separation is a useful methodological parallel: explicitly test the smallest named changes before assuming two coarse families are the same.

Replay with row masks and exact integers:
```javascript
function P(A,only=false){const L=A.length,E=Array.from({length:L},(_,i)=>i),C=[];for(let f of E){function d(u,m,k){if(k>=3&&k%2&&(A[u]>>f&1))C.push([m,k]);if(only&&k===3)return;for(let j=f+1;j<L;j++)if(!(m>>j&1)&&(A[u]>>j&1))d(j,m|1<<j,k+1)}d(f,1<<f,1)}const out=[1,C.length,0,0];for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i][0]&C[j][0])){out[2]++;for(let k=j+1;k<C.length;k++)if(!((C[i][0]|C[j][0])&C[k][0]))out[3]++}return out}
function disc([d,c,b,a]){return 18*a*b*c*d-4*b**3*d+b*b*c*c-4*a*c**3-27*a*a*d*d}
for(const A of [[202,8,243,164,139,467,154,2,223],[216,37,161,230,238,129,422,2,191]]){
 console.log("base",P(A),P(A,true));
 for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){
   const B=A.slice(); B[i]^=1<<j; B[j]^=1<<i;
   const f=disc(P(B)),t=disc(P(B,true));if(f<0||t<0)console.log(i,j,f,t);
 }
}
```
