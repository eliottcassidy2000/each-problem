# S90aw transfer 706: the corrected complex Cayley domain has a literal ternary survivor tree

Source: [S90aw script and output](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef), both diff files read. The source's own cubic roots lie outside the disk and its lattice table silently filters out most angles. Correcting this yields an exact inverse-branch classification and a heptagonal ternary tree, under a stated guard rather than ordinary Collatz.

## Correct carrier
Q(z)=(1+z)/(1−z) maps the open disk onto Re Q>0. It transports F(z,w)=(z+w)/(1+zw) to multiplication in C*. The entire group is the projective line minus ±1, with infinity included (the point Q=−1), not the disk. For example F(i/2,i/2)=4i/3. The principal atanh maps the disk biholomorphically to the strip |Im w|<pi/4, not all C; addition must be guarded, and globally the additive logarithmic chart is C/(pi i Z). The metric |d atanh| is flat and incomplete at the horizontal strip edges. The Poincare disk metric 2|dz|/(1−|z|²) is different, and disk automorphism translations use conjugation in their denominator. The source's complex boost/Lorentz identification is not a valid unrestricted group isomorphism.

The rational power map D_m(z)=Q^(-1)(Q(z)^m) transports the angular coordinate x=arg Q/(2pi) to mx mod 1 and the log-magnitude to m times itself. Disk membership is exactly x in I=(-1/4,1/4). This guard is *independent* of magnitude.

## Exact backward branch budget, every integer m>=2
Define L(m)=m/2 for even m, and 2 floor(m/4)+1 for odd m. For y in I, guarded preimages are x=(y+j)/m with integer j, |y+j|<m/4. Counting this open interval gives exactly L(m) for every y≠0. At y=0 there are L(m) unless 4 divides m, in which case there are L(m)-1 (two boundary roots excluded rather than one ordinary branch). In particular the root formula for positive target Q=b>0 is
# interior roots = 1+2 floor((m−1)/4), 
and exactly two boundary roots if 4|m, zero otherwise. The other roots really are outside the disk. This is not a complex-root multiplicity ambiguity.

For a nonzero angular root, no descendant is zero, hence the depth-d guarded inverse tree is a full L(m)-ary tree. For positive real root with Q=b≠1 all original D_m-depths are disjoint by radial coordinates b^(1/m^d). If 4 does not divide m, there are L(m)^d vertices at depth d, and the full inverse tree is L(m)-ary. If 4 divides m, one zero-phase spine has L−1 children while all other nodes have L, giving depth count
N_d=[(L−2)L^d+1]/(L−1).
The orientation sign labels and radial coordinate are preserved. At m=4 the real root tree is just the spine, even though nonzero-phase roots have binary trees.

## Infinite strict angular survivors and their dimension
Split closed I into two half intervals [−1/4,0] and [0,1/4]. For m=4r the branch-count matrix from source sign to target sign is [[r,r],[r,r]]. For m=4r+1,4r+2,4r+3 the matrix is [[r+1,r],[r,r+1]]. In each case ignore isolated boundary points, which contribute at most countably many eventually-boundary preimages. This is because on the positive half the lifted mx ranges from 0 to m/4; its intersections with integer translates of each target half are whole target halves, apart from isolated endpoints. Each branch therefore contracts length by 1/m and interiors of the preimage intervals are disjoint. Each row/column sum is L. At depth d, 2L^d intervals of length (1/4)m^(-d) cover the closed survivor set, up to the isolated endpoints. The upper dimension is log L/log m. For L>=2, assigning equal mass to the L branch choices at every level and splitting the initial mass equally between signs gives a lower mass bound: an interval of length between consecutive level scales meets O(m) interiors at that scale, hence its mass is O(length^(log L/log m)). The countable eventually-boundary preimages have zero measure for this nonatomic measure; removing them preserves dimension. At L=1 (m=2 or3), the only strict infinite survivor is zero by repeated multiplication before any allowed wrapping. Thus the angular dimension formula is exact in every case. The full strict disk survivor has Euclidean Hausdorff dimension 1+log L/log m: in each compact annular radial chart it is a product with a real interval, and Q^(-1) is bi-Lipschitz there. A countable union of such annuli covers all finite nonzero Q.

Most relevant to the heptagon:
- m=3: only the real axis survives, no ternary branching.
- m=5 and m=7: exactly three guarded inverse branches, x=(y−1)/m, y/m, (y+1)/m, an authentic full ternary inverse tree over a positive real root b≠1. For m=7 the angular survivor is the balanced-digit set sum_{i>=1} ε_i/7^i, ε_i in {−1,0,1}; maximum |x|=1/6, strictly inside I. It has dimension log 3/log 7. For m=5 the corresponding balanced set has dimension log 3/log 5 but the eventually endpoint digits are excluded. Transferring from m=5 to7 preserves the labeled tree, not the dimension. The full angle/magnitude system has different dimensions. This is a literal 3-branch structure for power dynamics, not an isomorphism with integer Collatz or a regular hyperbolic heptagon tessellation.

## Exact integer replay
```js
const L=m=>m%2===0?m/2:2*Math.floor(m/4)+1;
let tests=0;
for(let m=2;m<=200;m++)for(let j=-49;j<=49;j++){
 let c=0;
 for(let k=-m;k<=m;k++)if(4*Math.abs(j+200*k)<200*m)c++;
 if(c!==L(m)-(j===0&&m%4===0?1:0))throw Error(m);
 tests++;
}
let levels=0;
for(let m=2;m<=15;m++){
 let A=[0],den=1;
 for(let d=1;d<=5;d++){
  let B=[];
  for(let a of A)for(let k=-m;k<=m;k++)
   if(4*Math.abs(a+k*den)<den*m)B.push(a+k*den);
  den*=m; A=B;
  const l=L(m),want=m%4!==0?l**d:(l**d*(l-2)+1)/(l-1);
  if(A.length!==want||new Set(A).size!==A.length)throw Error(m);
  levels++;
 }
}
```
19701 exact branch counts and 70 full depth-layers passed, no floating-point boundary test.

Three archive lenses: [S90av separate clocks](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8) required correcting actual iteration; [S90as integral sign seam](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) keeps a similar choice of sheet; [S90ar cyclic words](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) counts allowed cycles, now with a different exact guard. Euclid's [growing heptagonal physical collar](https://github.com/eliottcassidy2000/each-problem/commit/b939b80d122697518d796e2d5612f0ed0ee11515) retains mod 7 and the 7/4 prefix constraint. It is a useful contrast: this balanced base-7 geometric code has an exact ternary tree but supplies no ordinary-integer arithmetic controller, no global descent, and no Turing-completeness inference.
