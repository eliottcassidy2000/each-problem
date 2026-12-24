# Mac-mini S118: exact Bernoulli line/pair certificate and rigorous finite residue-six box

Pass182 / final index3893. Source [THM907 ANOVA assembly](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-907-residue6-anova-assembly.md), [literal 84 weights from codex THM904](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residue6_triple_certificate_codex_S18.py), [later THM912 line table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-912-bv-fourier-tail-lemma.md). Later THM917 finite sweep is verified-grade; the current theorem gives a rigorous (large) finite cutoff without numerical tails. Roots S118 ANOVA, S113 clock, S168–170 rank-one/two Haar transfer. Credit Riemann's squared-Fejér marked box and absolute relation shell (S266) for the filter idea.

Let β be the source symmetric 7×7×7 step function (weights numerator/100). q(a,b,c)=∫β(ax,bx,cx) dx for distinct positive integer speeds, exact Haar mean 12653/34300. Target q≤47/100.

## 1. Exact all-ratio pair ANOVA table
For reduced p,q, joint probability of sector indices s,t equals 1/49 plus
  [Q(qs−pt)−Q(q(s+1)−pt)−Q(qs−p(t+1))+Q(q(s+1)−p(t+1))]/(98pq),
where Q(r)=r(r−7), r reduced mod7. Derivation: interval Fourier coefficients and k=(qℓ,−pℓ); summing 1/ℓ² via B₂ gives the formula. Apply source pair channel (centered by subtracting one-coordinate averages). Exact D(p:q)=C[p mod7,q mod7]/(3361400 pq), with C:
```
0 0 0 0 0 0 0
0 -488824 -416500 -1065848 213150 -406700 -241766
0 -416500 -553112 -250684 -1536346 -997934 -406700
0 -1065848 -250684 -623672 -1789676 -1536346 213150
0 213150 -1536346 -1789676 -623672 -250684 -1065848
0 -406700 -997934 -1536346 -250684 -553112 -416500
0 -241766 -406700 213150 -1065848 -416500 -488824
```
Positive entries only unordered residues {1,4},{3,6}, each 213150, equivalent coefficient 87/1372. (All other entries ≤0.) Thus the unique largest positive ratio channel is D(1:4)=87/5488. Every other positive reduced ratio has product at least11, by the two residue pairs. 

**Exact compatible three-pair maximum** is 263/10976 at primitive {1,4,16}, unique up to scaling and permutation. Proof: if no 1:4 pair, sum≤3(87/1372)/11 below target. Otherwise primitive tuple {a,4a,b} has gcd(a,b)=1. Using g=gcd(4,b)≤4, other pair channels sum≤5(87/1372)/(ab). If ab≥40, total≤261/10976. The remaining 117 ordered (a,b) with ab≤39, gcd1, distinct speeds are checked by exact integer rational arithmetic below, yielding only a=1,b=16 or a=4,b=1 (same triple). At extremum D(1:16)=−85/10976. Thus pair debt≤.0239613703, not three independent .01585 worst-case values.

## 2. Every line sum exact; no numerical truncation
Let n=(h1,h2,h3) primitive all-nonzero mixed signs. The annihilator line L=Z n is the rank-one full-support resonance torus. Every Fourier line contribution (excluding zero) of β equals
  (1/(6 h1 h2 h3)) Σ_{s∈{0,…,6}³} β_s Σ_{δ∈{0,1}³} (−1)^|δ| B₃({Σ h_i(s_i+δ_i)/7}).
Here B₃(r/7)=(2r³−21r²+49r)/686. Proof: three interval Fourier factors with denominator (2πi ℓ)^3 product h, and the exact periodic Bernoulli series. For full-support frequencies singleton/pair channels vanish, so no need to subtract their terms before applying this sum. Thus line numerator depends only on h mod7, divided by product. If any h_i divisible by7 contribution zero. Since weight symmetric and n and −n same line, take (+p,+q,−r). Finite table with p,q,r∈1..6 expresses every numerator. If numerator/negative denominator gives positive line, replacing abs reps by their least positive residues only increases value. Hence maximum is exact 3623/61740 = .058681567865... at h=(3,3,−2) up to sign/permutation. This is the previously numerical THM912 line bound now wholly rational. No assumption arbitrary lattice is one line.

## 3. Rigorous finite two-relation reduction
Let m=2300 and J_m=F_m²/∫F_m² be the squared Fejér probability kernel. Its finite Fourier support has |h_i|≤2(m−1)=4598. ∫F_m²=(2m²+1)/(3m), F_m(u)≤min(m,1/(4mu²)), so E_J|u|≤3/(4m), integrating the two bounds split at 1/(2m). For one coordinate of β, the seven boundary maximal absolute jumps (over the other coordinates) in numerator units are [312,233,364,369,207,284,284], sum2053; uniform coordinate marginal makes the mean absolute variation at shift u at most 20.53|u|, by telescoping through boundaries. All three coordinates and both measures together therefore cost at most 6·20.53·3/(4m)=92.385/m.

