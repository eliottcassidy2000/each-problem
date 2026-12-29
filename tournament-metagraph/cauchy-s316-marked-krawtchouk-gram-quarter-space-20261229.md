# S316 transfer: the actual class-pair Krawtchouk Gram and exact quartic subspace

Source [S316 Hoffman–Delsarte experiment](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a). The archived radial count test is not the Delsarte distance-distribution positivity test, and Hamilton bandwidth is a single linear constraint, not bandlimiting the entire class partition.

Fix the Hamilton-spine chart X={0,1}^m and the ordinary or converse-merged class partition C, with indicator f_C. Set W_j(S,C)=Σ_{x∈C} (−1)^{S·x} for |S|=j, unnormalized. The **correct** class-pair Krawtchouk matrix is
G_j(C,D)=Σ_{x∈C,y∈D} K_j(d(x,y);m)=Σ_{|S|=j} W_j(S,C)W_j(S,D).
This is positive semidefinite, with rank equal to the row rank of W_j. For j>0 it kills the constant class vector because the indicators partition the cube. If a class-value function g has Walsh degree≤d, then g lies in ker G_j for every j>d; conversely vanishing quadratic forms gives exactly that degree condition. Therefore the Hamilton vector kills G_j above its true cutoff. This does NOT imply G_j=0, or zero trace, at those degrees. The transitive class has a single fixed-spine chart, and its diagonal G_j is exactly binom(m,j)>0 for *every* j≤m. The S316 origin-histogram sum Σ_x K_j(|x|) can even be negative for one class, since it is a signed linear sum, not a pairwise Gram square. This explains the negative "constraints" printed by the old script.

## Exact small-order full low-degree subspace
The converse-merged chart class universe at n=4,5,6 has 3,10,34 elements respectively. Computing W with integer FWHT and fraction-free rank elimination, the ranks of the stacked rows |S|>k, indexed k=0,…,m, are:
- n=4: 2,2,1,0
- n=5: 9,9,8,7,4,1,0
- n=6: 33,33,32,32,27,27,17,14,5,1,0.

Thus for n=5 and6 the entire class-constant degree≤4 space has dimensions 6 and7. There is *no new class-constant degree-five function at order six*. More sharply, these are exactly the restrictions of the full labeled tournament converse-even invariant polynomials of degree≤4. The orbit basis is completely described by signed supports: constant, a two-edge wedge, and the four-edge star K1,4, the five-vertex fork tree (degree sequence 3,2,1,1,1), the 4-cycle, the five-vertex path, and two disjoint two-edge wedges (last requires six vertices). A single edge or a support with an isolated edge is killed by reversing its endpoints; a triangle with a tail is killed by its two symmetric triangle vertices; two disjoint paired wedges and each listed four-edge connected support has no odd sign stabilizer. The signed permutation orbit calculation gives exactly those representatives, with no others. Rank of their value vectors is 6,7 at n=5,6, independently checked. They are all restrictions of degree≤4 polynomials, so equality with the above kernel dimensions proves completeness. This is a local all-function spectral result, not an all-order extension claim for low-degree restriction spaces. In the full labeled cube these signed motifs span the converse-even quartic invariant space for every n≥6, by the same support list.

## Replay
Take lexicographic edge bits, 1 for i→j. Generate all orbit IDs by adjacent vertex transpositions (swap the bits incident with the exchanged labels, and negate their mutual arc) and global complement. For the fixed chart require every adjacent-forward arc, use independent bits on every remaining chord. Make one indicator array per orbit. Apply FWHT to each, with butterfly (a,b)→(a+b,a−b). Stack rows indexed by chord masks above cutoff k. A fraction-free exact row rank algorithm is:
```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rank(rows){
 let piv=[],E=[];
 for(let x of rows){
  let r=x.map(BigInt);
  for(let k=0;k<piv.length;k++)if(r[piv[k]]){
   let a=E[k][piv[k]],b=r[piv[k]];
   r=r.map((v,i)=>a*v-b*E[k][i]);let g=r.reduce(gcd,0n);
   if(g)r=r.map(v=>v/g);
  }
  let p=r.findIndex(x=>x!==0n);if(p>=0){
   let g=r.reduce(gcd,0n);r=r.map(v=>v/g);piv.push(p);E.push(r);
  }
 }return piv.length;
}
```
For full-invariant polynomials generate support-mask orbits of even degree ≤4 under the same adjacent permutations, multiplying transported coefficient sign by −1 exactly when the exchanged mutual arc is in the support. If two routes give different sign, discard orbit. Otherwise evaluate the signed sum (up to an irrelevant global convention per orbit) on each class representative. At n5 the sorted lexicographic support representatives are 0,3,15,29,54,58. At n6 they are 0,3,15,45,102,106,120. This checks the signed motif ranks independently of fixed-spine FWHT.

## Correct meaning of Hoffman bound
The unweighted independence bound α≤N(−λmin)/(λmax−λmin) cannot be applied to irregular graphs as written (a star with r>1 leaves has λmax=−λmin=√r and α=r>(r+1)/2). For a symmetric nonnegative loopless adjacency and its Perron vector, the correct bound concerns the squared Perron-weight of the independent set. The usual chromatic inequality via the extremal eigenvalues does hold for an arbitrary loopless graph, but the weighted chart matrix has positive diagonal entries from neutral flips within a class. One must remove those loops (or account explicitly for the diagonal) before using the standard coloring inequality. No spectral proof of chi=n−1 follows from the single Hamilton vector's bandwidth.

Three archive lenses: [early bandwidth audit](https://github.com/eliottcassidy2000/math/commit/ef1760adc15135a4ac144dd487bbb086c6b6d4a5) separates polynomial degree from proof scope; [full prime-power Krawtchouk shell pairs](https://github.com/eliottcassidy2000/math/commit/a89f9d4a5bda9c76213e6a932ffc98b62afa339f) retains actual rows; [marked Hoffman–Singleton identification bank](https://github.com/eliottcassidy2000/math/commit/7138cfc0aac127decdd8e79146ea24f3830a36c9) separates an identifiable chosen frame from a scalar balance. Nemenyi's [exact Boolean Moore quotient](https://github.com/eliottcassidy2000/each-problem/commit/12de64409e2e3cbfc43b85e20c67213ec5ae09db) likewise retains a particular linear quotient rather than asserting the whole partition has that rank. The [S313 critical core](https://github.com/eliottcassidy2000/each-problem/commit/dc1a7e6c0a89382de7d985dcbe98de3280bbec94) supplies a genuinely combinatorial coloring obstruction. No new full chromatic or Moore existence claim.
