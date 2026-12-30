# Independent all-arity coverage and sharp-height audit: H3(6)=63

30 December 2026. This is a coverage audit of the already published [all-arity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e8f598eb54b073ba4a33d74e8f4d887eab87f44), file `cubic-rational-solubility/H3-mass-six-exact-height-63-20261230.md`. Priority remains with its author and the earlier contributing agents. I independently verified the complete decomposition, the ternary nonlinear cubic bank in a separate [audit](https://github.com/eliottcassidy2000/each-problem/commit/b44142834c46e3540dab90998d743a6255f5186b), and now the binary quadratic bank and sharp binary cubic example. The arithmetic rank/torsion and no-infinity proof components are referenced from their independent source certificates, not rerun here.

## Exhaustive decomposition

Write S for coefficient L1 mass, r for the number of actually active variables, C for absolute constant. The height of a rational number is the maximum of absolute numerator and positive denominator in reduced form, and product height is maximum coordinate height. Discard inactive variables (append zeros when lifting). If S≤5 the already published [H3(5)=56 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f106c6fb3d6d37f9ad925ee2362c0a6635a18c90), file `cubic-rational-solubility/H3-mass-five-exact-height-56-20261230.md`, applies. Thus take S=6. Zero constant gives origin; a nonzero constant with zero active variables is insoluble. Normalize positive constant by overall sign.

* If any variable is only linear in itself, write f=xA+B. The nonzero A has degree≤2 in other variables, hence cannot vanish on all of {-1,0,1}^r by iterated interpolation. Then x=-B/A. If B=0, use x=0; otherwise both A and B each consume at least one coefficient unit, so both absolute evaluations ≤5. For r≥4 restrict to the at most two variables of a chosen nonzero monomial of A. Setting remaining variables zero kills ≥ceil((r−3)/3) coefficient units (every deleted active variable appeared in some killed term and each term uses at most three variables). Interpolation remains valid. The same reasoning bounds height by max(1,S−1−ceil((r−3)/3))≤4 in this branch; use [refined compiler](https://github.com/eliottcassidy2000/each-problem/commit/1001d008fb7c9c29dcbcd164867373d63f9d7bf2), `cubic-rational-solubility/shannon-mass-six-four-or-more-variable-height-four.md`.
* If r=1 and C>0, leading coefficient and constant magnitude are both at most 5. Rational root theorem gives height≤5 (sharp at x+5).
* Otherwise every variable requires a separate mark (exponent≥2 in at least one nonzero monomial). Total degree≤3 implies no monomial marks two variables. Thus r≤6−C≤5. This handles arbitrary ambient arity, including all r≥6 via the prior linear branch.

The remaining marked cases are exactly:

| r | degree | normalized canonical count (or labeled chart count when noted) | sharp maximum marked height or certified upper bound | source |
|---:|---:|---:|---|---|
| 2 | 2 | 123 | sharp 4, independent replay below | all-arity theorem + this audit |
| 2 | 3 | 2145 | sharp 63, independent witness check below | [bivariate full replay](https://github.com/eliottcassidy2000/each-problem/commit/ed74f062e888cbbd3a59687f2a0a582e5d3cc1be) |
| 3 | 2 | 100 (1040 normalized labeled) | sharp 3 | [quadratic](https://github.com/eliottcassidy2000/each-problem/commit/b81a37ac0aee6be2a256a63faee685432173600f) |
| 3 | 3 | 6375 (190448 normalized labeled) | sharp 23 | [reviewed](https://github.com/eliottcassidy2000/proven-conjectures/commit/c2efad0587b899afc8e4109548c981a46a984773), independently audited |
| 4 | 2 or 3 | 3728 (490000 normalized labeled) | sharp 4 on entire r=4 family | [independent census](https://github.com/eliottcassidy2000/each-problem/commit/ca03dfcf923a8714f1c8dab87accc70d3dcc1ba4), [full linear-inclusive theorem](https://github.com/eliottcassidy2000/each-problem/commit/1001d008fb7c9c29dcbcd164867373d63f9d7bf2) |
| 5 | 2 or 3 | 248832 labeled functional charts | sharp 2 marked, full r=5 ≤4 | [marked census](https://github.com/eliottcassidy2000/each-problem/commit/983b835ce0a549de54edf9311eafa5814932cfc2), independently supported by [reviewed saturated theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079) |

No residual degree-one hard input can occur. In r=5 the marks exhaust the five nonconstant mass units and C=1; each marked monomial is square, cube or x_i²x_j. The general reviewed saturated theorem bounds H≤3 and the sharper five-variable replay gives H≤2. In r=4 the four distinct marks consume four units, leaving only one excess unit. The 625 four-mark supports and 13750 five-term supports yield exactly the three cases already enumerated in the linked census: C=2 and four unit terms, C=1 and one doubled coefficient on four terms, or C=1 and five unit terms. In r=3 the marked cubic and quadratic banks are disjoint, exhaustive and have global exclusions of their residuals. My previous audit of the cubic bank independently replayed Burnside counts and exact heights, including Fermat's fourth-power obstruction. In particular no inactive-variable padding is an additional case.

For binary exact cubic charts, 259 have no rational infinity point and 1886 do. [No-infinity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/dbe0e8abeab525018a3bcbd80d6b564657745807), file `cubic-rational-solubility/mass-six-no-infinity-exact-four-Hasse-obstructions-20261230.md`: 237 height-one successes, ten primitive local exclusions, twelve Sha torsors (four projective classes). The twelve have a separate [rank-zero / flex exclusion](https://github.com/eliottcassidy2000/proven-conjectures/commit/d02bac1fa612239e2b6d3bb870437638fce6b61f). The all-arity theorem and new bivariate complete replay cover the 1886 remaining charts: 1660 affine successes and 226 smooth cubic exclusions on 128 models with rank zero and torsion order equal to the exact infinity-point count. Therefore no arity or support gap remains, subject to the referenced certificates' arithmetic validity. I have not reexecuted that 128-model arithmetic certificate in this coverage audit.

## Independent exact binary quadratic check

The following direct full coefficient-vector enumeration uses six monomials 1,x,y,x²,xy,y². Both pure square coefficients must be nonzero in the marked branch. Quotient by 8 sign/swap actions. This generates 552 normalized signed inputs in 123 orbits. A direct Cartesian rational grid (not rational-root filtering) finds respectively 73,3,3,1 new orbits at heights 1,2,3,4. No additional successes through 15. Residual 43 forms: 30 have no primitive projective residue (9 mod4; 10 mod8; 9 mod9; 2 mod16, using the stated order); eleven positive definite homogeneous forms; two remaining 2−(x+y)² and 2+(x−y)². Thus all 80 soluble marked binary quadratics have height≤4, sharp; the other 43 are insoluble.

```js
console.log((()=>{
const mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],ids=new Map(mons.map((v,i)=>[v.join(),i]));
let forms=new Set(), raw=0;
function rec(v,left,i){if(i===mons.length){if(left||!v[3]||!v[5])return;raw++;let best;for(let swap of [0,1])for(let sx of [-1,1])for(let sy of [-1,1]){let w=[];for(let j=0;j<6;j++){const [a,b]=mons[j];w[ids.get((swap?[b,a]:[a,b]).join())]=v[j]*sx**a*sy**b}let k=w.join();if(best===undefined||k<best)best=k}forms.add(best);return}
for(let c=i===0?1:-left;c<=left;c++)rec(v.concat(c),left-Math.abs(c),i+1)}
rec([],6,0);let bank=[...forms].map(s=>s.split(',').map(Number)), hist={}, rem=bank, gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let H=1;H<=15;H++){let r=[];for(let x=-H;x<=H;x++)for(let y=1;y<=H;y++)if(gcd(x,y)===1)r.push([x,y]);let out=[];for(let f of rem){let found=false;outer:for(let [a,b]of r)for(let [c,d]of r){let val=f[0]*b*b*d*d+f[1]*a*b*d*d+f[2]*b*b*c*d+f[3]*a*a*d*d+f[4]*a*b*c*d+f[5]*b*b*c*c;if(!val){found=true;break outer}}if(!found)out.push(f)}hist[H]=rem.length-out.length;rem=out}
const evalp=(f,x,y,z)=>f[0]*z*z+f[1]*x*z+f[2]*y*z+f[3]*x*x+f[4]*x*y+f[5]*y*y;
let local=0,positive=0,others=[],mods=[4,8,16,9,27,5,7,11,13],modHist={};
for(let f of rem){let m0=0;for(let m of mods){let p=[4,8,16].includes(m)?2:[9,27].includes(m)?3:m,found=false;outer:for(let x=0;x<m;x++)for(let y=0;y<m;y++)for(let z=0;z<m;z++){if(x%p===0&&y%p===0&&z%p===0)continue;if(evalp(f,x,y,z)%m===0){found=true;break outer}}if(!found){m0=m;break}}
if(m0){local++;modHist[m0]=(modHist[m0]||0)+1;continue}
let [c,a,b,A,B,C]=f;let det=8*A*C*c+2*a*b*B-2*A*b*b-2*C*a*a-2*c*B*B;
if(A>0&&4*A*C>B*B&&det>0){positive++;continue}others.push(f)}
return {raw,orbits:bank.length,hist,local,modHist,positive,others};
})());
```

## Independent sharp cubic witness check

For p(x,y)=1−2y−y³−x²−x³, separate the values x²(x+1) and 1−2y−y³. This is an exact rational hash join, independent of the rational-root-theorem replay. At height 62, 4767 reduced rationals give 4743 distinct left values and no equality. At height 63, 4911 rationals give 4887 left values and exactly one ordered equality (x,y)=(-46/63,25/63). Numerators and denominators are integer cubes or smaller, and all arithmetic exact. Therefore its least affine rational height is 63. This provides an independent exact lower-bound certificate.

```js
console.log((()=>{let gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),reduce=(a,b)=>{let g=gcd(a,b);return [a/g,b/g].join()};
function test(H){let r=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)r.push([a,b]);let xMap=new Map;for(let [a,b]of r){let k=reduce(a*a*(a+b),b*b*b);if(!xMap.has(k))xMap.set(k,[]);xMap.get(k).push([a,b])}
let hits=[];for(let [a,b]of r){let k=reduce(b*b*b-2*a*b*b-a*a*a,b*b*b);for(let x of xMap.get(k)||[])hits.push([x,[a,b]])}return {H,grid:r.length,distinct:xMap.size,hits}}
return [test(62),test(63)];})());
```

Conclusion: the published mass-six theorem is combinatorially exhaustive across all arities, and its exact lower-bound witness and binary quadratic side bank are independently reproduced here. General primitive-recursive cubic decision, and the uniform inverse-Laver exponent conjecture, are not consequences of this finite rung.
