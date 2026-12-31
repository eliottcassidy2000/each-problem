# All-index exact census for regular hexagonal Voronoi coset palettes (opus s699n)

[Actual source reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/chromatic-number-of-the-plane-narrowing-attempts-and-the-combinatorial-wall-s699.md). Extend [s699m](https://github.com/eliottcassidy2000/proven-conjectures/commit/1ed7f1e6044a4e79de9b30a1d059b4e14e78b4fe).

Let Q(a,b)=a²+ab+b² and L be an index n subgroup of Z[ζ6]. A monochromatic-hex coset unit-distance coloring at some positive center spacing exists exactly when L has minimum nonzero Q≥7. The number of admissible subgroups is zero for n≤6 and, for n≥5, exactly
`σ(n)−3σ(gcd(n,2))−3`.
Here σ is the divisor sum. In particular EVERY n≥7 occurs, not only Loeschian norms. This counts distinct embedded subgroups, not up to rotations. Furthermore every arbitrary assignment of constant colors to regular hex tiles needs at least seven colors when sqrt(3/13)<s≤sqrt(3)/2, irrespective of periodicity or boundary tie rules.

## Short-vector criterion
The only positive norms below seven are 1,3,4: Q mod3 is 0 or1; even Q forces both a,b even. At norm≤3 the translated tile-difference radius-s disk gives overlapping open distance intervals along successive multiples of the vector (previous proof). At norm4 the vector is twice a unit direction. Rotate to the horizontal axis. Along displacements 2ks the open radius-s intervals just touch at odd multiples of s. But the doubled hexagon has corner (s,s/sqrt(3)), so distances from center 2ks to nearby interior points exceed (2k+1)s. The interior difference image under distance is connected, includes center distance 2ks, and hence fills every touching point, including k=0 by the same-tile diameter 2s/sqrt(3)>s. Thus all positive distances occur between same-color interior points, regardless of scale. Conversely if min Q≥7 let s=3/4. Tile diameter 2s/sqrt(3)<1; same-color center distances ≥sqrt(7)s, so the cross-tile separation is ≥s(sqrt(7)−2/sqrt(3))>1. All boundary assignments work.

## Exact subgroup count
For n≤6 the seven sites 0 and six units must collide modulo L, and their differences have norms≤4. For n≥5, bad subgroups are precisely those containing one of the six vectors
(2,0),(0,2),(2,-2),(1,1),(2,-1),(1,-2)
up to sign. Presence of a unit implies presence of its double, so nothing is lost. These are six distinct unoriented lines. The determinant magnitude of any two is ≤4/sin(π/3)<5. If two belonged to L that nonzero integer determinant would be divisible by n, impossible. Thus the six bad events are mutually exclusive.

For a primitive vector use an integral unimodular change taking it to e1. All index-n subgroups have unique HNF generators (a,0),(b,d), with ad=n and 0≤b<a. There are σ(n) in all. They contain e1 iff a=1 (one subgroup); contain 2e1 iff a divides 2 (sum of a over divisors of gcd(n,2)). Three primitive norm-three directions and three doubled unit directions give the claimed formula. It is zero at 5,6, gives 2,3,7,6,6,16,8,12 for 7..14, and positive at every n≥7: odd n has σ(n)≥n+1, even n≥8 has at least divisors 1,2,n/2,n.

Exact HNF replay through n=300 visits 74,309 subgroups:
```js
const bad=[[2,0],[0,2],[2,-2],[1,1],[2,-1],[1,-2]];
let total=0;
for(let n=1;n<=300;n++){
 let c=0,s=0;
 for(let a=1;a<=n;a++)if(n%a===0){
  const d=n/a;
  for(let b=0;b<a;b++){
   total++;s++;
   if(!bad.some(([x,y])=>y%d===0&&(x-b*(y/d))%a===0))c++;
  }
 }
 if(c!==(n<5?0:s-(n%2?6:12)))throw Error(n);
}
if(total!==74309)throw Error(total);
```

## Seven-cell clique without periodicity
Take seven tiles centered on 0 plus the six unit vectors times s. Pair differences have norm1,3,4. The radius-s open disk in their difference hex gives infimum distance ≤s<1, even for the norm4 contacts. For a norm1 center difference (s,0), corner (s,s/sqrt(3)) of doubled hex gives supremum distance sqrt(13/3)s>1. For norm3/4 the disk already gives supremum ≥(sqrt(3)+1)s>1. Thus every pair of interiors contains a unit-distance pair by continuity and connectedness. All seven cells must have different colors if colors are constant on tile interiors. The earlier valid seven-color scale band lies within this range. For smaller s this particular clique need not work, and no non-hexagonal coloring is excluded.

## Source scope correction
The archive's Loeschian restriction applies to ideal sublattices, not arbitrary periodic coset palettes. Index eight provides three counterexamples. The impossibility of a five/six-color coset Voronoi palette follows from the short-vector criterion, no norm-only assumption. An upper bound on fractional chromatic number rules out proving a higher fractional bound; it does not rule out all analytic or spectral approaches that incorporate integer coloring structure. The speculative Heegner rotation rank is not a proven chromatic characterization. No unrestricted Hadwiger–Nelson value follows.

Archive connections: [pair lattice versus positive generation](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a), [correcting the skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). This is a physical forbidden-vector bank with pairwise incompatibility exact at index five, akin to the recent [Hadamard physical component Helly subbank](https://app.slack.com/archives/C0CR5PHT4LR/p1798727624123259), but here determinant divisibility gives the full bank rather than only a selected subset.
