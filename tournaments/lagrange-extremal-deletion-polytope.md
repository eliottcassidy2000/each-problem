# The extremal deletion polytope is a join of balanced circuits

This answers the extension question after the [finite four-cycle parity bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/00b1fdabfce47d73e3ca02de9248e2cc3ed31a78). This is a finite exchangeable-law statement, not Borel independence. It does not assume existence of a skew conference matrix at any unverified order.

At even parent order N divisible by 4, take all skew conference tournament matrices, i.e. A^T=−A, entries ±1 off the zero diagonal and AA^T=(N−1)I. A parent type is an isomorphism class under vertex permutations. A component is a class under **both** permutation and diagonal sign switching. For each parent type take the probability vector of the unlabeled card obtained by deleting a uniform vertex. The polytope is the convex hull of these vectors. If there are no components it is empty.

**Theorem.** Each component has equally many parent types r on two shores. Its deletion vectors have exactly one linear dependence up to scale, with all coefficients nonzero, positive on one shore and negative on the other, proportional in absolute value to labeling-orbit sizes. Its polytope has dimension 2r−2. At r=1 both decks coincide. For r≥2 every parent type gives a distinct vertex, and the facets omit precisely one vertex from each shore. Distinct components form a join: their card supports are disjoint. For N≥8, r≥2 in every component. In particular an extremal single odd type cannot extend as an exchangeable law, although each labeled card has two conference completions.

Here the odd children have order N−1 and Gram (N−1)I−ww^T for a sign vector w. For N≥8 the four-cycle lower bound is the same at these two orders; equality forces a conference parent. N=4 is a direct deck example, not a four-cycle test at three sites.

## 1. The two-parent graph

For a fixed labeled deletion, the missing column must be w or −w by the outer product. Both work: the child's skew matrix annihilates w by its Gram. Hence the completions differ by switching at just the deleted vertex. In a fixed labeled switching class the parents are the vertices of the folded cube F₂^N / ⟨1⟩; the edges for single-coordinate changes are exactly the deletions with the missing label retained. This graph is connected and bipartite since N is even.

In particular every odd type belongs to just one component. To work with unlabeled types, quotient the cube by H, the permutations carrying the fixed labeled switching class to itself. The resulting vertex orbits are the parent types. An isomorphism of odd cards extends by sending missing vertex to missing vertex. It then sends the pair of completions to the corresponding pair, and therefore preserves the component. This also identifies the edge orbits with the odd types in that component.

## 2. Why even the unmarked quotient is bipartite

One must check the folding group cannot interchange the two colors. Here is a mod-four argument specific to conference orthogonality.

First **every permutation in H is even**. Otherwise take an odd power of an odd permutation to leave an odd permutation of 2-power order h. An involution in H with a transposed pair cannot fix a point: the exchanged arc requires opposite switch signs on the pair, but the product of their two spokes to a fixed point requires equal signs. Thus the h/2 power has no fixed points, so all cycles have length h. Their number b=N/h is odd, hence 4 divides h.

Choose a signed permutation lift R preserving A, so R^T A R=A. Around each cycle the sign product is −1, by applying R^(h/2) to opposite points and using skewness. By conjugating with diagonal signs, on each cycle R can be made the shift with a minus sign only at wrap. In this order, in **every** column block the second row of the first row block is the first row shifted right by one, negating the wrapped entry.

* In each off-diagonal block the h products contributing to the inner product of these two rows multiply to −1. Their sum is 2 mod 4 since h is a multiple of four.
* In the diagonal block the first row is (0,c₁,…,c_(h−1)), with c_j=c_(h−j) by skewness and the signed shift. The inner product there is Σ from j=2 to h−1 of c_j c_(j−1), twice a sum of h/2−1 signs, again 2 mod 4.

With b odd the two full rows have inner product 2 mod 4, impossible. Thus H has no odd permutation.

Every signed lift preserving A has determinant +1 by the Pfaffian identity and nonsingularity of A. As the underlying permutation is even, its sign vector has even weight. Its affine action on the folded cube therefore preserves color. This argument is why a general switching stabilizer result alone does not suffice.

The two color sets have the same number r of H-orbits. For any element of even order a fixed cube vertex would give an even-order automorphism of a tournament, impossible by passing to an involution. For an element of odd order every permutation cycle has odd length. Toggling signs on any one such cycle commutes with its affine cube action and bijects its fixed vertices across colors. Burnside gives equality. Finally a Sylow 2-subgroup of H acts freely on the original N labels by the involution argument, so its order divides N. Transitivity on a color set would require 2^(N−2) dividing |H|, impossible for N≥8.

## 3. Exact dependence, facets and membership algorithm