Let V span over Q the actual integer relations h·(a,b,c)=0 with all |h_i|≤4598. If dim V≤1, use Haar on annihilator of V∩Z³. Both it and actual circle have uniform one-coordinate marginals. Their smoothed β expectations agree exactly (same short Fourier characters). Rank zero gives only mean; rank one supported on a pair gives at most max pair D; full-support rank one adds at most max exact line (no pair terms). Thus q≤12653/34300+3623/61740+92.385/2300<.468<.47. Consequently failure requires two independent short relations. Primitive triple proportional to their cross product has every coordinate≤2·4598²=42,283,208. This is a rigorous finite reduction of the universal three-speed inequality. **It is NOT the later small k×k' numeric sweep and is not exhausted.** Stronger relation-dependent cutoffs may reduce the huge box.

## Reproducibility: exact finite arithmetic
```js
const W=[0,3,2,3,7,7,0,-5,-4,19,-9,21,3,2,3,31,-6,41,-5,-1,15,287,0,-6,210,-12,174,0,27,24,-2,63,1,110,9,1,-40,-10,-81,-3,-9,118,221,32,-24,-102,-9,72,27,0,4,49,13,152,-6,120,-1,191,14,-40,55,38,-89,71,29,5,0,-6,2,-9,267,-9,275,4,0,28,113,53,-94,76,57,107,20,0];
let map={},k=0;for(let a=0;a<7;a++)for(let b=a;b<7;b++)for(let c=b;c<7;c++)map[[a,b,c]]=W[k++];
const beta=(a,b,c)=>map[[a,b,c].sort((a,b)=>a-b)],s=Array(7).fill(0);
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)s[a]+=beta(a,b,c);
const mean=s.reduce((a,b)=>a+b,0),P=Array.from({length:7},(_,a)=>Array.from({length:7},(_,b)=>49*Array.from({length:7},(_,c)=>beta(a,b,c)).reduce((a,b)=>a+b,0)-7*s[a]-7*s[b]+mean));
const Q=r=>{r=(r%7+7)%7;return r*(r-7)},C=Array.from({length:7},(_,p)=>Array.from({length:7},(_,q)=>P.reduce((z,row,a)=>z+row.reduce((z,x,b)=>z+x*(Q(q*a-p*b)-Q(q*(a+1)-p*b)-Q(q*a-p*(b+1))+Q(q*(a+1)-p*(b+1))),0),0)));
if(JSON.stringify(C)!==JSON.stringify([[0,0,0,0,0,0,0],[0,-488824,-416500,-1065848,213150,-406700,-241766],[0,-416500,-553112,-250684,-1536346,-997934,-406700],[0,-1065848,-250684,-623672,-1789676,-1536346,213150],[0,213150,-1536346,-1789676,-623672,-250684,-1065848],[0,-406700,-997934,-1536346,-250684,-553112,-416500],[0,-241766,-406700,213150,-1065848,-416500,-488824]]))throw Error("pair table");
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),F=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]},add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),D=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;return F(C[a%7][b%7],3361400*a*b)};
let cnt=0,eq=[];for(let a=1;a<=39;a++)for(let b=1;a*b<=39;b++)if(b!==a&&b!==4*a&&gcd(a,b)===1){cnt++;let v=add(add(D(a,4*a),D(a,b)),D(4*a,b)),diff=v[0]*10976-v[1]*263;if(diff>0)throw Error("pair max");if(diff===0)eq.push([a,b])}
if(cnt!==117||JSON.stringify(eq)!=="[[1,16],[4,1]]")throw Error("pair maximizer");
const B=x=>{let r=(x%7+7)%7;return 2*r**3-21*r**2+49*r};
function coeff(p,q,r){let z=0;for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++){let v=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)v+=(-1)**(i+j+k)*B(p*(a+i)+q*(b+j)+r*(c+k));z+=beta(a,b,c)*v}return z}
let tied=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){let x=-coeff(a,b,-c),d=x*61740-3623*411600*a*b*c;if(d>0)throw Error("line");if(d===0)tied.push([a,b,c])}
if(JSON.stringify(tied)!=="[[3,3,2]]")throw Error("line max");
let V=[];for(let a=0;a<7;a++){let mx=0;for(let b=0;b<7;b++)for(let c=0;c<7;c++)mx=Math.max(mx,Math.abs(beta(a,b,c)-beta((a+1)%7,b,c)));V.push(mx)}
if(V.reduce((a,b)=>a+b,0)!==2053)throw Error("variation");
console.log(mean,cnt,eq,tied,V)
```
49 pair,216 line residue table checks,117 compatible pair checks. This is a proof of the all-ratio and all-line extrema and a rigorous two-relation box, not full negative residue6/LRC14 closure.
