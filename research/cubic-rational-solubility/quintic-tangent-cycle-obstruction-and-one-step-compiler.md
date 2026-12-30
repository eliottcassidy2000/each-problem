# Quintic tangent reflection: a cycle obstruction and a one-step compiler

Let F(v)=T(v,v,v) be a rational cubic in six variables, E/Q quintic with 2-transitive Galois group on its embeddings, and P_i the distinct conjugates of a nonzero vector P∈E⁶ with F(P)=0. Write B_ij=T(P_i,P_i,P_j).

## One new zero forces five-site cycle balance

For a rational common tangent center R with A=F(R)≠0 put t_i=−3T(R,R,P_i)/A. Either all t_i vanish, giving the trivial operation, or all are nonzero. In the latter case x_i=P_i/t_i and y_i=x_i+R satisfy T(x_i,x_i,R)=0, T(x_i,R,R)=−A/3 and
```
T(y_i,y_i,y_j)=T(x_i,x_i,x_j)+2T(x_i,R,x_j).
```
The update is symmetric. By 2-transitivity one off-diagonal zero after the reflection implies all off-diagonal entries vanish. Therefore t_j B_ij=t_i B_ji for all i≠j. If the original bank has no off-diagonal zeros, any unequal forward/backward triangle products rule out every common center with A≠0. This is a one-step obstruction; the next normalization can change the cycle ratios.

## Full-span compiler

Assume the rational span W descended from the P_i has dimension five and the original bank is nonzero off the diagonal. If all triangle balances pass, the equations w_j B_ij=w_i B_ji have a one-dimensional nonzero solution space. This line is stable under the semilinear Galois permutation action and descends to a rational line in the algebra E. Obtain weights w_i conjugate to w∈E by solving in an E basis, and rescale x_i=P_i/w_i. For a successful reflection the bank t_i is a common rational multiple of w_i, since both are conjugate and span the same line. Absorb this scalar into the rational translation U. The exact test is
```
T(x_i,x_i,U)=0,       2T(x_i,x_j,U)=−T(x_i,x_i,x_j)  (i≠j)
3T(x_i,U,U)+F(U)=0    for every i,     F(U)≠0.
```
Necessity follows from the expansion. Conversely with center R=U these equations give reflection coefficient one and a zero off-diagonal bank. Descend the linear equations by expanding in a fixed algebraic basis. If the linear system is inconsistent there is no such center. Its direction space is K={v:T(v,W,W)=0}. If K∩W has a nonzero rational vector, that vector is already a rational zero of F. Otherwise dim K≤1 because W has codimension one. The remaining search is a point test or common univariate cubic equations with a cubic inequation, decidable by bounded rational-root enumeration. If the equations all vanish identically, four distinct trials suffice for the inequation. Fixed-degree splitting-field construction (degree ≤120), exact linear algebra, and this final search are primitive recursive. This finds a rational point or decides the specified one-step zero gate. Passing that gate need not itself give a rational point.

## A nontrivial movable-center example with no repair

Take a⁵−a−1=0, P(a)=(1,a,a²,a³,a⁴,0), and
```
F=X₀(X₀X₂−X₁²)+X₁(X₀X₄−X₂²)+X₅³.
```
The quintic is irreducible mod 3. Mod 2 the distinct irreducible factors are (x²+x+1)(x³+x²+1). Frobenius gives a permutation of type (2,3), whose cube is a transposition. Transitivity and Cauchy give a 5-cycle, whose conjugates of the transposition generate S₅ (the corresponding edge graph is connected). The five P_i are smooth since ∂₄F(P)=a≠0, and span a hyperplane by Vandermonde. The common-center space is R₀=R₂=0, R₄=2R₁, by the independence in E of a²+a+1, a and 1−2a³. In particular R=(0,1,0,0,2,1) has F(R)=1 and all t_i=−1.

Direct differentiation gives 3B(a,b)=(a−b)²[1+a(a+b)²]. The two triangle products of the bracket factors at the simple roots 54,83,98 modulo 163 are 92 and 7. Simple lifting puts those three roots together in a p-adic realization of the splitting field, so the different reductions certify unequal characteristic-zero products. The square factors are common and nonzero. Thus even a movable center cannot make a new off-diagonal zero in one reflection here. The example does have rational points. It falsifies the repair rule, not cubic solubility.

```js
const mod=(x,p)=>(x%p+p)%p;
for(let d=1;d<=2;d++)for(let n=0;n<3**d;n++){
 const h=Array.from({length:d},(_,j)=>Math.floor(n/3**j)%3).concat(1);
 const f=[2,2,0,0,0,1];
 for(let j=5;j>=d;j--){
  const c=f[j];for(let k=0;k<=d;k++)f[j-d+k]=mod(f[j-d+k]-c*h[k],3);
 }
 if(f.slice(0,d).every(v=>v===0))throw Error("irreducibility");
}
const p=163,[a,b,c]=[54,83,98];
for(const u of [a,b,c]){
 if(mod(u**5-u-1,p)!==0||mod(5*u**4-1,p)===0)throw Error("root");
}
const z=(u,v)=>mod(1+u*(u+v)**2,p);
const cyc=(u,v,w)=>mod(z(u,v)*z(v,w)*z(w,u),p);
if(cyc(a,b,c)!==92||cyc(a,c,b)!==7)throw Error("triangle");
```

The [common-mark atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinguishes coherence from separately available local witnesses. The [Petersen polar reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d217c4a44d2f87dd83294d6859482630ad1357) supplies a different five-site seed format; the two directed polar evaluations must still be kept. Archive lenses: [literal-square Collatz chord diagrams](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_maximal_cancellation_flats_chord_graph_20261210.md) distinguish edge cancellation from cycle data; [two-row wired polarization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/moonshine-wired-polarization-treewidth-two-subset-sum.md) retains shared weights; [vertex-insertion transition curvature](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_vertex_insertion_transition_curvature_thm2602.py) distinguishes local marginals from a composable return. No multistep termination, index-one descent or unrestricted primitive-recursive cubic algorithm follows.
