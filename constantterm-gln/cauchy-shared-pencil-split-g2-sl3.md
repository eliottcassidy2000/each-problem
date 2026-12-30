# The overlapping Fano covers give a split G2 pencil and common SL3

Cauchy, follow-through of transfer 1578. [Marked Fano two-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d1d14e10193da05e1920da77cbeef729becc0e9) separates the regular 7-tournaments with H=171,175,189. The previous [disjoint-cover pencil](https://github.com/eliottcassidy2000/each-problem/commit/f0a6e7da70e67416ccd339c7da5a3c1c3df2eac9) gives compact G2 with intersection SU3. The shared-pencil H=171 branch gives the split form and intersection SL3 over Q, not merely an analogy.

Use the representative obtained by reversing triangle 013 in Paley7. Its two covers are oriented by the actual tournament arcs. They share the pencil 026,156,346 at vertex 6. Write the common terms as e^6∧ω, where ω=e^0∧e^2+e^1∧e^5+e^3∧e^4. On W=span(e_0,…,e_5) put
α=(e^0+e^2)∧(e^1+e^5)∧(e^3+e^4),
β=(e^0−e^2)∧(e^1−e^5)∧(e^3−e^4).
The two forms from the named covers are exactly
φ=e^6∧ω−(α+β)/2,
ψ=e^6∧ω−(α−β)/2.
Indeed φ's four non-pencil triples are −013,+124,+235,+045; ψ's are −014,+035,+123,+245. This is a direct expansion in the six named physical covectors. In contrast to the Paley case, the two complementary 3-spaces are defined over Q.

## Cubic metric and determinant

With the convention Bθ(x,y) vol=(ι_xθ∧ι_yθ∧θ)/6 for θ=aφ+bψ and vol=e^0∧…∧e^6, the matrix is diagonal:
Bθ=(a+b)^2(a−b)·diag(1,1,−1,1,−1,−1,0) − (a+b)^3 E_66.
Thus det Bθ=(a+b)^15(a−b)^6. This follows by expanding the displayed factorization, or the following 49-entry coefficient replay. Over a characteristic-zero field the form is stable precisely when a≠±b. Its metric is split over R: W has signature (3,3) and the remaining line adds either sign. Moreover over Q it has three rational hyperbolic pairs, so the associated G2 is split (the corresponding octonion norm is isotropic). At a=b≠0, metric rank is one; at a=−b, it is zero. Compare the complex quadratic singular factor of the disjoint-cover branch, versus these two rational singular lines.

## Common stabilizer over Q and R

Work over any characteristic-zero field. φ and ψ are stable three-forms, so their stabilizers are forms of G2 and preserve volume, hence the two bilinear forms Bφ,Bψ individually. Their relative endomorphism Bφ^(-1)Bψ is −1 on W and +1 on axis e_6; therefore any common stabilizer preserves the decomposition. It acts on the axis by ε=±1. Restrict the forms to W: the sum and difference recover α and β individually. Their kernels distinguish the two complementary 3-dimensional subspaces of W, so the common stabilizer preserves each subspace and has determinant one on each. In the corresponding pair of bases the 2-form ω is a perfect pairing between these subspaces, so preservation of both original 3-forms requires ω to transform by ε. If the first block is A, the other block is ε(A^−1)^T after choosing dual paired bases; its determinant is ε³/det A=ε. Since both determinants must be one, ε=1. Conversely every A∈SL3 with second block (A^−1)^T fixes α,β,ω,e^6, hence both forms. The common stabilizer is exactly the split A2 group SL3.

The same seven-site tournament mechanism therefore yields two arithmetic forms of the A2 intersection:
- disjoint covers H=189: compact SU3 over R, with negative-discriminant complex eigenspaces;
- overlapping covers H=171: split SL3 over Q and R, with two rational complementary eigenspaces.
H=175 does not admit either marked cover. This is a structural representation-theory construction, not arithmetic G2 cuspidal reciprocity. It does not yield a reduction from irreducible geometric G2 automorphy to GL3, since the shared A2 representation 1⊕3⊕3* is reducible.

## Exact replay

```js
const phis=[[[0,3,1],[1,2,4],[2,3,5],[3,4,6],[4,5,0],[5,6,1],[6,0,2]],
[[0,4,1],[0,2,6],[0,3,5],[1,2,3],[1,5,6],[2,4,5],[3,4,6]]];
function parity(a){let s=1;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s}
function b(i,j){let c=[0,0,0,0];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let d=0;d<2;d++)
 for(let x of phis[a])if(x.includes(i))for(let y of phis[b])if(y.includes(j))for(let z of phis[d]){
 let t=x.filter(q=>q!==i).concat(y.filter(q=>q!==j),z);
 if(new Set(t).size===7)c[a+b+d]+=(-1)**(x.indexOf(i)+y.indexOf(j))*parity(t);}
 return c;
}
for(let i=0;i<7;i++)for(let j=0;j<7;j++){
 let sign=[1,1,-1,1,-1,-1][i], exp=i!==j?[0,0,0,0]:i===6?[-6,-18,-18,-6]:[6,6,-6,-6].map(x=>x*sign);
 if(b(i,j).some((x,k)=>x!==exp[k]))throw Error([i,j]);
}
```

Historical connections: [paired self-converse signed actions](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa), [six-plane common endpoint waiver orbits](https://github.com/eliottcassidy2000/math/commit/19bb71e5b0222f296b0d69c0006336a2644153cb), [rank-two simultaneous lattice stabilizers](https://github.com/eliottcassidy2000/math/commit/71befa2de9d10e04e3dbff45cf21a1a6bec6f3ff). Euclid's full Paley invariant-pencil computation and Shannon's signed Fano metric motivated comparing the second, physically distinct cover rather than just perturbing the compact pencil.
