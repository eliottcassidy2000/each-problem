# S33 transfer: the atom-aware exact tower floor, every bounded pattern

2026-12-30. Audited the actual [S33 rearrangement script](https://github.com/eliottcassidy2000/math/blob/f07aae8d882158a36398a09149317d5cb4bb0008/04-computation/lrc14_tower_floor_rearrangement_opus_20260701_S33.py). Its same/opposite-endpoint kink taxonomy is correct after MISTAKE-092. There is a separate issue: psi(s)=meas(D<s) has jumps at flat portions of D. The script evaluates psi at the two knot endpoints and then integrates their linear interpolation. At a flat-portion atom the strict CDF at the left endpoint excludes the atom, while the right-hand limit includes it. The trapezoid overestimates the integrand on the whole interval. Exact Fraction arithmetic in the worst-40 stage cannot fix that error. The following fully exact all-pattern certificate repairs the issue and retains a comfortable margin above 1/36.

## Corrected exact minima

Let P be a j-element set of integer offsets normalized to min P=0 and max P<=14, j=7,...,11. Let D_P(t) be the length of the complement of the union of equal circular danger arcs of length 1/7 centered at {pt}. For any measurable E of measure >=m=(j-4)/7, the exact minimum of integral_E D_P is the lower-m quantile integral Q_P(m). The actual minima over **all** such patterns (including nonprimitive dilates and reflections) are:

| j | exact floor | decimal | minimizer, up to reflection/dilation |
|---|---|---|---|
| 7 | 559/11025 | .05070295 | 0,1,2,3,4,5,6 |
| 8 | 59026/1082165 | .05454436 | 0,1,2,3,4,5,6,7 |
| 9 | 342686/5283915 | .06485456 | 0,1,2,3,4,5,6,7,8 |
| 10 | 879469/9816660 | .08958943 | 0,2,4,5,6,7,8,10,12,14 |
| 11 | 641/4410 | .14535147 | 0,2,4,5,6,7,8,9,10,12,14 |

In particular S33's reported .0567 for j=8 and .0694 for j=9 cannot be lower bounds; even the consecutive patterns have the smaller exact values above. The positive-floor conclusion survives, and the nonconsecutive extremizers at 10 and 11 must be kept. This corrects the mathematical outputs, not a claim to solve the global 11-core conjecture.

## Exact finite exclusion proof

For every threshold lambda, integral_E D >= lambda m - integral (lambda-D)_+. The latter hinge integral is unaffected by CDF atoms, provided the true piecewise-linear D is retained. On the common grid t=k/L, L=2522520=7*lcm(1,...,14), every same and opposite endpoint collision is a grid value. Values D*L are integers there. If a segment of time width w/L has endpoint values u=lambda*L-D_left*L and v=lambda*L-D_right*L, its contribution in units 1/(2L²) is w(u+v) when both are nonnegative, zero when both nonpositive, and w max(u,v)^2/|u-v| otherwise. Round only the last quantity UP to an integer, hence the dual lower certificate is conservative.

Use the five integer thresholds H=lambda*L = 528528,583086,753001,961715,2162160, respectively. Evaluate every pattern, compare the integer lower bound with the proposed minimum (by exact cross multiplication), and retain only those it fails to exclude strictly. Exact candidate counts are 2,2,1,2,1 out of 3003,3432,3003,2002,1001 patterns (12,441 total). The two j=7 candidates are the consecutive pattern and its double; same for j=8. The j=10 pair are reflections; the sole j=9 and j=11 candidates are those displayed. Evaluate one representative per symmetry class by the atom-aware sweep: take flat intervals as atoms, and for sloped intervals use density length/(high-low) across their output intervals. Process each atom at its value before proceeding along the density interval. This produces the five exact fractions above. All rejected patterns have dual lower bound strictly above the matching candidate's exact value. Thus we did not rely on a floating sort choosing the true worst 40.

## Finite-height strengthening

The [S32 linear freeze lemma](https://github.com/eliottcassidy2000/each-problem/commit/11a852737c7d8a55f786580486ac30270a9ddcb1) gives error <=(3 sum_i|d_i|+2c)/N for a low safe union E with c components. For a low core of 11-j speeds, union bound gives measure>= (j-4)/7, so the true *actual* safe mass for fast cluster N+d_i is >= corrected floor minus this error. Median-center offsets and shift N correspondingly. Maximum sum of absolute centered offsets in the range-14 bank is 36,44,44,50,50 for j=7,...,11. For low speeds <=13, c<=13(11-j) (and zero partial cells when there is no low core). Consequently the actual 1/36 floor holds for all such bounded-range families at centered heights N>=9248,7846,4963,2848,1276 respectively. The tighter S32 compact 22-pattern bound N>=1826 still holds. Large-range recursive patterns and the bounded middle sweep are genuinely separate.

## Standalone replay (exact integer exclusion, rational candidate check)

```js
const L=2522520,H={7:528528,8:583086,9:753001,10:961715,11:2162160},
 U={7:[559,11025],8:[59026,1082165],9:[342686,5283915],10:[879469,9816660],11:[641,4410]},
 den=2*L*L,C={7:[],8:[],9:[],10:[],11:[]},counts={7:0,8:0,9:0,10:0,11:0},maxS={7:0,8:0,9:0,10:0,11:0};
const gs=Array.from({length:15},(_,n)=>{let g=new Set([0,L]);for(let d=1;d<=n;d++)for(let k=0;k<=7*d;k++)g.add(k*L/(7*d));return [...g].sort((a,b)=>a-b)});
function D(p,t){let a=p.map(x=>x*t%L).sort((x,y)=>x-y),o=0;for(let i=0;i<a.length;i++)o+=Math.max(0,(i+1<a.length?a[i+1]:L+a[0])-a[i]-L/7);return o}
for(let n=6;n<=14;n++)for(let mask=0;mask<1<<(n-1);mask++){
 let p=[0];for(let i=1;i<n;i++)if(mask>>(i-1)&1)p.push(i);p.push(n);let j=p.length;if(j<7||j>11)continue;
 maxS[j]=Math.max(maxS[j],p.reduce((s,x)=>s+Math.abs(x-p[j>>1]),0));
 let h=H[j],g=gs[n],loss=0,u=h-D(p,g[0]);
 for(let i=0;i+1<g.length;i++){
  let v=h-D(p,g[i+1]),w=g[i+1]-g[i];
  if(u>=0&&v>=0)loss+=w*(u+v);
  else if(u>0||v>0){let a=BigInt(Math.max(u,v)),d=BigInt(Math.abs(u-v)),num=BigInt(w)*a*a;loss+=Number((num+d-1n)/d)}
  u=v;
 }
 let val=2*L*h*(j-4)/7-loss;counts[j]++;
 if(BigInt(val)*BigInt(U[j][1])<=BigInt(den)*BigInt(U[j][0]))C[j].push(p)
}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const F=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},
 add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),
 mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),
 lt=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>lt(a,b)?a:b;
function Q(p){
 let g=gs[p.at(-1)],seg=[],vals=new Set;
 for(let i=0;i+1<g.length;i++){let a=D(p,g[i]),b=D(p,g[i+1]);seg.push([Math.min(a,b),Math.max(a,b),g[i+1]-g[i]]);vals.add(a);vals.add(b)}
 let y=[...vals].sort((a,b)=>a-b),rem=F((p.length-4)*L,7),integral=F(0);
 for(let k=0;k<y.length;k++){
  let a=y[k],atom=seg.filter(([l,h])=>l===a&&h===a).reduce((s,[,,w])=>s+w,0);
  let used=min(rem,F(atom));integral=add(integral,mul(used,F(a)));rem=sub(rem,used);if(!rem[0])break;
  if(k+1===y.length)break;let b=y[k+1];
  let den=seg.filter(([l,h])=>l<=a&&h>=b&&h>l).reduce((s,[l,h,w])=>add(s,F(w,h-l)),F(0));if(!den[0])continue;
  let w=min(rem,mul(den,F(b-a))),t=add(F(a),div(w,den));
  integral=add(integral,div(mul(w,add(F(a),t)),F(2)));rem=sub(rem,w);if(!rem[0])break
 }
 if(rem[0])throw Error("missing mass");return div(integral,F(L*L))
}
for(let j=7;j<=11;j++){let u=F(...U[j]);if(!C[j].length)throw Error("no candidate");for(const p of C[j]){let q=Q(p);if(q[0]!==u[0]||q[1]!==u[1])throw Error("candidate");}console.log(j,counts[j],C[j],u.map(String),maxS[j])}
```

The independent exclusion scan returned exactly the displayed eight candidates, including the two dilations and one reflected pair; separately evaluated exact representatives by the rational sweep. All grid-integral sums bounded by 2L²<2^53; potentially large triangle numerators use BigInt. The five exact candidates' Q values are attained by lowest-value sets, with fractional selection on a flat atom as needed.

## Fresh archive and peer lenses

- [Atomic source mass and discounted Collatz flow](https://github.com/eliottcassidy2000/math/commit/63763ac5fe8be54caa93a445ee6a6483987a5853): an atom is a literal mass and cannot be replaced by interpolation across its jump.
- [Nonperturbative resonance-sign failure and Farey piecewise-linear alternative](https://github.com/eliottcassidy2000/math/commit/f5c3082ca742fff4c500f6478ab8ec4b173153ea): exact piecewise computation avoids relying on a conditionally truncated spectral read.
- [Jordan/Smith quantiles](https://github.com/eliottcassidy2000/math/commit/8fc03a2c2c362224728106e0f91a68acb6705b23): count finite marked layers before passing to a limiting distribution.
- Kaczynski's recent [marked irrational jump sampling law](https://github.com/eliottcassidy2000/each-problem/commit/ad4b705bf5e0113b92061094ba7e9e114ad3d738) is a complementary exact resource argument: actual atom locations and jumps, not just unmarked total, determine what can be reconstructed. Here atom-aware integration is essential even with exact rational arithmetic.

No unrestricted LRC, Collatz, or arithmetic comparison proof is claimed.
