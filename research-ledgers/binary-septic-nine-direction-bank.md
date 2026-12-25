# Binary septics need exactly nine integer directions

This finishes degree seven for the [unit-chord obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f381424fb36674648f50f8fce6df6fb0aa4b3e2d). The evaluation rank is eight. The ambient lattice of all integer evaluations has index 1,036,800, and the following nine directions already generate it:
```
(0,1) (1,0) (1,1) (4,1) (5,2) (1,3) (7,2) (3,1) (2,1)
```
In that order the eight-row minors obtained by deletion have absolute values
```
16901913600 1183133952000 78875596800 17926272000 3033676800 21772800 889574400 295783488000 236626790400
```
Their gcd is 1,036,800. These follow directly from the homogeneous Vandermonde determinant, the product of the pair brackets. For the matching index lower bound, use primitive directions (nonprimitive evaluations only multiply by seventh powers). For any eight primitive lines the projective classes modulo 2,4,3,5 number respectively 3,6,4,6. Balanced occupancy forces at least 7,2,4,2 pair collisions respectively. A collision mod 4 contributes an additional factor of 2 beyond the mod-2 count. Thus each minor is divisible by 2^9·3^4·5² = 1,036,800.

To generate with eight directions would require an eight-row determinant of exactly this index. In that case the fifteen prime factors counted with multiplicity leave at most fifteen nonunit brackets out of 28. Unit brackets are noncrossing on the projective circle, so thirteen is also their maximum, and equality forces them to triangulate the octagon. Normalize a boundary chord to the axes by an integer unimodular map. All other primitive coordinates can be taken nonnegative since they lie in the sector between those two vertices with no marked vertices on the other side. The triangle incident to the boundary chord has its third vertex the mediant of the two end coordinates: in their unimodular basis each coefficient must be positive and of magnitude one. Recursing on both subpolygons determines every vertex. The exact minimum bracket product over the 132 trees is 9,331,200, already too large.

```js
function* rows(a,b,k) {
  if(k===0){yield [];return;}
  const c=[a[0]+b[0],a[1]+b[1]];
  for(let j=0;j<k;j++)
    for(const A of rows(a,c,j))
      for(const B of rows(c,b,k-1-j)) yield [...A,c,...B];
}
let count=0,min=null;
for(const s of rows([1,0],[0,1],6)){
  const q=[[1,0],...s,[0,1]]; let d=1n;
  for(let j=1;j<q.length;j++) for(let i=0;i<j;i++)
    d*=BigInt(q[i][0]*q[j][1]-q[i][1]*q[j][0]);
  if(min===null||d<min)min=d;
  count++;
}
if(count!==132||min!==9331200n) throw Error("wrong replay");
```

The lower-bound triangulation route was raised in the seminar; this verifies it independently and supplies its missing nine-row upper bank. It does not control higher-dimensional banks.
