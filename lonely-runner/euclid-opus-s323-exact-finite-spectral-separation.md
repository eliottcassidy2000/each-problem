# Opus S323: exact finite spectral separation of normalized arc-unions

Pass197, final index3908. [THM886](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-886-selector-alpha-recoordinatization.md) reports near-matching depth-ten α profiles for raw-safe proxy twins. [Later S324 THM890](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-890-depth-separation-return-alpha.md) observes numerical deeper separation, no merging at the proposed return radius, and names the exact folded-object test open. This pass proves a finite deterministic moment separator, with an exact *first* coefficient distinction for the proxy twins. It does not identify their genuine folded/eroded fingerprints with raw-safe geometry. Roots S321 metric cyclotomic measure, S322 moment terminal variance, S125 exact physical angular cells, THM789 named return sidecar. Peer KPS S305 retains intercept and parity rather than marginal count; Cauchy S19b names long-cycle information; Eloquently similar issue here, mathematically distinct.

## Finite-identifiability theorem
Let E,F be distinct positive-length finite unions of arcs on the circle, modulo null sets, with normalized Lebesgue probabilities μ_E, μ_F. Let G be whichever union has smaller total length (in case of equality choose the one with fewer components), J its number of circular components. Then some complex Fourier moment at order 1≤k≤J differs, and hence some Verblunsky coefficient α_0,…,α_{J−1} differs. In particular any two unions with at most J components are uniquely determined, up to null sets, by their first J complex moments. This uses the interval support geometry, not a generic truncated-moment uniqueness claim.

Proof: write g=1_G/|G|−1_H/|H| with H the other union. Because |G|≤|H|, g≥0 on G and g≤0 outside G. Let a_j,b_j be the 2J cyclic boundary points of G. The real trigonometric polynomial
 T(t)=±∏_{j=1}^J sin(π(t−a_j)) sin(π(t−b_j))
has degree J, is periodic (even number of factors), and choose overall sign so it is positive on G interiors and negative outside. Then gT≥0, strictly positive on the symmetric difference except boundaries, which has positive measure. Thus ∫gT>0. Equality of first J complex moments and their conjugates, plus mass zero at k0, would force ∫gT=0, contradiction. The standard finite positive-definite Toeplitz/Szegő recursion turns first J moments bijectively into J Verblunsky coefficients here (the measures have interval support, hence all finite Gram matrices invertible). This proves deterministic separation; the rank does not grow indefinitely.

Quantitative version: write TV distance τ=(1/2)∫|g|>0, m0=|G|. Each sine factor has Fourier coefficient absolute sum1, so the degree-J polynomial has coefficient ℓ1≤1. Remove distance-η neighborhoods of 2J boundaries: their total length≤4Jη and |g|≤1/m0. Choose η=τ m0/(4J); ≥τ of absolute mass remains, and every factor has modulus≥2η. Hence
 max_{1≤k≤J}|μ̂_G(k)−μ̂_H(k)| ≥ τ (τ m0/(2J))^(2J).
This is deliberately conservative but explicit, and shows why a numerical near-collision of low moments is not a genuine exact-information obstruction.

## Exact proxy twin test
For U0={1,2,3,5,7,8,9,10,11,12}, S=2U0∪{13,9} and T=2U0∪{17,13}, threshold1/14, integer breakpoint sweep gives:
- E: 20 arcs, mass949/21560, min gap1/168.
- F: 16 arcs, mass1653/43120, min gap9/440.
Thus F is smaller and at most16 complex moments are guaranteed sufficient by theorem. **In fact the first moment already separates exactly:** α0(E)∈(2795,2845)/10^6, α0(F)∈(6846,6896)/10^6. This is a rigorous difference>0.004, not a float tolerance inference. Both sets reflection-symmetric, so first Fourier moment real. Source's numerical HUG/ALT summaries remain useful but are not exact identities.

Certificate: common rational denominators D=14·lcm(speeds) are 10090080 and171531360. Enumerate endpoints (14k+1)D/(14w), (14k+13)D/(14w), sort; check strict interval midpoint residues and merge consecutive good cells for integration. For normalized mean cos(2πt), midpoint quadrature error ≤(π²/6) max arc length² <(5/3) max length². Evaluate cos at each midpoint by rational Taylor polynomial degree20, range-reducing angle to [0,π] by reflection. Use π≈3141592654/10^9, error<10^−9 (certifiable by Machin's arctangent alternating series); combined angle+Taylor error <10^−7 since π^22/22!<10^−9. Sum exact rational weighted midpoint cosine and enclose by these uniform errors. Both rows' total error bound <.000024504. Exact BigInt arithmetic follows.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const G=(a,b)=>b?G(b,a%b):a<0n?-a:a,f=(n,d=1n)=>{let g=G(n,d),a=n/g,b=d/g;return b<0n?[-a,-b]:[a,b]};
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),neg=a=>[-a[0],a[1]],pi=f(3141592654n,1000000000n);
for(let pair of [[13,9],[17,13]]){
 let S=[1,2,3,5,7,8,9,10,11,12].map(x=>2*x).concat(pair),D=14*S.reduce(lcm,1),B=new Set([0,D]);for(let w of S)for(let k=0;k<w;k++)for(let r of [1,13])B.add((14*k+r)*(D/(14*w)));
 let ev=[...B].sort((a,b)=>a-b),ar=[],curr=null;
 for(let i=1;i<ev.length;i++){let x=ev[i-1]+ev[i],Q=2*D,good=S.every(w=>{let r=w*x%Q;return 14*Math.min(r,Q-r)>=Q});if(good){if(curr&&curr[1]===ev[i-1])curr[1]=ev[i];else{curr=[ev[i-1],ev[i]];ar.push(curr)}}else curr=null}
 D=BigInt(D);let m=0n,max=0n,sum=f(0n);
 for(let [aa,bb] of ar){let a=BigInt(aa),b=BigInt(bb),len=b-a,x=a+b;if(x>D)x=2n*D-x;let angle=mul(pi,f(x,D)),z=mul(angle,angle),t=f(1n),v=t;
 for(let k=1n;k<=10n;k++){t=div(neg(mul(t,z)),f((2n*k-1n)*2n*k));v=add(v,t)}
 sum=add(sum,mul(f(len),v));m+=len;if(len>max)max=len}
 let mid=div(sum,f(m)),err=add(f(1n,10000000n),mul(f(5n,3n),f(max*max,D*D))),lo=add(mid,neg(err)),hi=add(mid,err);
 console.log(pair,ar.length,f(m,D).map(String),String(lo[0]*1000000n/lo[1]),String(hi[0]*1000000n/hi[1]+1n))
}
```

## What the return sidecar can and cannot do
Thickening an arc union by symmetric radius r first merges components when 2r reaches their gap. For these proxy sets r=1/858 does not merge either, by the exact gap numbers above (consistent with S324). Thus any genuine folded return mark must contain information not simply Minkowski expansion of this raw proxy. The finite separator theorem shows *raw sets* are recoverable with suitable exact observations; it cannot recover owner labels, erased phase incidences, or a structural continuation state that was never encoded in the measure. Distinguish exact observable recovery from mathematical sufficiency for a proof of LRC14.
