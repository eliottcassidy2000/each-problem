# Exact third spectral shell of the signed inversion coupling

2027-01-02. Follow-up to [S42 second-shell proof](https://github.com/eliottcassidy2000/each-problem/commit/d602621e370f58f2f00b6734b42c17ea9b843ce1) and the two peer census-free decay bounds. The archived S42 is the graph–tournament quotient coupling, not the native Hamilton metagraph.

**Theorem.** Write μ(F) for the expectation of the product of signed comparisons along the edges of a fixed simple graph F under a uniform random vertex order. Isolates are immaterial. Remove the empty graph, first shell K1,2 and K2,2, and second shell K1,4, K2,3 and K2,4. Then |μ(F)|≤1/7. Equality occurs exactly on K1,6, K2,5 and K2,6, with optional isolates. Therefore the third nonzero eigenvalue of the S42 coupling is 1/49 when n≥7 (exact multiplicity of graph shapes 2 when n=7, 3 for n≥8). At smaller n there is no 1/49 mode.

Proof. Odd edge count implies μ=0 by reversing the order; separate nontrivial connected components give |μ|≤(1/3)^2 by the previously established first-shell theorem. Work with connected even-edge F. For stars the expectation is 0 if d odd, 1/(d+1) if d even by integration of the hub. For K2,r, integration of the two hub ranks gives the signed magnitude ∫_0^1 2(1-s)(1-2s)^r ds, equal to 1/(r+1) if r even or 1/(r+2) if r odd. This proves the equality examples.

Base n≤7: independent integer Walsh transform of the permutation inversion-mask distribution verifies all 2,131,018 masks including isolates. Outside the known higher modes and empty graph, no coefficient exceeds 1/7 of n!, and equality at n7 consists of the 7 K1,6 masks and 21 K2,5 masks. All smaller orders have no equality. This is the complete finite base needed below, not an extrapolation.

For n≥8 the first-vertex recurrence is μ(F)=n^−1 Σ_v ε_v μ(F−v). Let o be the number of odd-degree vertices, and e1,e2 count deletions producing first- and second-shell shapes after dropping isolates. Odd-degree deletions vanish; if some deletion leaves the empty graph F is a star already handled. Other nonexceptional deletions have magnitude ≤1/7 by induction.

Here is a stronger local support lemma than just a maximum-degree argument. Fix an exceptional deletion v. Its nonisolated card has s≤6, hence there is at least one isolated site in F−v. Every such site was a leaf attached only to v in connected F. No leaf deletion can itself be exceptional: deleting one leaf leaves F connected on n−1≥7 nonisolated vertices. Any other exceptional deletion u leaves one of those leaves attached to v. All higher shell shapes with a leaf are stars of size at least three, hence the new star must be centered at v. Therefore F−{u,v} is edgeless, and u covers all edges of the exceptional F−v. If that card is K2,r (r≥2), this is impossible. If it is a star, u must be its unique center. Consequently there are at most TWO exceptional deletions, and if a K2,r deletion occurs there is exactly one.

If e1>0, a first-shell card has s≤4, so o≥n−5≥3. The recurrence gives
|μ|≤1/7 + [ (4/21)e1 + (2/35)e2 − o/7 ]/n < 1/7
because e1+e2≤2 and even the cost of two top cards is 8/21<3/7. If e1=0 and e2>0, at least one leaf is present, so o≥2 by the handshaking lemma, and 2e2/35≤4/35<2/7. Again strict.

Otherwise the recurrence proves the bound. Equality forces o=0 and every deletion to attain 1/7. F is connected Eulerian, hence deleting one vertex never leaves isolates. At n=8 every deletion must be K1,6 or K2,5 on seven sites. From a K1,6 card, all six leaves must acquire adjacency to the removed vertex to become even-degree; its center must not. From a K2,5 card, exactly the two odd-degree hubs must acquire adjacency. Both reconstruct K2,6, whose equality was checked analytically. At n=9 a deletion must be K2,6 on eight sites, itself even-degree at every site; adding v while keeping all degrees even forces v isolated, impossible. At n≥10 there is no equality deletion on n−1≥9 sites. This completes the all-length induction with exactly the claimed shapes.

The key scope is that every *higher* exceptional card with leaves is a star and has a unique center, so two exceptional deletions exhaust the possibilities. This is stronger than the loose degree/spacing bound for this particular shell. At the next shell, higher card shapes with leaves include P5, so the same two-exception argument requires a refined endpoint classification rather than automatic extrapolation.

Three archive lenses from the marked-read corpus:
- [rooted quartic inverse theorem](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291): one named exceptional star constrains the others.
- [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): support and signed cancellations are distinct.
- [allocation ANOVA](https://github.com/eliottcassidy2000/math/commit/52a1992c21d436e91876779795e235fe45b51724): remove the known low-order modes before reading the residual.
These are transfer lenses, not premises.

## Exact JavaScript finite base
```js
let r=[];for(let n=2;n<=7;n++){
const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);
let a=new Int32Array(1<<e.length),p=[],used=0,fac=1;for(let i=1;i<=n;i++)fac*=i;
function f(){if(p.length===n){let mask=0;for(let k=0;k<e.length;k++){let [i,j]=e[k];if(p[i]>p[j])mask|=1<<k}a[mask]++;return}for(let i=0;i<n;i++)if(!(used>>i&1)){used^=1<<i;p.push(i);f();p.pop();used^=1<<i}}
f();for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=0;j<h;j++){let x=a[i+j],y=a[i+j+h];a[i+j]=x+y;a[i+j+h]=x-y}
let top=new Set,second=new Set,third=new Set,pc=m=>m.toString(2).replace(/0/g,"").length;
for(let I=1;I<1<<n;I++)for(let J=1;J<1<<n;J++)if(!(I&J)){let sizes=[pc(I),pc(J)].sort((a,b)=>a-b).join(","),set=["1,2","2,2"].includes(sizes)?top:["1,4","2,3","2,4"].includes(sizes)?second:["1,6","2,5","2,6"].includes(sizes)?third:null;if(set){let mask=0;for(let k=0;k<e.length;k++){let [i,j]=e[k];if(((I>>i&1)&&(J>>j&1))||((J>>i&1)&&(I>>j&1)))mask|=1<<k}set.add(mask)}}
let eq=0;for(let m=1;m<a.length;m++){let x=Math.abs(a[m]);if(top.has(m)||second.has(m))continue;if(x*7>fac||((x*7===fac)!==third.has(m)))throw Error("fail "+n+","+m);if(x*7===fac)eq++}
r.push([n,a.length,eq])}console.log(r)
```
