# Uncapped inverse multipliers: uniform exponent 167/200 for real odd ancestors

The [two-state potential and off-cycle injection](https://github.com/eliottcassidy2000/each-problem/commit/095b56af1eefdcab10a44ff1fd34d7bdc15065f0) and the independent finite worst-lift banks of [Euler/Ramanujan](https://github.com/eliottcassidy2000/each-problem/commit/51e4c45cbb851e445fa35ea590048fb37125cce2) and [Shannon](https://github.com/eliottcassidy2000/each-problem/commit/fc4bb52dcd8f3209c976bae93854f6e92144eddc) admit a crucial change: **do not cap the a=1 multiplier**. We certify exponent s=167/200=0.835, rather than 0.67, for the uniform physical counting statement. This version does not claim a uniform O(log R) depth independent of the root; it proves O(log(Ru)) and retains exactly the same physical population of novel roots from the marked gain theorem.

## 1. The physical integer itself supplies the stopping boundary

For an odd unit v, the legal unit inverse edges v→w=(2^a v−1)/3 have w<g_a v with actual multiplier g_a=2^a/3. In particular g_1=2/3<1. Let the available alphabet be finite with a≤40. Suppose a positive bounded potential h on unit classes mod m satisfies, for every physical lift mod3m,

    sum_{legal unit a} g_a^(-s) h(w) ≥ λ h(v), λ>1.

Normalize these summands to probabilities. The probability of any path of L odd steps with nominal product M=prod g_a is at most

    (max h/min h) λ^(-L) M^(-s).

This bound uses both the exact affine inequality and the actual state at every step. If the start v is nonperiodic, no two inverse paths reach the same integer even at different depths. Indeed its forward accelerated orbit from a common source cannot hit v at two distinct times without making v periodic, and at fixed depth the path is deterministic.

Stop at the first M≥H, with H>1. The stop does not need a positive lower increment. An infinite unfinished path would stay at distinct positive integers <Hv, impossible. For a fully quantitative proof let L be a fixed integer. Every unfinished endpoint w satisfies w<Mv<Hv, and is distinct from all other endpoints at that depth. Consequently the total unfinished mass at depth L is at most

    (max h/min h) λ^(-L) v^s sum_{1≤w<Hv} w^(-s)
       ≤ C λ^(-L) v H^(1−s),

using 0<s<1. Thus at least half the mass stops by L=O(log(vH)). Every stopping leaf has H≤M≤(2^40/3)H and mass ≤C H^(-s), so at least c H^s distinct odd unit sources lie below (2^40/3)Hv. This reasoning is why negative increments can be kept, not a renewal approximation or a global termination claim.

If the original u might be periodic, choose any nonperiodic unit predecessor v<(64/3)u of exponent ≤6. Such a choice exists because two unit predecessors are available and at most one can be periodic. Take H=3R/(64·(2^40/3)). For sufficiently large R this gives ≳ R^s distinct odd unit ancestors <Ru, all within O(log(Ru)) odd steps. The constants (possibly very small) are absolute. No assertion about an optimal exponent, the known literature's bounds for one fixed root, or a full Collatz proof.

## 2. Exact ten-digit worst-lift certificate

Set m=59049=3^10, D=10^9, L0=10^6, s=167/200, gaps 1…40. The weight W_a is a lower integer bound for D(3/2^a)^s, checked by

    W_a^200·2^(167a) ≤ D^200·3^167.

Start h≡L0. For each residue r mod m take the minimum of the weighted integer sums over the three actual lifts r+jm; set h_r=floor(L0 U_r/max U). After exactly 23 updates, all 118098 unit lifts satisfy

    sum W_a h_child − D h_r ≥ 5,686,857,638.

The potential lies in [8551,1000000]. Hence λ≥1+1/200000 is valid. All row sums are exact safe integers (the universal absolute bound is 3,192,709,338,000,000<2^53); normalization uses exact BigInt division. No floating-point fitting is relied upon.

```js
const m=59049,n=2*m/3,D=1000000000,L0=1000000,A=40,
 W=[0,1402930643,786459123,440875645,247147409,138546645,77666899,43538746,24407082,13682196,7670007,4299676,2410325,1351187,757452,424615,238032,133436,74802,41932,23506,13177,7387,4141,2321,1301,729,408,229,128,72,40,22,12,7,3,2,1,0,0,0];
const rhs=BigInt(D)**200n*3n**167n;
for(let a=1;a<=A;a++)
 if(BigInt(W[a])**200n*2n**BigInt(167*a)>rhs)throw Error("weight");
if(W.reduce((a,b)=>a+b,0)*L0>=2**53)throw Error("unsafe");
const idx=x=>Math.floor(2*x/3);
const rows=Array.from({length:3*n},()=>[]);
for(let u=1;u<3*m;u++)if(u%3){
 let id=3*idx(u%m)+Math.floor(u/m),v=u;
 for(let a=1;a<=A;a++){
  v=2*v%(3*m);
  if(v%3===1){let w=(v-1)/3;
   if(w%3&&W[a])rows[id].push(idx(w),W[a]);
  }
 }
}
let h=new Float64Array(n).fill(L0),nh=new Float64Array(n);
function sweep(){
 let min=Infinity,max=0;
 for(let i=0;i<n;i++){
  let best=Infinity;
  for(let l=0;l<3;l++){
   let row=rows[3*i+l],sum=0;
   for(let j=0;j<row.length;j+=2)sum+=row[j+1]*h[row[j]];
   best=Math.min(best,sum);
  }
  nh[i]=best;
  min=Math.min(min,best-D*h[i]);max=Math.max(max,best);
 }
 return {min,max};
}
for(let j=0;j<23;j++){
 const {max}=sweep(),M=BigInt(max);
 for(let i=0;i<n;i++)nh[i]=Number(BigInt(nh[i])*BigInt(L0)/M);
 [h,nh]=[nh,h];
}
const {min}=sweep();
if(min!==5686857638||h.reduce((a,b)=>Math.min(a,b),L0)!==8551||
 h.reduce((a,b)=>Math.max(a,b),0)!==L0)throw Error("certificate");
console.log({rows:rows.length,min,lambda:"1+1/200000"});
```

## 3. Marked fresh visitors

Apply the theorem to the unit endpoint u<x/t in the [sharp terminal-mark first-merger bank](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4), with R=t. At least c X/t² novel x=6m+3 in [X,2X] have at least c' t^0.835 distinct odd unit visitors below x to y=T(x), for t≤X^(γ0−η), γ0=1−(4/3)log_3 2. None visits x, because x is novel. All named paths have O(log X) odd depth, not the stronger uniform O(log t) bound of the monotone virtual multiplier proof.

Connections to the archive: [unit-contact realization versus crowding](https://github.com/eliottcassidy2000/math/commit/376547e5d53499f67806cab195ed83bc63da484c) makes the off-cycle integer distinction essential; [D/E type automaton](https://github.com/eliottcassidy2000/math/commit/800aff7c1ba909687fb7e56230d2d97531b7ca78) retains named sibling ladders S(w)=4w+1; [Moran function and stopped inverse registers](https://github.com/eliottcassidy2000/math/commit/806f0d3b321807422205a9ec042ac6d616a098a1) distinguishes averaged model from physically realized growth. Here negative increments are admissible precisely because the actual finite-height set and off-cycle injection imply stopping. This does not require every integer to descend.
