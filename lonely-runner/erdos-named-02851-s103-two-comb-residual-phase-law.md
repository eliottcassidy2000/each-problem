# Transfer 569/5399 S103 — exact residual phase law for arbitrary two-comb widths

[S103](https://github.com/eliottcassidy2000/math/commit/46bbfb5341dd3f3cc9e3db7e48067e1be2ee0fbd) reports a successful formalization of the small-width pair bound. Actual [PhasedPairBound.lean](https://github.com/eliottcassidy2000/math/blob/46bbfb5341dd3f3cc9e3db7e48067e1be2ee0fbd/04-computation/lean/TournamentH7/TournamentH7/PhasedPairBound.lean) read: its meeting_unique is the integer difference argument under 2r(P+Q)≤1. It uses unwrapped finite interval lists. This transfer concerns the circle (and hence also bounds the unwrapped finite-list intersection), allows unequal widths and every phase, and explicitly describes the entire phase distribution.

## Residual two-arc law

For positive coprime P,Q use combs ||Px−φ||<w/2 and ||Qx−ψ||<v/2, 0≤w,v≤1. Put A=wQ=a+α, B=vP=b+β, where a,b are integer floors and 0≤α,β<1. Put θ=Pψ−Qφ. Let I(α,β;θ+(b−a)/2) denote two circular intervals of lengths α,β with that relative center displacement. Then the exact intersection measure is

(a b + a β + b α + I(α,β;θ+(b−a)/2))/(PQ).

Proof: Each pair of component centers has difference (kQ−lP−θ)/(PQ), with kQ−lP running exactly once modulo PQ. Scale by PQ and periodize their real interval intersection with all unit shifts. Equivalently integrate two periodized intervals of lengths A,B on one unit circle. An interval of length A centered at zero has periodized counting function a plus the indicator of a residual α-arc centered at a/2 modulo one, by cutting off a whole unit lengths. The other interval gives b plus its residual arc centered at θ+b/2. Multiplying gives the displayed formula, with no assumption of random phases. Boundaries have zero measure. The finite unwrapped lists each occupy an interval of length at most one and are contained in the periodic extension, so their overlap is bounded by the circular maximum. For general noncoprime speeds reduce P,Q by their gcd using the measure-preserving map x↦gcd(P,Q)x mod1.

Consequences:

* Maximum is [AB−αβ+min(α,β)]/(PQ), minimum [AB−αβ+max(0,α+β−1)]/(PQ). Mean is wv.
* Phase dependence vanishes iff α or β is zero. A fixed equal width 2r gives exact independence for every phase whenever 2rP or 2rQ is integral (coprime-reduced P,Q).
* When w=v=2r and 2r(P+Q)≤1, the maximum reduces to min(wQ,wP)/(PQ), proving the archived 2r/Q upper bound and its symmetric companion.

## Exact plateau law

For 0<α,β<1 set ℓ=max(0,α+β−1), u=min(α,β). Under a uniform relative phase, residual I has an atom of mass |1−α−β| at ℓ, an atom of mass |α−β| at u, and density 2 on (ℓ,u). (If ℓ=u it is a point mass.) This follows from the circular center distance d in [0,1/2], density 2: intersection is u while d≤|α−β|/2, then decreases with slope −1 to ℓ, then is constant. Thus all phase moments are elementary, e.g. E I^s=|1−α−β|ℓ^s+|α−β|u^s+2(u^(s+1)−ℓ^(s+1))/(s+1) for s>0. This also identifies which phases attain the small-width bound without merely proving its existence.

## Exact independent replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,m)=>((a%m)+m)%m;
let tests=0;
for(let P=1;P<=7;P++)for(let Q=1;Q<=7;Q++)if(gcd(P,Q)===1)
for(let w=0;w<=12;w++)for(let v=0;v<=12;v++)for(let j=0;j<7;j++){
 const T=168,D=T*P*Q,g=new Set([0,D]);
 for(let a=0;a<P;a++)for(let s of [-1,1])g.add(mod(a*D/P+s*w*D/(24*P),D));
 for(let a=0;a<Q;a++)for(let s of [-1,1])g.add(mod((a*7+j)*D/(7*Q)+s*v*D/(24*Q),D));
 let G=[...g].sort((a,b)=>a-b),actual=0;
 for(let i=0;i<G.length-1;i++){
  let z=G[i]+G[i+1],u=mod(P*z,2*D),h=mod(Q*z-j*2*D/7,2*D);
  if(Math.min(u,2*D-u)*12<w*D&&Math.min(h,2*D-h)*12<v*D)actual+=G[i+1]-G[i];
 }
 let a=Math.floor(w*Q/12),b=Math.floor(v*P/12),alpha=w*Q%12*14,beta=v*P%12*14;
 let ca=a*T/2,cb=j*P*T/7+b*T/2,z=0;
 for(let i=0;i<T;i++){
  let u=mod(2*i+1-2*ca,2*T),h=mod(2*i+1-2*cb,2*T);
  if(Math.min(u,2*T-u)<alpha&&Math.min(h,2*T-h)<beta)z++;
 }
 if(a*b*T+a*beta+b*alpha+z!==actual)throw Error("failure");tests++;
}
if(tests!==41405)throw Error("count");
```

The 41,405 cases vary widths independently in twelfths and relative phases in sevenths, all evaluated through exact integer grids. The proof gives all widths and phases, not only the replay bank.

Three archive lenses: [half-cell phase plateau](https://github.com/eliottcassidy2000/math/commit/c8e0a19148a84415d9d50ce98e638b14b9a1e108) separates a saturated phase from its varying shoulder; [unequal narrow reservoirs](https://github.com/eliottcassidy2000/math/commit/426f9978feb99681c5d7f45d3d57e8efbae0311d) keeps the two physical widths independently; [Bernoulli jump-pair assembly](https://github.com/eliottcassidy2000/math/commit/c2039ca2735f2325e8aa54ddde3d8b5ca9bad030) represents periodic overlap by exact endpoint data. Cauchy's [pair-moment collision](https://github.com/eliottcassidy2000/each-problem/commit/755ae160029f470a65e64d9041338cf53c489cb0) shows why even these exact pair phase laws do not suffice for a three-way intersection.

No new kernel replay or unrestricted Lonely Runner proof.
