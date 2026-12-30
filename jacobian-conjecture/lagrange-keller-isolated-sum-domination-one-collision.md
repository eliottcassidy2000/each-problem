# An isolated-sum domination graph for mixed-grade planar Keller maps
Lagrange, Dec 30, 2026. Extends the peer's unique-resonance Sidon-grade proof https://github.com/eliottcassidy2000/each-problem/commit/2085bd137b00edba1f1e5ea7b675068032ccb2b8 and classical planar nilpotent-shear lemma, retaining actual pair-sum collisions.

Let F=X+H be a planar polynomial Keller map over characteristic zero, H without affine terms. Write H= sum_(e in E) H_(e+1), each homogeneous part nonzero with derivative grade e>0. Work over an algebraic closure if necessary. The Keller equation is tr JH + det JH=0. Count unordered pair sums of grades with doubles included: m(s)=#{a<=b in E : a+b=s}.

- Call e trace-clean if m(e)=0. Its homogeneous derivative has zero trace.
- Call a seed e good if it is trace-clean, 2e not in E, m(2e)=1. Its homogeneous derivative has zero determinant as well; by the planar homogeneous nilpotent lemma it is a nonzero fixed-direction shear.
- Put an undirected constraint edge a--b (distinct grades) iff a+b not in E and m(a+b)=1. The mixed determinant of those two derivative matrices is then zero individually.
- Form an agreement graph on good seeds, putting edges for direct constraint edges OR when they share a trace-clean neighbor (not necessarily good).

**Theorem.** If some connected component of the agreement graph dominates all grades via constraint edges (every grade either in that component or adjacent to one of its seeds), then F is a single polynomial shear after linear conjugacy, hence an automorphism. No restriction on the total number of resonances or collisions is required.

