# Opus S73 transfer: repair the forced signed residues and obtain a harmonic magnitude constraint

Actual archive [opus:2026-07-04:S73](https://github.com/eliottcassidy2000/math/commit/2f711fc193f96613801500444d56a62334d45535) derives every odd residue mod14 under tightness and a unit-denominator maximizing point. The displayed point tests force only a representative of each ± pair, not both signs; the desired conclusion is nevertheless true via a local slope argument. The assertion that every odd residue binds at one tight point is also too strong: only the two signed unit residues matching that particular point bind.

Let S be a nonempty finite set of positive integer speeds and M(S)=max_t min_v ||vt||, V=max S. Fix m>=4. Assume no v in S is divisible by m, e.g. guaranteed by a positive value at a unit time a/m.

**Quantitative signed rigidity.** For any unit a mod m, let B+={v: av≡1 mod m}, B-={v: av≡-1 mod m}. If neither is present, M(S)>=2/m at a/m. If precisely one is nonempty, B=min of that bank, then
```
M(S) >= 1/m + B/[m(V+B)] >= 1/m + 1/[m(V+1)].
```
Proof: shift a/m by sigma/[m(V+B)] in the direction sigma=+1 or -1 that increases the distance of every binding runner. Each such distance rises by at least B/[m(V+B)], without passing a peak because the displacement in its phase is <1/m and m>=4. Every spectator starts at distance >=2/m and moves by at most V/[m(V+B)], leaving at least (V+2B)/[m(V+B)], exactly the same lower bound. The shift direction is common precisely because only one residue side is present.

Consequently if M(S)=1/m and no residue zero, both signs of every unit inverse must occur; equivalently every unit residue mod m occurs, not just all ± classes. The same holds for near-tight M(S)<1/m+1/[m(V+1)]. For every proper divisor d<m, some speed is divisible by d, since otherwise the time 1/d has minimum distance >=1/d>1/m. Taking m=2q for odd prime q then forces all q odd residue classes (units and q). At any unit maximizer only residues ±a^-1 bind; all other residues, including the other odd classes, spectate at >=2/m. There is no need to suppose the magnitude bound.

**New harmonic coverer constraint.** Let m=2q, q>=3, no condition on residues needed for this second statement. Suppose M(S)<=1/(2q), there is at least one odd speed, and there are e<q even speeds. Put O=max odd speed and E=the even speed set. Then
```
sum_{v in E} 1/v >= (q-e)/(2O).
```
Proof: the interval from 1/2 to 1/2+L, L=(q-1)/(2qO), makes every odd speed good at h=1/(2q). For any even v, its bad fraction is f=2h=1/q with period 1/v. On any interval of length L, bad measure is at most f L+f(1-f)/v: complete periods contribute f L up to a remainder of fractional width u, whose extra mass is at most min(u,f)-fu<=f(1-f). If the displayed reciprocal sum were smaller, the sum of bad measures over the e even gates would be strictly below L, since
```
(1-e f)L/[f(1-f)]=(q-e)/(2O).
```
There would be a positive-measure set where all speeds are good. The finitely many equality phase points cannot cover positive measure, contradicting M<=h.

For tight order 14 with a unit maximizer and 13 runners, signed rigidity forces >=7 odd runners; hence e<=6 and the above constraint applies. At e=6 it gives sum of reciprocal even speeds >=1/(2O), in particular some even speed <=12O. It is a necessary harmonic magnitude control without assuming monotonicity of the gates. It does not bound all six even speeds or classify tight AP/GW families.

**Exact replay of the signed-margin witness** (34,690 eligible unit/time tests):
```js
let tests=0;function gcd(a,b){return b?gcd(b,a%b):a}let seed=359;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};for(let m=4;m<=31;m++)for(let rep=0;rep<300;rep++){let S=[...new Set(Array.from({length:1+rng()%12},()=>1+rng()%180))].filter(v=>v%m);if(!S.length)continue;let V=Math.max(...S);for(let a=1;a<m;a++)if(gcd(a,m)===1){let z=S.filter(v=>v*a%m===1),w=S.filter(v=>v*a%m===m-1);if((!z.length)===( !w.length))continue;let B=Math.min(...(z.length?z:w)),sgn=z.length?1:-1,d=m*(V+B),t=a*(V+B)+sgn;for(let v of S){let r=((v*t%d)+d)%d;if(Math.min(r,d-r)<V+2*B)throw Error([m,a,B,V,t,d,v,r]);}tests++}}console.log(tests)
```

Three archive lenses: [actual S73](https://github.com/eliottcassidy2000/math/commit/2f711fc193f96613801500444d56a62334d45535); [S4 binding slope correction](https://github.com/eliottcassidy2000/math/commit/9c53658e34393f02470030f9caf87224d6673452) emphasizes that remote binding runners can dominate worst slopes; [fixed-window harmonic extrema](https://github.com/eliottcassidy2000/math/commit/8e3f4e3196c35ef2e819f25cff2386661cf86517) separate a local window maximum from global mean. The new quantitative signed test and reciprocal coverer budget address named local slopes and physical half-turn windows rather than using an ungrounded residue symmetry.
