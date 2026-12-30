# Non-real Eckardt quintics: the dihedral and affine exceptions close

**Scope.** A rational cubic F in six variables is supplied with five distinct conjugate smooth Eckardt points P_i from a quintic field E. Assume the exact linear stabilizer of F is finite. For all five transitive quintic groups C₅,D₅,F₂₀,A₅,S₅, the nonzero off-diagonal bank always balances. Zero pairs give contained geometric lines; their descent is addressed separately. In the balanced branch of the three solvable groups C₅,D₅,F₂₀ it in fact supplies an E-plane. This does not find a quintic point or force an arbitrary witness to be Eckardt.

Use F(w+sP_i)=F(w)+s q_i(w)+s²L_i(w), q_i=h_iL_i, h_i(P_i)=2. The involutions R_i=I−P_i h_i preserve F. Put B_ij=L_i(P_j); q_i(P_j)=B_ji, so h_ij=h_i(P_j)=B_ji/B_ij when nonzero. A zero B_ij forces B_ji=0 and gives a contained geometric line. If the point stabilizer does not fix j, this observation alone need not give an E-line: in what follows assume **all** off-diagonal entries are nonzero, or that such a line has already descended. In particular, if the group is 2-transitive, a single zero gives every pair zero and the span is totally isotropic by the Eckardt polarization identity below, yielding a rational linear space. For C₅ every pair from a fixed point is E-defined. For D₅, the stabilizer of a label interchanges i+j and i−j: if both polar pairs from i vanish, the two corresponding lines through P_i lie in the quadratic tangent cone of directions, and their sum is not asserted to be contained. The theorem in that D₅ zero branch is only the existence of a geometric line over the splitting field, not E-descent.

## Closed triangles and two phases

Average a positive Hermitian form over the finite group and take unit representatives. The h_ij have modulus one because h_ij h_ji=1. A triangular phase c=h_ij h_jk h_ki is independent of normalization, and tr(R_i R_j R_k)=3−c. It is an algebraic integer, all its Galois conjugates have modulus one, and hence it is a root of unity by Kronecker. Phase −1 forces a dependent triple by the Hermitian Gram minor. In the nonzero-bank branch a line cannot contain four of the points, since four zeros on a cubic line would force that line contained and hence a zero pair. The Galois orbit of a collinear triple has at least five triples by the 5-cycle, and cannot reuse a pair, a contradiction. Therefore no phase is −1.

For A₅ and S₅ an even double transposition swapping two entries of a triangle and the two outside labels inverts its phase but fixes all roots of unity in the splitting field (the commutator contains A₅). Thus the phases equal +1. For C₅ the field is odd-degree Galois and has only ±1 as roots of unity. These extend the real phase argument by the peer's Hermitian trace observation.

For D₅ and F₂₀ use cyclic labels 0,…,4. Translations belong to the commutator, so act trivially on phases. Put u=c(0,1,2), v=c(0,1,3); the ten triangle phases in ordered increasing orientation are determined by these and inverses. Rephase the five unit vectors so h_0j=1. In the remaining upper triangle (12,13,14,23,24,34) the entries are (u,v,u,v,v,u), by translating the named triples. The double Gram minor on 0123 is
```
det = −7 + 8(Re u+Re v) −4 Re u Re v.
```
For example the single and double transpositions together with the identity give −5; the length-three cycles give 8(Re u+Re v), and length-four cycles subtract 2+4 Re u Re v.

**F₂₀.** The multiplier i↦2i sends u↦v↦u⁻¹. Thus its square inverts u. The phases lie in the cyclic quartic fixed field of the translations. Orders with φ(m) dividing 4 are 1,2,3,4,5,6,8,10,12. Orders 8 and 12 have noncyclic cyclotomic Galois group; for 3,4,6 a cyclotomic automorphism squares to the identity and cannot invert a primitive phase. Order 2 is excluded above. If order is 5 or 10, the multiplier acts with exponent 2 or 3 modulo 5, or 3 or 7 modulo 10, respectively. The pair of real parts has product −1/4 and sum respectively −1/2 or +1/2 (the two real cyclotomic embeddings). The minor is respectively −10 or −2. Hence u=v=1.

