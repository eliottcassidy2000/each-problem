# Independent mass-seven ternary audit and binary sharp-height checks

30 December 2026. Independently audited the [three-nonlinear-variable theorem](https://github.com/eliottcassidy2000/each-problem/commit/f4b84fb3cac709d48c6594f1764d04b8fb221ad5) with its [complete pinned replay](https://github.com/eliottcassidy2000/each-problem/commit/3c529be2bdf3c7336a373061686b82b2e85e21bc). **Ternary shell passes.** Also independently checked the combinatorial binary exact-cubic bank and sharp lower-bound witness pair in the [mass-seven binary H3289 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a696a07fbcc5fa6add460c0cd7b7cca1e354a045). The independent 516-model Tate/rank/torsion and separate no-infinity arithmetic certificates are assigned to other reviewers, so this note does not itself assert their complete independent execution. Priority remains with the respective original authors.

## 1. Independent Burnside counts in both arities

One exponent≥2 marks at most one variable in degree≤3. Normalize positive constant and require every active variable marked. For each signed coordinate permutation, track its action on nonconstant monomial cycles. A nonzero coefficient on a cycle of length ℓ is possible iff the product of its signs is positive. Its magnitude a consumes ℓa mass; there are two choices for the initial sign. A DP keeps the union of marked variables and whether a cubic occurs. Sum counts over the signed permutation group and divide by its order. For unsigned weighted support orbits, omit sign choice and use plain permutations. This computation is separate from the source support-stabilizer enumeration.

```js
console.log((()=>{function run(n){let mons=[];function rec(a,b){if(a.length===n){if(a.some(Boolean))mons.push(a);return}for(let i=0;i<=b;i++)rec([...a,i],b-i)}rec([],3);let idx=new Map(mons.map((m,i)=>[m.join(),i])),perm=[];function P(a,b){if(!b.length)perm.push(a);else for(let x of b)P([...a,x],b.filter(y=>y!==x))}P([],Array.from({length:n},(_,i)=>i));let M=(1<<n)-1;
function fixed(p,s,sgn){let used=new Set(),dp=Array.from({length:7},()=>Array(1<<(n+1)).fill(0));dp[0][0]=1;
for(let j=0;j<mons.length;j++){if(used.has(j))continue;let k=j,len=0,mark=0,parity=0,deg=0;do{used.add(k);len++;let m=mons[k];for(let i=0;i<n;i++){if(m[i]>=2)mark|=1<<i;if((s>>i&1)&&(m[i]%2))parity^=1}if(m.reduce((a,b)=>a+b,0)===3)deg=1<<n;k=idx.get(p.map(i=>m[i]).join())}while(k!==j);
if(sgn&&parity)continue;const next=dp.map(r=>r.slice());for(let mass=0;mass<=6;mass++)for(let a=0;a<dp[0].length;a++)if(dp[mass][a])for(let v=1;mass+len*v<=6;v++)next[mass+len*v][a|mark|deg]+=dp[mass][a]*(sgn?2:1);dp=next}
return Array.from({length:7-n},(_,i)=>6-i).map(m=>[dp[m][M],dp[m][M|(1<<n)]])}
let raw=fixed(Array.from({length:n},(_,i)=>i),0,true),sums=raw.map(()=>[0,0]),unsigned=raw.map(()=>[0,0]);
for(let p of perm){let u=fixed(p,0,false);u.forEach((r,i)=>r.forEach((v,j)=>unsigned[i][j]+=v));for(let s=0;s<1<<n;s++){let c=fixed(p,s,true);c.forEach((r,i)=>r.forEach((v,j)=>sums[i][j]+=v))}}
return {n,raw,rawTotal:raw.flat().reduce((a,b)=>a+b),signed:sums.map(r=>r.map(x=>x/(perm.length*(1<<n)))),signedTotal:sums.flat().reduce((a,b)=>a+b)/(perm.length*(1<<n)),unsignedTotal:unsigned.flat().reduce((a,b)=>a+b)/perm.length};}
return [run(2),run(3)];})());
```

Ternary results:

| Constant C | label degree 2 | label degree 3 | orbit degree 2 | orbit degree 3 |
|---:|---:|---:|---:|---:|
|1|4720|1619344|270|44604|
|2|912|176752|78|5773|
|3|120|13192|18|567|
|4|8|504|4|35|

Totals: 1,815,552 normalized signed forms; 51,349 orbits, including 5,760 quadratic forms in 370 orbits. Unsigned support-orbit count 8,632. All agree with the source. Four marked choices per variable and seven unmarked monomials give support generating function `((1+t)^4−1)^3(1+t)^7`; coefficients at t powers 3–6 exactly 64,736,3984,13496. Weight compositions binom(6,t) and 2^t signs reproduce the whole labeled bank.

Binary results:

| C | label degree 2 | label degree 3 | orbit degree 2 | orbit degree 3 |
|---:|---:|---:|---:|---:|
|1|900|41728|157|5644|
|2|384|11712|76|1662|
|3|132|2592|33|403|
|4|32|400|11|72|
|5|4|32|3|8|

Thus exact mass-seven marked binary cubics have 7,789 orbits, agreeing independently with the peer's 6,533 rational-infinity plus 1,256 no-infinity partition. The binary quadratic bank contains 280 separate orbits and is not a consequence of the cubic-only theorem.

## 2. Ternary full replay and negative reductions

The pinned full source replay executed unchanged, returning
```
orbits=51349,named=1815552,soluble=1814792,insoluble=760,sharpTests=1164241
```
It checks the exact grid through height5, all 201 explicit late witnesses by BigInt, exact identities for all 61 residual orbits, 47 rational Schur-completion certificates with positive final minima, two primitive mod-four homogeneous obstructions, and twelve cubic residuals. Grid arithmetic is exact because at height≤5 coefficient mass seven bounds the cleared integer sum by 7·5^9<2^53. Late witnesses are literal rational zeros with height≤30; no hypothesis about the exploratory quadratic or cubic search is needed. The 49 quadratic residuals match the exact certificate list, including two nonpositive obstruction forms; the others are strictly positive by completion of squares. The source Schur complement removes a positive pivot with the exact rank-one subtraction, checks all remaining diagonals nonnegative, and if no positive pivots remain requires zero linear and cross entries. A positive scalar remainder therefore proves strict positivity everywhere.

I checked every cubic residual in the source's canonical monomial order (1 omitted, then z,z²,z³,y,yz,yz²,y²,y²z,y³,x,xz,xz²,xy,xyz,xy²,x²,x²z,x²y,x³). Its twelve exact residual vectors expand to the twelve displayed formulas. Nine reduce by x±y or y+z to literal residual forms of the reviewed [mass-four proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557), rows 9,10,11,5,3,1,2,7,4 respectively. The substitutions have no division, so a hypothetical ternary affine zero would give a prohibited binary affine zero. In particular row 3 uses v=−x,u=y+z and yields 2−v³+u²v literally. The other three residuals use [FLT4/FLT3 previously reviewed](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079): 1+(y−z)²+x²(y−z), and 1−x(y+z)²−x²(y+z), plus the final factorization
```
1+(y+z)(x−z)(x+y)
 =1+AB(A+B), A=y+z, B=x−z.
```
All denominators/zero guards belong to the earlier binary proof, and the FLT substitutions are linear exact maps with no new guard. Hence all 760 excluded named inputs have actual global exclusions rather than finite-search failure. This establishes the complete marked ternary shell at mass seven, with sharp quadratic subbank height4 and cubic height30.

## 3. Independent sharpness checks in both arities

For the ternary sharp form 1−2(x³+y³+z³)=0, instead of hashing third-coordinate cube values, use every pair of reduced rationals a/b,c/d to derive the reduced rational third cube. Its reduced numerator and denominator must each separately be integer cubes (unique factorization). Test both by integer equality after rounding the candidate cube roots, which is exact in the enumerated range. This independently excludes height≤29 and at H30 gives exactly six ordered points, the permutations of (2/5,17/30,19/30).

For the binary pair, write x=a/b, b>0, gcd(a,b)=1. For c=2 or 3, the respective equation is c+(1−x)y²−(5−c)x³=0. x=1 is impossible; x≤0 gives negative y². In c=2, any solution therefore has 0<a<b and 3a³−2b³≥0. The reciprocal x→1/x exchanges the admissible c=2 and c=3 ranges; the square condition is shared:
```
D=(3a³−2b³)(b−a)
 = (2b³−3a³)(a−b).
```
For c=2 a rational y exists iff D is an integer square, and y=±sqrt(D)/(b(b−a)); for c=3 with reciprocal x, y=±sqrt(D)/(a(b−a)) up to sign. This follows from multiplying the positive rational y² by its denominator squared, or unique prime factorization; if an integer is a rational square then it is an integer square. Reducing the resulting y coordinate is essential to the specified coordinate height.

The replay below uses this reciprocal pairing and an exact square test on all admissible positive reduced pairs, rather than the peer's separate signed search. All integer products lie below 2^53 (a,b≤3289, D≤5·3289^4), the square root seed is corrected and compared by exact integers, and the coordinate fractions are reduced. At H3288 no affine witness meets the height restriction. At H3289 exactly one common square D occurs among all 415,845 admissible reduced pairs. It yields precisely the two signs of y on each form: (291/316,±3289/1580) and (316/291,±3289/1455). The unique square already appears at H3288 in x but its y-height exceeds that cutoff, confirming the need for the reduced coordinatewise height convention.

```js
console.log((()=>{function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function cubeRoot(n){let a=Math.round(Math.cbrt(n));return a*a*a===n?a:null}
function cubeTest(H){let r=[];for(let a=-H;a<=H;a++)for(let b=1;b<=H;b++)if(gcd(a,b)===1)r.push([a,b]);let hits=0,first=null,triples=[];for(let [a,b]of r)for(let [c,d]of r){let B=b**3,D=d**3,A=a**3,C=c**3, num=B*D-2*A*D-2*C*B,den=2*B*D,g=gcd(num,den);num/=g;den/=g;let x=cubeRoot(num),y=cubeRoot(den);if(x!==null&&y!==null&&Math.abs(x)<=H&&y<=H){hits++;if(!first)first=[[a,b],[c,d],[x,y]];triples.push([[a,b],[c,d],[x,y]])}}return {H,grid:r.length,tests:r.length**2,hits,first,triples}}
function sharpBinary(H){let mins=[H+1,H+1],hit=[null,null],roots=[0,0],tested=0,square=0;
for(let b=2;b<=H;b++)for(let a=1;a<b;a++){let t=3*a**3-2*b**3;if(t<0||gcd(a,b)!==1)continue;tested++;let D=t*(b-a),u=Math.floor(Math.sqrt(D));while((u+1)**2<=D)u++;while(u*u>D)u--;if(u*u!==D)continue;square++;
for(let i=0;i<2;i++){let v=(i?a:b)*(b-a),g=gcd(u,v),y=u/g,z=v/g,h=Math.max(a,b,y,z);if(h>H)continue;roots[i]+=(y===0?1:2);if(h<mins[i]){mins[i]=h;hit[i]=[i?[b,a]:[a,b],[y,z]]}}}
return {H,tested,square,mins,hit,roots}}
return {cube:[cubeTest(29),cubeTest(30)],binary:[sharpBinary(3288),sharpBinary(3289)]};})());
```

Thus both sharp lower-bound claims have independent exact checks. The binary proof's upper-bound decomposition and rational-infinity geometry are consistent with its stated counts and reduction: a rational infinity point equips a smooth cubic with an elliptic origin, and an exact torsion group equal in cardinality to the set of distinct known infinity points precludes any affine point. However, the full proof of that upper bound uses 516 elliptic model arithmetic and the separate no-infinity certificate, whose independent replay is not claimed by this note.

**Scope:** full independently audited mass-seven marked ternary height30, including quadratics; independent binary orbit count and both exact height3289 sharp lower bounds. No unrestricted rational-solubility or primitive-recursive theorem.