Lift any real linear combination of deck columns to weights f(A) on individual labeled boards, sharing a type's coefficient equally among its labelings. The induced signed law on children is exchangeable. Its unlabeled weights vanish iff every individual labeled weight vanishes. Deleting any fixed label gives the same law up to reindexing, so this condition says precisely

    f(A) + f(switch_i A) = 0     for every A and i.

Connectedness gives one alternating scalar in each cube. Color preservation proved above makes it descend to isomorphism types; transported consistently to every relabeling, it gives a genuine kernel vector. Passing back to type coordinates multiplies by the labeling counts N!/|Aut(A)|. Each column sums to one, so every dependence is affine. This gives both the dimension and the stated coefficients. The positive and negative barycentres, weighted by labeling counts, coincide.

For any proper face its maximizing columns must omit a column of each sign by that barycentre identity. Conversely omit exactly one of each sign. All remaining 2r−2 columns are affinely independent, and the two omitted ones lie on the same strict side of their hyperplane by the unique signed relation. Thus these and only these are facets for r≥2; each individual column is a vertex (it cannot be a convex combination of the others). Supports of different components are disjoint, so weighting their polytopes is exactly a join. Total dimension is Σ(2r−1)−1 for a nonempty list.

An exchangeable law supported on one odd type could only come from a parent with all deletions isomorphic. But any isomorphism of two deletions of a fixed parent lifts to a permutation preserving the parent itself: it transports their completion pairs, and by color cannot send the parent to the other completion. This would give vertex transitivity, impossible at even order since all outdegrees would equal (N−1)/2. In fact distinct deletion types at a parent are indexed exactly by its vertex orbits. This applies also at N=4 for the conference-parent question.

**Recognition without enumerating every conference class.** For each positive odd type in a proposed law, complete it twice and collect the resulting parent types. All parents with positive weight must be on this list. Compute their deletion vectors, including zero coordinates of the target, and discard any parent producing a forbidden type. Solve the remaining linear equations. In any full component every solution has the form f₀+t h with h the signed labeling-count vector. Nonnegativity is just

    max_{h_i>0} (−f₀ᵢ/h_i) ≤ t ≤ min_{h_i<0} (−f₀ᵢ/h_i).

If a component is incomplete the columns retained are independent, so simply check its unique solution. No optimization over all higher-order tournaments is necessary.

## 4. Small examples and reproducible check

For a conference parent built by adjoining a dominant vertex to Paley on N−1, the triples (|H|, r, number of child types in that component) are (12,1,2) at N=4, (168,2,6) at N=8 and (660,4,22) at N=12. At N=8 the component is a quadrilateral, not a simplex. These are checks of the indicated components only. In counting edges one must count marked deletion orbits, not just pairs of parent types: there can be parallel edges. For example the 6 edge orbits at N=8 occupy only 4 distinct endpoint pairs.

Here is the full JavaScript replay (first output column N). Each permutation preserving the switching class has a unique normalized sign vector with first sign +1. The search extends such signed permutations by one image at a time, then takes the vertex orbits and the orbits of a color-zero vertex with one deletion label. Bit masks here are only for these small examples.

```js
const check = N=>{
let a=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i==j?0:!i?1:!j?-1:Array.from({length:N-2},(_,k)=>(k+1)**2%(N-1)).includes((j-i+N-1)%(N-1))?1:-1));
let aut=[], s=(v,i)=>v>>i&1?-1:1, V=1<<(N-1);
function f(p,t){let i=p.length;if(i==N){aut.push([p,t]);return}for(let x=0;x<N;x++){if(p.includes(x))continue;let d=i?a[p[0]][x]:1;if(p.every((y,j)=>a[y][x]==t[j]*d*a[j][i]))f([...p,x],[...t,d])}}
f([],[]);let parity=z=>z.toString(2).split("1").length%2==0?1:0,lab=Array(V).fill(-1),col=[];
for(let v=0;v<V;v++)if(lab[v]<0){for(let [p,t] of aut){let b=0;for(let i=0;i<N;i++)if(s(v,i)*t[i]<0)b|=1<<p[i];if(b>=V)b^=2*V-1;if(parity(v)!=parity(b))throw Error("color");lab[b]=col.length}col.push(parity(v))}
let seen=new Set(), edges=0;
for(let v=0;v<V;v++)if(!parity(v))for(let i=0;i<N;i++){
 if(seen.has(N*v+i))continue;
 edges++;
 for(let [p,t] of aut){
  let b=0;
  for(let j=0;j<N;j++)if(s(v,j)*t[j]<0)b|=1<<p[j];
  if(b>=V)b^=2*V-1;
  seen.add(N*b+p[i])
 }
}
return [N,aut.length,col.length/2,edges]
};
for (const n of [4,8,12]) console.log(check(n));
```