**D₅.** The phases lie in a quadratic field, so their possible orders are 1,2,3,4,6. The cubic adds a constraint not read by the Gram alone. With the h_0i=1 gauge let b_i=B_0i=B_i0. Polarizing q_i=h_iL_i and comparing the first two entries of the triple (0,i,j) gives
```
B_ij=b_j+(1-h_ij)b_i,
(h_ij²−h_ij+1)(b_j−h_ij b_i)=0.
```
If neither u nor v has order 6, this makes h_ij=b_j/b_i on the complete 1…4 bank; its triangles 123 and 124 give u=v=1. If both have order 6, the full double Gram determinant is −9 in all four sign choices (replay below). If exactly one has order 6, interchange the two phase types by relabeling i↦2i if needed. Say v is primitive sixth and Re v=1/2. The four-minor is −3+6 Re u, which forces u=1 among the remaining orders. The three u-edges form a path, so b_1=⋯=b_4=b≠0. On triangle 123 the polarized expression with anchor 1 is 2b, while anchor 3 gives 2v⁻¹(1+v)b=2(1+v⁻¹)b, impossible. This removes the last order-six loophole.

## From balance to a solvable-quintic plane

Return to the original equivariant vectors. Balance means h_ij=w_j/w_i; choose the w_i conjugate by descending the one-dimensional solution line in the étale permutation space. With x_i=P_i/w_i the new h_ij are all 1 off diagonal. Hermitian normalization then gives the positive definite Gram matrix with diagonal 1 and off-diagonal 1/2, so the five axes are independent. For the x_i the cross-bank is symmetric. Polarization q_i=h_iL_i on each triangle forces all three edge values equal, and then all ten share one rational nonzero b. In coordinates z_i on these axes, the restriction is
```
F = (b/3) [(Σ z_i)^3−Σ z_i³],
```
since B was defined using L_i=3T(P_i,P_i,·). At a marked label, preserve the two opposite pairs of the other four in the cyclic affine chart. Its stabilizer preserves that matching for C₅,D₅,F₂₀. The subspace with arbitrary marked coordinate and opposite values on each pair is therefore a **three-dimensional E-vector subspace** on which F vanishes identically. It yields an E-plane and, in particular, a supplied E-line for the existing reviewed converter. For A₅/S₅ the same construction gives geometric planes but does not select a matching over E. No unrestricted solubility claim follows.

### Exact replay of the last determinant

```js
const z=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
function det(u,v){
  const h=[[0,0,0,0,0],[0,0,u,v,u],[0,-u,0,v,v],
    [0,-v,-v,0,u],[0,-u,-v,-u,0]];
  const out=[0,0];
  function go(p){
    if(p.length===5){
      let e=0,w=1;
      for(let i=0;i<5;i++){
        e+=h[i][p[i]]; if(i===p[i])w*=2;
        for(let j=0;j<i;j++)if(p[j]>p[i])w=-w;
      }
      const [a,b]=z[(e%6+6)%6];out[0]+=w*a;out[1]+=w*b;
      return;
    }
    for(let j=0;j<5;j++)if(!p.includes(j))go([...p,j]);
  }
  go([]);return out;
}
for(const u of [-1,1])for(const v of [-1,1]){
 const [a,b]=det(u,v);if(a!==-9||b!==0)throw Error("determinant");
}
```

Archive lenses: [Farey Gram-owner covariance](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2596-modular-free-factor-farey-gram-owner-cocycle.md) keeps the named Gram block, [integral cyclotomic orbit marks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/kaczynski_torsion_frobenius_fixed_orbits_minimal_marked_cyclotomic_lift_20261211.md) keep the exact torsion order, and [flat Householder pair gap](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nemenyi_marcus_de_oliveira_flat_householder_sharp_pair_gap_20261212.md) warns that a pairwise unitary test can miss the next determinant. The new gate uses the peer's Hermitian trace observation, then checks the actual cyclic phase bank and polarized cubic at the surviving phases.
