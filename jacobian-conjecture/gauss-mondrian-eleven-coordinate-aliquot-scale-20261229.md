# The missing 11-adic Mondrian coordinate and the aliquot blind spot

Sources: [published 24-coordinate CSV](https://github.com/FreemanSlaughter/perfect-mondrian/blob/161a2b34f710f9c2fa251b79db18a9bf9cd38052/construction/rectangular24_coordinates.csv), [earlier exact 262-wall proof](https://github.com/eliottcassidy2000/each-problem/commit/3fcbf0fec7be9e94d12b609f6297aca3687b2963), [Monster/Baby binary-clock archive](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md), [aliquot 11/41 half-clock](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/aliquot_period20_mathieu_hexads_signed_mod19_20261209.md), [torus carry six-label interpolation](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/torus-carry-realization.md).

## 1. Five literal valuation directions, not six labels

Halve all published y/heights. The primitive chart is 16128 by 6600 with tile area A=4,435,200=2^8 3^2 5^2 7·11. Every width divides A. For positive axis scales α,β write λ=α/β; all tiles retain equal area. A named pair i,j becomes congruent up to rotation precisely at λ=A/(w_iw_j); the diagonal i=j is a square tile. The 300 constraints yield 262 distinct walls.

Every wall has support in {2,3,5,7,11}. The original Monster six labels {4,2,5,3,7,13} retain only four active prime valuations in this chart: 4 repeats the 2-adic coordinate, 13 contributes zero. On projection to (v2,v3,v5,v7), 262 walls collapse to 221 distinct addresses, with 183 singleton, 35 doublet, 3 triplet fibers. The triplet centers are 5/16, 35/128, 63/256; all three values center times 11^j, j=-1,0,1, are walls. Appending signed v11 restores every named wall. Five coordinates are individually necessary for this prime-coordinate scheme: the ratio 1 aliases with 2,3,1/5,1/7,1/11 when the corresponding coordinate is dropped. A three-state auxiliary register is unavoidable when preserving the four old coordinates.

In particular widths w4=1408=2^7·11 and w14=1575=3²·5²·7 multiply to A/2, so at (2,1) the tiles 4,14 swap dimensions. At λ=2/11 the same four-prime address instead collides at (5,12); at λ=22 it is safe. The previously safe λ=1/2 has the same four-prime address as λ=1/22, which collides at (5,9). This is exact safe-versus-bad ambiguity, not merely lost tile names. The full dyadic/11 plane has nonempty wall records as follows (k=v2, j=v11):
- (-5,1): 15,16
- (-4,0): 3,22; (-4,1): 2,22
- (-3,1): 1,13 and 15,17
- (-1,-1):5,9
- (0,-1):3,18; (0,0):1,11 and 2,18
- (1,-1):5,12; (1,0):4,14
- (2,-1):6,9; (4,-1):6,12.
No other wall has v3=v5=v7=0. The extra square-canvas ratio 275/672 is not a tile wall.

All five supported primes occur already in the Baby Monster order. The four Monster-only primes and the common 13 cannot refine this finite five-prime wall bank. For arbitrary rational λ, a nonzero valuation outside the five-prime support is a sufficient escape from every tile wall and the square-canvas ratio. This is a statement about the finite scale discriminant, not a sporadic-group action.

## 2. The area/shape separation is an actual aliquot counterexample to the coarse read

The unscaled A above gives
σ(A)=(2^9−1)·13·31·8·12=19,769,568
=2^5·3·7·13·31·73,
s(A)=σ(A)−A=15,334,368=2^5·3·7·19·1201.
The inactive geometric prime 13 appears in σ from σ(3²)=13; the necessary geometric 11 contributes σ(11)=12, not 11. The first external prime 73 comes from the old period-nine binary clock 2^9−1=7·73; by contrast 11 has order10 and 13 has order12, the exact separate phase labels in the Monster/Baby and aliquot half-clock archive.

Under dyadic integer scales α=2^a, β=2^(k−a), 0<=a<=k, the area becomes A_k=2^kA for every shape in the same height bank. Its divisor sum is
σ(A_k)=13·31·8·12·(2^(9+k)−1).
Consequently the archived complete binary support classification implies σ(A_k) is supported on Baby primes precisely for k=1,3, and on Monster primes precisely for k=1,3,11, among all k>=0. This follows just by subtracting 9 from the allowed periods >=9 (Baby 10,12; Monster 10,12,20). No ordinary aliquot convergence statement follows.

Yet the exact count of good axis shapes in this bank is
G(k)=k+1−1[k even]−1[k even and k>=4]−1[k odd].
Proof: λ=2^(2a−k). The only dyadic tile walls are k-coordinate -4,0,1; the canvas ratio is not dyadic. Among all k+1 scalings, exponent 0 appears iff k even, -4 iff k even >=4, and +1 iff k odd. Thus G(0)=0,G(1)=1,G(2)=2,G(3)=3,G(4)=3, etc. At k=1, the Monster/Baby supported σ=39,577,824 and s=30,707,424 (both common to the two possible layouts) cannot distinguish the safe (1,2) from the collision (2,1). This is a literal demonstration that an area-derived scalar, even the entire divisor/aliquot data, cannot recover ordered aspect geometry. At k=11 the new Monster-only clock similarly does not decide the marked geometry. It explains why the old area/valuation program needs an independent signed aspect register.

## 3. Minimal integral axis costs for this fixed chart

The gcd of the 24 primitive widths is 1, as is the gcd of the heights. Therefore positive real axis scales making all widths/heights integral must themselves be positive integers (Bezout). The minimum possible area multiplier is 1, which has collisions. At multiplier 2, exactly (1,2) is safe: hence the published 16128×13200 rectangle is uniquely cheapest among positive integral axis scalings of this fixed oriented primitive chart. This is not a global minimum over all Mondrian layouts.

If one permits a square canvas, the unique reduced square scale is (275,672); side 4,435,200 and tile area 819,624,960,000. All 24 shapes remain noncongruent and nonsquare. Exact independent coordinate replay checks 276 pair non-overlaps, 24 equal areas, and total coverage by area; this square seed is already used in [the source hexagon generator](https://github.com/FreemanSlaughter/perfect-mondrian/blob/161a2b34f710f9c2fa251b79db18a9bf9cd38052/hexagon/generate.py), not a priority claim. It is the minimal square axis-scale of the fixed chart by the gcd argument.

## Replay

```js
const w=[768,1280,14080,1408,12672,1584,11088,1848,7700,1540,5775,1925,4200,1575,1920,6720,1680,3465,2688,1792,2240,5040,5376,8960],A=4435200,gcd=(a,b)=>b?gcd(b,a%b):a;
const h=w.map(x=>A/x), m=new Map(),P=[2,3,5,7,11],val=(n,p)=>{let v=0;while(n%p===0){n/=p;v++}return v;};
for(let i=0;i<w.length;i++)for(let j=i;j<w.length;j++){
 let d=w[i]*w[j],g=gcd(A,d),key=A/g+"/"+d/g;
 if(!m.has(key))m.set(key,[]);m.get(key).push([i+1,j+1]);
}
let proj=new Map();for(let key of m.keys()){
 let [a,b]=key.split("/").map(Number),x=P.slice(0,4).map(p=>val(a,p)-val(b,p)).join(",");
 if(!proj.has(x))proj.set(x,[]);proj.get(x).push(key);
}
let hist={};for(let v of proj.values())hist[v.length]=(hist[v.length]||0)+1;
console.log(w.reduce(gcd),h.reduce(gcd),m.size,proj.size,hist,[...proj.values()].filter(x=>x.length===3));
for(let k=-8;k<=8;k++)for(let j=-1;j<=1;j++){
 let a=2**Math.max(k,0)*11**Math.max(j,0),b=2**Math.max(-k,0)*11**Math.max(-j,0);
 if(m.has(a+"/"+b))console.log(k,j,m.get(a+"/"+b));
}
if(m.has("275/672"))throw Error("square seed wall");
```

The finite wall and the arithmetic support clocks have a common exact valuation language but different observables. No planar Jacobian implication, equivalence to sporadic actions, or new Mondrian global minimality theorem is asserted.
