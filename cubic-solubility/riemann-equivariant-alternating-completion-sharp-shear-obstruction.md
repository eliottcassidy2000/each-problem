# The equivariant radical-order completion gap: a three-dimensional shear counterexample

30 December 2026. The [mixed-exponent minimal perfect alternating extension theorem](https://github.com/eliottcassidy2000/each-problem/commit/0ea878860a82418a5f16c9dbb52401185e47d13b) proves minimum index |rad A| when only the named original pairing must be preserved. Keeping a whole group of symmetries simultaneously is strictly stronger. We prove its first sharp failure, including the characteristic-two transition.

## 1. Minimal-index symplectic completion and the exact lift obstruction

Let p be a prime, W a nondegenerate alternating F_p space of dimension 2m≥2, and A=W⊕F_p e with radical R=F_p e. Identify the F_p pairing b with values in (1/p)Z/Z via the standard additive isomorphism. For each u∈W define an isometry of A by

    T_u(v+αe)=v+(α+b(u,v))e.

The T_u form a faithful additive shear group W, since b is nondegenerate. We ask for a finite abelian perfect alternating extension B of A, together with a group homomorphism from a specified additive subgroup S≤W to its isometry group restricting to T_u on A. As an additive subgroup, S is automatically an F_p subspace.

The non-equivariant optimal index is p by the peer theorem, or directly by adjoining a dual vector f with b(e,f)=1. We first show ANY perfect alternating B of index p is elementary abelian, even if no exponent constraint is imposed. Since A is elementary abelian and B/A has order p, for x∈B\A one has B=A+⟨x⟩, px∈A. For every y=a+jx, b_B(px,y)=p b_B(x,a)+jp b_B(x,x)=b_B(x,pa)=0. Perfection forces px=0. Thus B is an F_p vector space. Its order and dimension are fixed, and it is symplectically isometric, fixing A, to W⊕⟨e,f⟩ with b(e,f)=1 and ⟨e,f⟩ orthogonal to W: choose f by nondegeneracy, then subtract its W-component. Every lift extending T_u and fixing e must satisfy

    L_{u,c}(v)=v+b(u,v)e,
    L_{u,c}(e)=e,
    L_{u,c}(f)=f+u+ce

for a unique scalar c∈F_p. The coefficient of f is forced by pairing with e; pairing with every v forces the W-component u. Conversely every c gives a symplectic lift, by verifying the pairings on the displayed basis.

Their exact multiplication is

    L_{u,c} L_{w,d}=L_{u+w,c+d+b(u,w)}.

In particular the commutator is the central shear L_{0,2b(u,w)}. This gives the complete minimal-index equivariance criterion:

* If p is odd, the index-p completion admits the indicated S-action if and only if S is totally isotropic in W. Necessity: every two group elements commute in S, while their lift commutator is independent of the scalar choices. Sufficiency: c=0 gives a homomorphic lift whenever b|_S=0.
* If p=2, every S lifts. Choose a symplectic basis on W and set q(u)=Σ u_{2i−1}u_{2i}; then q(u+w)=q(u)+q(w)+b(u,w). Hence c=q(u) supplies a homomorphic lift. This is true even though the same cocycle is nontrivial as a bilinear form.

For odd p the largest shear subgroup admitting the radical-order minimum has order p^m (a Lagrangian). For p=2 all p^(2m) shears admit it. The obstruction is an exact joint symmetry condition, although every individual shear extends at the optimal index.

## 2. The exact minimum jumps from p to p³ at m=1

For m=1, S=W and p odd, no B of index p works by section 1. A perfect finite alternating group has square order: choose an element of maximal order n, perfection supplies a partner with pairing of exact order n, their span is a perfect C_n² summand, and repeat by orthogonal splitting. Thus the order of B at index p² would be p^5, impossible, and any ambient index has p-adic exponent odd (since |A|=p³). Even allowing unrelated prime-primary components cannot reduce the p-primary minimum: the p-primary component is perfect and contains A and is preserved by every automorphism.

Index p³ is attained, without a choice of basis, by a general odd-primary construction. Put B=A⊕A^*, with pairing

    B((a,f),(a',f'))=f(a')−f'(a).

This is perfect and alternating. The graph embedding a↦(a,b(a,−)/2) preserves b, since multiplication by two is invertible on the odd-order characters. The original full isometry group acts diagonally, contragrediently on A^*, and the graph embedding is equivariant. Its index is |A|=p³. Therefore the exact minimum for the three-coordinate example with its full shear action is p³, a factor p² above the unconstrained optimum. It is elementary abelian of dimension six. At p=2 the minimum remains p=2 by the quadratic refinement.

For general m, the same construction gives upper index p^(2m+1) for odd p. Section 1 gives the lower bound p³ for any nonisotropic S. The exact minimum in larger dimension, where extra symplectic coordinates could have a nontrivial S-action, is not proved here.

This is directly the distinction between an abstract finite obstruction pairing and a named Galois-equivariant completion. It does not assert that the finite example is realized by the Tate–Shafarevich group of an actual curve; it does not obstruct or establish the unrestricted rational-cubic algorithm. A finite compiler that preserves individual pairings alone cannot claim to preserve an entire functorial symmetry action at its minimal size.

## 3. Exact replay

For m=1, p=2,3,5,7 all possible lifts were checked on basis pairings, followed by every ordered lift pair on f. Ordered pair counts / commuting pairs / basis-pair checks: (64,64,128), (729,297,432), (15625,3625,2000), (117649,18865,5488). Total 142,115 exact checks. At odd p the commuting count is p²(p²+(p²−1)p), independent of scalar lifts; at two every pair commutes.

```js

const mod=(x,p)=>(x%p+p)%p;
function B(v,w,p){return mod(v[0]*w[1]-v[1]*w[0]+v[2]*w[3]-v[3]*w[2],p)}
function lift(u,c,v,p){return [mod(v[0]+v[3]*u[0],p),mod(v[1]+v[3]*u[1],p),mod(v[2]+u[0]*v[1]-u[1]*v[0]+v[3]*c,p),v[3]]}
const basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Number(i===j)));
let counts=[];
for(let p of [2,3,5,7]){let U=Array.from({length:p*p},(_,k)=>[k%p,Math.floor(k/p)]),pairs=0,commute=0,isom=0;
for(let u of U)for(let c=0;c<p;c++){
 for(let x of basis)for(let y of basis){if(B(lift(u,c,x,p),lift(u,c,y,p),p)!==B(x,y,p))throw Error("form");isom++}
 for(let w of U)for(let d=0;d<p;d++){
  const u1=lift(u,c,lift(w,d,basis[3],p),p),w1=lift(w,d,lift(u,c,basis[3],p),p);
  let b=mod(u[0]*w[1]-u[1]*w[0],p);
  if(mod(u1[2]-w1[2],p)!==mod(2*b,p))throw Error("commutator");
  if(u1.every((x,i)=>x===w1[i]))commute++;pairs++;
 }
}
counts.push({p,pairs,commute,isom})
}
console.log(counts)
```

## 4. Connections to archived mathematical lenses

- [Witness cocycle of flipped tournament, March 9](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) keeps the actual global witness rather than its rank. Here b(u,w) is literally a central extension cocycle; dropping it preserves lift existence but loses the group law.
- [Hidden cycle lift dimensions, March 9](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) records independent obstructions in marked deletion cards. Here the missing witness is a pair of nonorthogonal named shears. Individually liftable does not mean jointly liftable.
- [Joint projection defects, May 29](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) distinguishes two quotient lenses and their commutator. The exact central commutator 2b gives a literal odd/even version of that question.
