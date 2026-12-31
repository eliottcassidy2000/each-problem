# Alternating zero-mask fiber: near-sharp uniform physical lower pressure

Based on [Lagrange's literal ordinary-clock Grundy ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) and the subsequent active/sterile phase observation. The earlier lower bound 2^(1/6) per ordinary step can be raised to sqrt(1.332949)=1.154534105..., close to the source-conditional upper sqrt(4/3)=1.154700538... for any zero-mask fiber. This is an exact finite potential certificate for the actual fixed alternating mask at root 1, not a proof of the unrestricted Collatz conjecture.

From 1 take EE to 4; then group ordinary inverse moves into two-letter macros. For an active even y≡1 mod3:
- EE sends y to 4y, always active.
- OE sends y to 2(y−1)/3, active precisely when y≡7 mod9. The actual y in this phase is at least 16, so the odd inverse is legal and does not revisit 1.
The two macros have the same alternating zero indicator. Ignore all sterile choices, only count these active branches. Each path at fixed depth has a distinct integer endpoint by deterministic forward first arrival at 1. Nothing here permits arbitrary swaps along a physical forward trajectory.

## Actual hidden-lift min bank

For modulus M=3^d keep the L=M/3 increasing residues r=3i+1. The always-available child is 4r mod M. If r≡7 mod9, the odd-child macro has three possible lifted residues 2(r+jM−1)/3 mod M, j=0,1,2. For a positive vector V, define
    (TV)(r)=V(4r mod M)+[r≡7 mod9] min_j V(2(r+jM−1)/3 mod M).
A certificate TV≥λV holds on every physical active root, not just Haar-averaged residues. Iterating this inequality over the actual tree gives total leaf weight ≥λ^n V(y), hence leaf count ≥ (min V/max V) λ^n.

At d=13, L=531441, P=10^8, take V=P initially. Repeat 100 simultaneous rounds V←floor(P TV/max TV). Final exact integer comparisons:
    10^6 TV−1332949 V ≥10623143 on all L state minima,
    min V=29310884, max V=10^8,
    checksum Σ(i+1)V_i mod1000000007=281784077.
Thus every active root has ≥ .29310884·(1332949/1000000)^n active physical histories after n blocks. The initial two ordinary letters are fixed; for odd p append one E. In the alternating zero observation at root 1 this gives
    #starts at depth p ≥ .29310884·1.332949^floor((p−2)/2),  p≥2.
In particular the per-ordinary-letter lower base exceeds 1.15453, within .000167 of the Plasma-based upper base quoted and derived by Lagrange. A d=8 certificate also gives λ=1.330233; d=11 gives λ=1.332465. These are lower certificates only, no assertion that the numerical limit is exactly 4/3.

Compact replay (the candidate-normalization step may use floating division, but the final products and comparisons are integral and below 2^53):
```js
let d=13,M=3**d,L=M/3,P=1e8;
let ee=new Int32Array(L),o0=new Int32Array(L).fill(-1),o1=new Int32Array(L),o2=new Int32Array(L);
for(let i=0;i<L;i++){let r=3*i+1;ee[i]=(4*r%M-1)/3;if(r%9===7){o0[i]=(2*(r-1)/3%M-1)/3;o1[i]=(2*(r+M-1)/3%M-1)/3;o2[i]=(2*(r+2*M-1)/3%M-1)/3;}}
let V=new Float64Array(L).fill(P),W=new Float64Array(L);
const row=i=>V[ee[i]]+(o0[i]<0?0:Math.min(V[o0[i]],V[o1[i]],V[o2[i]]));
for(let it=0;it<100;it++){let mx=0;for(let i=0;i<L;i++){W[i]=row(i);mx=Math.max(mx,W[i]);}for(let i=0;i<L;i++)W[i]=Math.floor(P*W[i]/mx);[V,W]=[W,V];}
let mi=Infinity,mar=Infinity,chk=0,mx=0;
for(let i=0;i<L;i++){mi=Math.min(mi,V[i]);mx=Math.max(mx,V[i]);mar=Math.min(mar,1000000*row(i)-1332949*V[i]);chk=(chk+(i+1)*V[i])%1000000007;}
if(mi!==29310884||mx!==P||mar!==10623143||chk!==281784077)throw Error("receipt");
```

The arithmetic mean active-row growth on Z_3, normalized to active y≡1, is exactly 4/3: EE is a bijective Haar isometry on that class, and the phase-7 subset has measure 1/3 with the active OE image Haar-uniform. Thus 4/3 is also a barrier to uniform all-root lower exponents, independent of the more general Plasma fiber upper theorem. The exact pointwise lower convergence to 4/3 remains a separate uniformity question.

Archive lenses: [Frostman minimax phase banks](https://github.com/eliottcassidy2000/math/commit/acf6e956b0a39056b8565b7e7d3cc6647879e83e); [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352); [two-ended ballot checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). The zero mask has an explicit named local inverse tree far richer than its bit observation.
