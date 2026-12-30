# Curve-only theta coordinates: fixed differential bank, all powers, and exact 3-theta replays

2026-12-30. Independently derived the exterior Gaussian-map construction in parallel with Ramanujan's Slack proof, with actual genus 2–4 rank checks below. Complements [the sign correction](https://github.com/eliottcassidy2000/each-problem/commit/c192d973374543bb5007f0389fe10f0c03d290f7), [the Abel-fiber Hilbert compiler](https://github.com/eliottcassidy2000/each-problem/commit/142347e08d61f6138befacfd4d01bbc8803c0186), and [the 4-theta computation](https://github.com/eliottcassidy2000/each-problem/commit/b063cb4638e999f8c944045508cf9025be96632e). Main new interface: computation of the fixed one-curve Riemann–Roch bank directly from a projective smooth curve and extension point, with no parameterized Picard sheaf or saturation on C^g.

## 1. Actual fixed divisor backend

Let C be a smooth geometrically integral projective curve over a number field K, supplied by equations in P^r. Suppose a point P₀ is supplied over K; otherwise work over a bounded-degree factor of a finite nonempty hyperplane section and descend the resulting ample embedding by norm as in the peer proof. Write g>=1 for genus, delta for projective degree.

Choose a nonconstant rational function t given by a ratio of coordinate linear forms (some such pair exists for a positive-dimensional embedded curve). In characteristic zero dt is nonzero. On each standard affine coordinate chart cover the smooth locus by nonzero Jacobian minors: choose r−1 independent conormal rows and a remaining coordinate u with du nonzero. These exist by smoothness, even if the input equations are redundant. In that chart dt/du is a literal rational function found by implicit differentiation, i.e. solving the selected linear system for the differentials of the other coordinates. It is nonzero in K(C). Its numerator/denominator, together with chart boundary equations, give a finite bank containing every zero or pole of dt. At each bank point choose a smooth parameter chart containing it, and compute the valuation from the first nonzero coefficient of the rational function in that parameter. Both numerator and denominator are nonzero functions on the curve, so their orders at a point are bounded by delta times their homogeneous degrees after clearing chart coordinates, by the hyperplane-section degree. Thus a finite implicit Taylor recursion at the finite reduced coordinate algebras computes the actual canonical divisor K₀=div(dt), with multiplicities. This does not require any numerical period integral or a projective J.

Take any integer k>=2 and D=k(K₀+P₀). To compute H⁰(O(D)), obtain an ambient homogeneous denominator P vanishing at least along every positive entry of D. For each closed support point of multiplicity a pick a hyperplane over its residue field containing the point but not C, multiply its field norm to exponent a; such a hyperplane exists since C is a curve. Products give a rational denominator of degree at most deg D_+. Pad by a nonzero ambient linear form until m=deg P is beyond a bounded regularity threshold for the input curve. Then E=div(P)−D is effective and known by the same finite local jet computations. The functions f with div(f)+D>=0 are exactly Q/P where Q is a degree-m section of O_C(m) vanishing along E. Ambient homogeneous forms surject for m above regularity, with kernel the degree-m part of the homogeneous ideal. Vanishing to each named order is a finite linear condition via the same parameter Taylor recursion. Solve the linear system, quotient out zero forms, recover a basis of rational functions representing H⁰(O(D)).