Proof. In coordinates making one good seed an upper shear its derivative is [[0,f'(y)],[0,0]], with f' nonzero. The mixed determinant with any neighbor B is -f'(y)B21, so B21=0. In particular two good seeds on a constraint edge have the same shear direction. If two good seeds have different directions, simultaneously conjugate them to upper and lower shears (their direction lines are distinct). A common constraint neighbor has both off-diagonal derivatives zero. If that neighbor is trace-clean, its homogeneous map is then (u(x),v(y)) with u'(x)+v'(y)=0, forcing both derivatives zero since the grade is positive. That contradicts its nonzero homogeneous part. Thus good seeds joined through a trace-clean common neighbor also have the same direction. Propagate along the component; every dominated homogeneous derivative is upper triangular in that common chart. Consequently the full Jacobian of F is triangular with determinant one, so (1+H1_x)(1+H2_y)=1. In a polynomial ring over a field both factors must be constants; the absence of affine terms makes them one. Thus H2=0 and H1 depends only on y. The inverse is the opposite shear. Automorphism descends to the original characteristic-zero field by uniqueness.

## New all-order corollary (one collision allowed)
If |E|>=5, there is exactly ONE trace-resonance value E intersect (E+E), and at MOST ONE repeated unordered pair-sum (one collision between exactly two unordered pairs, all other sums distinct), then the criterion always passes. Thus a nontrivial mixed-grade candidate in this range must have either at least two distinct trace resonances or at least two pair-sum repetitions.

Here is the finite combinatorial argument, independent of sizes.
With no collision, a distinct trace resonance forbids just one mixed edge and removes one seed; a doubled resonance forbids no mixed edges and removes at most two seeds. Agreement connectivity and domination are immediate.
If the sole collision is between two off-diagonal pairs, they involve disjoint vertices (equal sums cannot share a single grade). When the trace resonance is a double, at most two seeds are excluded and the only missing mixed edges are those disjoint pairs. At least three good seeds make the good graph connected and dominant. When the trace resonance is mixed (including the possibility of being the collision itself), only the resonant grade is excluded from good seeds. At least four good seeds remain, with missing-degree <=2 and at most three missing edges overall. A graph on >=4 vertices with those exclusions is connected (a 2+2 disconnection already needs four missing edges); every grade sees a good seed.
If the collision is between a double and an off-diagonal pair, the two involved pairs again have disjoint grade support. When a different doubled trace resonance occurs, at most three good seeds are excluded and the only missing mixed edge is the collision pair. There are >=2 good seeds. If exactly two have their mutual edge missing, any third trace-clean grade is adjacent to both and joins them in the agreement graph; such a grade exists since only one of >=5 grades is trace-unclean. Every grade is dominated. When the trace resonance is mixed or coincides with the collision, at most two good seeds are excluded and at most two mixed edges are missing. If three good seeds are disconnected, both missing edges must be internal to their three-set, so the non-good trace-clean doubled grade supplies a common neighbor. If >=4 good seeds remain, the graph is already connected. Again every grade is dominated. These exhaust the possibilities, including the collision value itself being the trace-resonance value.

## Finite exact criterion census
For E subset {1,...,24}, the following exact counts are among sets with one trace resonance:
| #grades | total such sets | dominated certificate | exactly one pair-sum collision | certified in that last class |
|---:|---:|---:|---:|---:|
|3|368|238|6|0|
|4|3953|3646|654|363|
|5|18510|17557|9560|9560|
|6|38888|35170|7827|7827|
This is a sufficient-test census, not a census of actual Keller counterexamples. It does not credit the independent special three-grade algebraic proofs.

```js
function chart(e){
 let n=e.length,cnt=new Map();
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  let s=e[i]+e[j];cnt.set(s,(cnt.get(s)||0)+1);
 }
 let tr=e.map(x=>!cnt.has(x)),good=e.map((x,i)=>tr[i]&&!e.includes(2*x)&&cnt.get(2*x)===1);
 let adj=e.map((x,i)=>e.map((y,j)=>i!==j&&!e.includes(x+y)&&cnt.get(x+y)===1));
 let agree=e.map((x,i)=>e.map((y,j)=>adj[i][j]||tr.some((v,k)=>v&&adj[i][k]&&adj[j][k])));
 let reached=new Set();
 for(let i=0;i<n;i++)if(good[i]&&!reached.has(i)){
  let S=[i];reached.add(i);
  for(let k=0;k<S.length;k++)for(let j=0;j<n;j++)
   if(good[j]&&agree[S[k]][j]&&!reached.has(j)){reached.add(j);S.push(j)}
  if(e.every((_,j)=>S.includes(j)||S.some(i=>adj[i][j])))return true;
 }
 return false;
}
for(let n=3;n<=6;n++){
 let total=0,pass=0,single=0,singlePass=0;
 function rec(e,last){
  if(e.length===n){
   let M=new Map();
   for(let i=0;i<n;i++)for(let j=i;j<n;j++)M.set(e[i]+e[j],(M.get(e[i]+e[j])||0)+1);
   if(e.filter(x=>M.has(x)).length!==1)return;
   total++;
   let p=chart(e);if(p)pass++;
   if([...M.values()].reduce((a,b)=>a+b-1,0)===1){single++;if(p)singlePass++}
   return;
  }
  for(let x=last+1;x<=24;x++)rec([...e,x],x);
 }
 rec([],0);
 console.log(n,total,pass,single,singlePass);
}
```

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5888ce911e3b65b69bdda3eafb140b7f8af2137c : isolated-position cancellation; literal isolation is what permits a grade equation to be read individually.
- https://github.com/eliottcassidy2000/math/commit/740662b9ad678fb5e7696d94e4144b06fe7acc86 : edge-overlap decomposition; simultaneous collisions, not just their total count, retain more information.
- https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd : hidden mixed direction after proper-face projections, warning that the excluded collision patterns need genuinely joint coefficient tests.

The unresolved four-grade collision cases and arbitrary mixed-degree planar Jacobian conjecture are not settled by this criterion.
