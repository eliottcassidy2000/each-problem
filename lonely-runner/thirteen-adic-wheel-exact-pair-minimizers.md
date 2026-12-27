# Exact pair minimum on every 13-adic wheel

For q=13^j, P=q/13, m=P/13, let U=(Z/q)^×/{±1} and B⊂U consist of classes represented by units in 0<x<P. For every j≥2,
```
min_(a∈U) |B∩aB|=m.
```
For j≥3, equality holds exactly at the twelve nonidentity classes in the kernel of U→((Z/P)^×/{±1}), and at 12 and 12^(-1). At j=2 an exact finite scan instead gives 42 minimizers. This settles the pair-minimizer question from the [all-order seven-owner proof](https://github.com/eliottcassidy2000/each-problem/commit/9e1cb8ea646946ed076e444167176275c428a2e6), not the eight/nine-owner covering question.

## Keep all line lengths, not just a central rectangle

Count lattice points (x,y) with y≡ax mod q, |x|,|y|<P, and 13∤x. Half their number is the pair intersection. Use a shortest nonzero vector in sup norm, primitive in the lattice. After reflecting and optionally swapping coordinates, write u=(h,b), 0<b≤h. These transformations may invert the ratio or negate it without changing the count. Both coordinates are nonzero since a is a unit and h<q. Pigeonholing gives h≤ceil√q (use ceil√q+1 consecutive x choices and that many minus one intervals for y). For j≥4 this yields h/P≤1/13, already exact as an upper bound at j=4. Extend u to a lattice basis (u,v) of determinant ±q. The lines have y=(b/h)x+kq/h, with x-spacing h within each line.

For real k, let ℓ(k) be the length of the x-interval cut out by that line in the open square. It is even and nonincreasing for k≥0, as it is proportional to the overlap of two intervals of fixed lengths under a displacement proportional to k. Also ℓ(0)=2P, its support lies in |k|<(h+b)/13, and ∫ℓ(k)dk=4Ph/13 by computing the square area in (x,k) coordinates. The elementary monotone integral comparison gives
```
Σ_(k∈Z) ℓ(k) ≥ 4Ph/13−2P,
Σ_(k∈13Z) ℓ(k) ≤ (4Ph/13)/13+2P.
```
At most 4h/13+1 integer lines meet the square.

## If the shortest vector is a unit

If h≤11 the central line alone has at least 12m/h−1 eligible positive multiples, strictly more than m. If h=12, that line has exactly m: since P and m are 1 mod 12, the count is (P−1)/12−(m−1)/12. For b=1 no other line meets the square, giving equality, with ratio 12 or its inverse in antipodal notation. For b>1 line k=1 has length P(1−1/b)≥P/2, and has a unit point. So no other h=12 ratio attains equality.

For 14≤h≤23, lines k=±1 each have x-length at least P, while the central line has length 2P. An interval of length ℓ on a line with unit step h contributes at least (12/13)(ℓ/h)−2 unit points. Thus the three lines give at least 24m/h−3≥24m/23−3>m for m≥169. The h=13 case cannot be unit. For h≥24 use all lines and the first integral inequality above, obtaining
```
|B∩aB| ≥ (24/13)m−12m/h−4h/13−1 ≥ (27/26)m−1 >m .
```

## If the shortest vector is a nonunit

Then 13 divides both coordinates of u. The other basis vector is a unit (otherwise all of the lattice would vanish mod 13). A line consists of units precisely when 13∤k.

If h=13, necessarily b=13 and a≡1 mod P after sign adjustment. It cannot be the identity ratio mod q since that ratio has shortest vector (1,1). Write a=1+tP with 13∤t. For a positive unit x<P the permitted y satisfies y−x∈{−P,0,P}; only y=x−P can lie in the square for a unit x, and that requires tx≡−1 mod 13. There are exactly m such x. Conversely every such kernel element has u=(13,13) in the lattice, and no shorter nonzero vector since y−x must be divisible by P. All twelve give equality.

If h=26, b must be 13 (otherwise (13,13) is in the lattice by dividing by 2 modulo odd q). In the slope-1/2 chart, lines ±1 have length 2P and lines ±2 have length P, all unit lines. They give at least 3P/26−2>m. Finally h≥39: subtract the sublattice of k divisible by 13 from the first length sum. Each remaining line supplies at least ℓ/h−1 points, leading to
```
|B∩aB| ≥ (24/13)m−26m/h−2h/13−1/2 ≥ (40/39)m−1/2 >m .
```
This completes j≥4. The following enumeration reproduces the j=2,3 base cases and j=4 as a control. In particular no estimate about the exact value of √q in a denominator was substituted into a discrete line count.

Archive lenses: [polygon–simplex–staircase trinity](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9) relates the continuous slice length to the lattice staircase; [endpoint exponential sums](https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622) motivates an explicit boundary loss rather than a pure density approximation; [Aut-orbit edge read](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0) explains why antipodal pairing is accounted for only after the signed count.

```js
const assert=x=>{if(!x)throw Error('certificate')};
const out=[];
for(let j=2;j<=4;j++){
 const q=13**j,P=q/13,m=P/13,B=Array.from({length:P-1},(_,i)=>i+1).filter(i=>i%13);
 let best=B.length,at=[];
 for(let a=1;a<q/2;a++)if(a%13){
  let n=0;for(const b of B){const y=a*b%q;if(Math.min(y,q-y)<P)n++;}
  if(n<best){best=n;at=[];}if(n===best)at.push(a);
 }
 const canon=x=>Math.min(x,q-x);
 const expected=new Set(Array.from({length:12},(_,i)=>canon(1+(i+1)*P)));
 expected.add(12);for(let a=1;a<q;a++)if(a*12%q===1){expected.add(canon(a));break;}
 out.push({j,best,m,count:at.length,extra:at.filter(x=>!expected.has(x)),missing:[...expected].filter(x=>!at.includes(x))});
}
console.log(out);
```