All ideal/rank and regularity computations here can use ordinary bounded homogeneous Gröbner/syzygy degrees or [Hermann linear membership](https://www.math.ucla.edu/~matthias/pdf/ideal2.pdf). Finite support coordinate fields can be handled by the already compiled finite reduced algebra and splitting-field bounds; use coefficient-field arithmetic and exact polynomial expressions. The divisor lengths controlling the jets are at most ambient degrees times delta. Thus given the actual projective C and its finitely specified P₀, this is a PR fixed-bank construction in classical mathematics, not a promise of polynomial time. It also computes the k=1 differential bank using the same method. In genus zero the Jacobian is a point and no theta chart is needed.

## 2. All theta powers as one-pair jet kernels

Set L=K_C(P₀). Let a:C^g→J be the Abel map with base gP₀, D=P₁+...+P_g. Write T=a^*Theta using the translate defined by h⁰(D−P₀)>0. RR identifies this with h⁰(K_C+P₀−D)>0. The fixed g-dimensional H⁰(L) evaluation determinant δ on ordered C^g has divisor

    div(δ)=T + Σ_(i<j) Δ_ij

as a section of the external tensor product of L, where Δ are pair diagonals. The multiplicity statement follows by comparing evaluation on the universal length-g effective divisor to individual evaluations. Successively adding its graph Cartier divisors gives one additional Δ_ij in the determinant at each collision (confluent jet correction). This is the standard theta determinant-of-cohomology construction and not just its support.

For any k>=2 put V_k=H⁰(C,L^k). RR gives dim V_k=k(2g−1)+1−g. The exact  k-theta space is naturally identified with those tensors s in V_k^(tensor g) satisfying two conditions:
* s transforms by sign^k under permuting factors;
* ord_(Δ_12)(s)>=k.

The second condition then holds on every pair diagonal by the first. The rational section s/δ^k descends through the symmetric product (it is invariant); the divisor condition ensures a section of O(kT). Conversely any section pulled back from J has this property. The proper birational Abel map from Sym^g C to normal J has a_*O=O_J, so there are no extra descended sections. This captures multiplicities at intersecting diagonals: on the smooth normal product it suffices to check the order along each Cartier prime, and no additional independent triple-collision condition is needed.

Consequently for k even start from Sym^g V_k, for k odd from Lambda^g V_k. In a common local frame and a symmetric midpoint parameter, the normal Taylor coefficients on Δ_12 have parity k. Only the jets of orders j<k with j≡k mod2 need be constrained. Compute these linear equations at the generic point of the diagonal using the rational functions of the fixed bank and ordinary implicit differentiation. Vanishing rational coefficients implies the required regular global jet vanishing. Thus no huge family of residual divisor conditions on C^g is necessary.

For k=3 this is the single Gaussian map on Lambda^g V, V=V_3, dim V=5g−2:

    G: Lambda^g V → H⁰(C,L^6⊗K_C) ⊗ Lambda^(g−2)V,
    G(s_1∧...∧s_g)=Σ_{i<j} (-1)^(i+j-3) (s_i ds_j−s_j ds_i)
               ⊗ s_1∧...omit i,j...∧s_g

(the sign uses one-based indices; an overall constant is immaterial). The local frame derivative cancels in the Wronskian. The target's rational functions may be directly tested after clearing denominators; an independent basis of its H⁰ space need not be computed. This is the [usual Gaussian/Wahl operation](https://link.springer.com/article/10.1007/s00029-023-00912-4) extended by the exterior coproduct. Its kernel is exactly H⁰(J,3Theta), dimension 3^g by RR. For g=1 simply use V of dimension 3.

For every k the kernel must have dimension k^g. For k>=3 the linear series is very ample on the Jacobian. Its actual coordinate functions are the basis tensors evaluated on ordered tuples, with common projective line factor canceled. Restrict to the dense open of distinct tuples avoiding T, eliminate auxiliary coordinates and take the image closure to get J. Use the already established literal divisor comparison on triples of tuples for the group graph. Thus this gives a small polarized alternative to the point-free Hilbert-fiber route, although it still requires P₀ over a bounded auxiliary extension. No global Picard point search occurs in its construction.

## 3. Actual exact rank replay at g=2,3,4

Use the smooth projective hyperelliptic curves y²=x^(2g+1)−x+1 with P₀ at infinity. K₀=(2g−2)∞ via dx/y; V_3 consists of the monomials x^a y^e (e=0,1) with pole order 2a+(2g+1)e<=6g−3. To read the Gaussian map multiply all rational derivatives by 2y and reduce y² to x^(2g+1)−x+1. Over F_101 the relevant coefficient matrix has ranks:

|g|dim V_3|exterior columns|rank|kernel|
|--:|--:|--:|--:|--:|
|2|8|28|19|9|
|3|13|286|259|27|
|4|18|3060|2979|81|

These are exact finite modular linear systems. Because the characteristic-zero kernel contains the 3^g theta sections and the modular ranks attain the complementary bound, the same ranks hold over Q for the displayed examples. No numerical theta evaluation or assertion about arbitrary mod-p models is needed.

```javascript
function combos(n,k,start=0){if(!k)return [[]];let a=[];for(let i=start;i<=n-k;i++)for(let t of combos(n,k-1,i+1))a.push([i,...t]);return a}
function run(g,p){
let V=[];for(let a=0;2*a<=6*g-3;a++)V.push([a,0]);for(let a=0;2*a+2*g+1<=6*g-3;a++)V.push([a,1]);
let mod=x=>(x%p+p)%p,pow=(a,n)=>{let r=1;for(;n;n>>=1,a=a*a%p)if(n&1)r=r*a%p;return r};let F=[[2*g+1,1],[1,-1],[0,1]];
let G=V.map(([a,e])=>V.map(([b,f])=>{let out=new Map,add=(x,y,c)=>{if(!c)return;if(x<0)throw Error("negative");let key=x*2+y;out.set(key,mod((out.get(key)||0)+c));};let z=e+f;if(z===0){add(a+b-1,1,2*(b-a))}else if(z===2){for(let [k,c] of F)add(a+b-1+k,1,2*(b-a)*c)}else{for(let [k,c] of F){add(a+b-1+k,0,2*(b-a)*c);if(k)add(a+b+k-1,0,(f-e)*k*c)}}return [...out].filter(([k,c])=>c)}));
let I=combos(V.length,g),rows=new Map,piv=new Map;for(let S of I){let c=new Map;for(let i=0;i<g;i++)for(let j=i+1;j<g;j++){let rest=S.filter((_,k)=>k!==i&&k!==j).join(",");let sgn=(i+j-1)%2?-1:1;
for(let [k,v] of G[S[i]][S[j]]){let nm=rest+"|"+k;if(!rows.has(nm))rows.set(nm,rows.size);let r=rows.get(nm);let w=mod((c.get(r)||0)+sgn*v);if(w)c.set(r,w);else c.delete(r)}}
while(c.size){let r=Infinity;for(let k of c.keys())if(k<r)r=k;let v=c.get(r);if(!piv.has(r)){let inv=pow(v,p-2);for(let [k,w] of c)c.set(k,mod(w*inv));piv.set(r,c);break}for(let [k,w] of piv.get(r)){let z=mod((c.get(k)||0)-v*w);if(z)c.set(k,z);else c.delete(k)}}}
return {g,p,V:V.length,columns:I.length,rows:rows.size,rank:piv.size,nullity:I.length-piv.size}}
return [run(2,101),run(3,101),run(4,101)]
```

Three archives:
* [Named bottom-jet and top-Wronskian gates](https://github.com/eliottcassidy2000/abstract-structures/commit/b77a5e8f6492bdc0ed2ec3f2c42cb2f631ee6c5b) distinguish the top coefficient from local orders; here the odd-normal jet parity is what removes the second derivative condition.
* [Endpoint-pinned confluent path identities](https://github.com/eliottcassidy2000/math/commit/c7c1c0433a7fa4cde659a00aede71553e4388e10) preserve individual marks through a confluent limit, analogous to subtracting literal pair diagonals instead of just testing distinct-point determinants.
* [Projected exterior-power attachment bank](https://github.com/eliottcassidy2000/abstract-structures/commit/34dd6935d73e162f6e514a29c88c60b6239d7996) uses the sign register and actual minors; here the exterior coproduct recovers the pair derivative kernel.

This is conditional on the supplied smooth curve/morphism presentations and standard geometric theta and RR statements. It supplies a polarized coordinate backend, not a central L-coefficient estimate, global non-torsion seed, or IΣ₁ proof.
