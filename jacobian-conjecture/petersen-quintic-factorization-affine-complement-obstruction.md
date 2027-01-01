# The three-root Keller mechanism does not extend to the Petersen ten-sheet split

**Theorem.** Work over C. Let X=P²×P³ parametrize a binary quadratic f and a binary cubic g up to their respective scalars. The factorization map π:X→P⁵ sends (f,g)↦fg. Let R be the resultant divisor (a common root), and H ANY hyperplane of P⁵. Then
```
U_H = (P²×P³) \ ( R ∪ π^(-1)(H) )
```
is **never isomorphic to affine five-space**. This excludes the whole 2+3 multiplication chart, not merely a generic hyperplane or a fixed choice. Together with a simple divisor obstruction below, it isolates the difference between the actual 1+2 factorization counterexample and the next 2+3 Petersen chart. It does not prove the complex planar Jacobian conjecture and does not exclude other constructions of counterexamples in dimension five (which do exist).

## 1. Actual source and literal Moore graph

We read van Dobben de Bruyn, [Divisors in projective bundles over the projective line whose complement is affine space, Appendix A, Theorems A.2 and A.8](https://arxiv.org/html/2608.27341v1), and Gao, [Counterexamples to the Jacobian conjecture in dimensions greater than two, §§3–4](https://arxiv.org/html/2608.00222v1). The former proves the 1+2 split with an appropriate tangent hyperplane produces an affine three-space; the latter gives a distinct tangent-sweep framework and higher-dimensional counterexamples. For the independently checkable explicit Alpöge–Fable map, see [the pinned cubic reduction derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md). Independent sparse integer-polynomial expansion of its 3×3 derivative gives determinant −2, and the three displayed rational arguments give exactly the same image (−1/4,0,0). Thus complex Keller counterexamples really occur in dimension three and above; the characteristic-zero planar constant-determinant assertion is a separate open problem.

The projective map in this note is the addition map Sym^a(P¹)×Sym^b(P¹)→Sym^(a+b)(P¹). Since a squarefree binary form has distinct marked roots, a generic sheet is exactly a choice of a roots for the first factor. The generic monodromy permutes the roots; two sheets have a disjointness contact if their chosen a-subsets are disjoint. At a=1,b=2 the contact graph is K3, a 2-regular diameter-one Moore graph. At a=2,b=3 the sheets are the ten 2-subsets of five roots; the contact graph is KG(5,2), the Petersen graph (3-regular diameter two, girth five). This is an actual 3→5 root transition and degree 2→3 Moore transition. The diameter is different on the first rung; this is not an identification of K3 with C5. The generic ten-sheet incidence alone does not produce an affine source.

## 2. All unordered factor banks: Picard and unit obstruction

For positive sizes a_1,...,a_k, n=Σa_i, the product map X=Π P^(a_i)→P^n is finite, of generic degree n!/Πa_i!. Its ramification support is exactly the union of the pairwise resultant divisors R_ij. At a tuple of pairwise coprime factors, the differential of multiplication has no kernel on the product tangent spaces: reduce a putative relation modulo each factor, or use the Chinese remainder argument. When two factors share a root one can transfer an infinitesimal linear-factor variation between them, giving a kernel. Each resultant is irreducible by incidence with a common root, and has multidegree a_j in coordinate i, a_i in j. Every one maps onto the discriminant of repeated-root forms; that discriminant is not contained in a hyperplane (pure powers alone span). Hence none is a component of the removed pullback of H.

For any such complement U, the standard divisor localization sequence is
```
0 → O(U)^×/C^× → Z^(boundary components) → Pic(X)=Z^k → Pic(U) → 0.
```
If U is affine space it has only constant units and trivial Picard group, requiring exactly k irreducible boundary divisors with unimodular class matrix. For k≥3 there are already binom(k,2) resultant divisors and at least one further hyperplane component, strictly more than k. Thus no such complement is affine space: it has a nonconstant unit. For k=2, reducibility of the hyperplane pullback is likewise fatal. If irreducible, the two class vectors are (b,a) and (1,1), so the class matrix is unimodular iff |a−b|=1. Equal sizes leave a free rank-one Picard group, while |a−b|≥2 leaves cyclic torsion. This includes the equal (1,1) planar split, and excludes every even total dimension for a nontrivial two-factor chart. The odd consecutive pairs pass only this first arithmetic gate. The 1+2 example realizes it; our theorem rules out the 2+3 candidate despite a unimodular class matrix.

## 3. Fiber Euler calculation for 2+3

Write h for a nonzero linear functional on V5=H^0(P¹,O(5)) defining H. Let V_j be binary forms of degree j. For fixed [f]∈P(V2), set h_f(g)=h(fg) on V3. A fiber of the first projection U_H→P² is P³ minus the hyperplanes of evaluation at the distinct roots of f and the hyperplane h_f=0. If h_f=0 identically, the fiber is empty.

Use Euler characteristic with compact supports, additive on constructible sets and compatible with integration by fibers. A complement of k independent projective hyperplanes in P³ has Euler characteristic zero for k≥2 (it is an affine factor times (C*)^(k−1)). A complement of a single hyperplane has Euler characteristic one. A complement of three distinct hyperplanes of linear rank two has Euler characteristic −1: projection by their two-dimensional span has affine-plane fibers over P¹ minus three points.

* If f has a double root r, the fiber Euler characteristic is one precisely when h_f is nonzero and proportional to evaluation at r, and zero otherwise.
* If f has distinct roots r,s, the characteristic is −1 precisely when h_f is a linear combination of the two evaluations with both coefficients nonzero, and zero otherwise.

Write D for the double-root locus in the first case giving one, and E for the distinct-root locus in the second giving minus one. Thus χ_c(U_H)=χ_c(D)−χ_c(E).

For double f=l_r², where l_r vanishes at r, D membership is equivalent to h annihilating l_r³ V2 but not l_r² V3: exactly a nonzero second-jet coefficient at r (h supported to order two at r). At most one r can have this property because independent Hermite interpolation at two distinct points makes vanishing of the two disjoint length-three jet spaces incompatible for a nonzero degree-five functional supported in both.

For distinct roots, E is contained in the intersection of two quadrics
```
S={ [f]∈P(V2) : h(f² V1)=0 }.
```
Indeed the kernel of the two independent evaluations on V3 is f V1. Multiplying by f gives this condition.

If S is infinite, either the two quadrics are linearly dependent, or share a line. In the first case some nonzero linear l has h(f²l)=0 for all f; polarization spans V4 by products of quadratics, hence h annihilates l V4 and is a pure evaluation. In the second case let L⊂V2 be the two-dimensional space defining the common line, generated by quadratics f0,f1. Polarization gives h(L² V1)=0. If f0,f1 are coprime, the six forms f0² X,f0² Y,f0 f1 X,f0 f1 Y,f1² X,f1² Y are independent: reduce a relation modulo f0 to kill the last linear coefficient (degree one < degree two), then cancel and use coprimality to kill the rest. They span V5, contradicting h≠0. Otherwise L=l_r V1 and L² V1=l_r² V3, so h is supported in the first jet at r.

These two infinite-S cases give χ_c(U_H)=0. Indeed if h is supported to order at most one at r, no double-root membership in D is possible, by Hermite independence. For distinct f roots, if r is a root then h_f is only a multiple of evaluation there (or zero). If r is not a root and the derivative component of h is nonzero, evaluate h on f times the cubic polynomial l_r f: the result is nonzero, while l_r f vanishes at both f-roots. Thus h_f cannot be their linear combination. A pure evaluation at a third point is likewise independent of the two evaluations. Hence E is empty. This argument also includes special pure-evaluation hyperplanes.

If S is finite, E has nonnegative Euler characteristic. Therefore χ_c(U_H) can equal one only if D has one point, i.e. h is supported in a genuine second jet at a single point. Merely reporting generic Euler number would miss precisely these exceptional hyperplanes.

## 4. The exceptional second jet also fails: exact finite-field count

Move its support to t=0. After scaling, h(P)=[t²]P+α[t]P+β[t⁰]P (dehomogenize degree five, retaining all roots at infinity). A projective variable change t→A t/(1+B t), with multiplication by (1+B t)^5, transforms these coefficients to A², A(α+4B), and β+5αB+10B². Choose B=−α/4 and divide by A², then choose A≠0 over C so the residual constant equals 0 or 1. This variable change acts compatibly on both factor spaces, preserves R, and gives an isomorphism of the complements. Thus it suffices to exclude two models over Q:
```
h(P)=[t²]P+λ[t⁰]P, λ∈{0,1}.
```

We count rational points of these models over ANY finite field F_q of odd characteristic. Start with all pairs ([f],[g]) with h(fg)≠0, before removing R. Write f=f0+f1 t+f2 t². The linear functional h_f on cubic g is not identically zero for any projective f; its coefficient matrix has rank three, directly from the g2,g1,g0 coefficients f0,f1,f2+λf0. Exactly q³ projective g satisfy the inequality. Hence the initial count is (q²+q+1)q³.

Count and subtract all common rational roots, then add their double counts, and subtract common irreducible quadratics. A quadratic f and cubic g share at most two distinct roots; a shared degree-two irreducible factor cannot coexist with a shared rational root, so these are all correction terms.

For a rational point r, f=l_r F, g=l_r G with F of degree one and G of degree two. The functional h(l_r² FG) has bilinear matrix of rank one if r=0 and rank two otherwise. At 0 it is F(0)G(0); elsewhere the leading second-jet coefficient is nonzero, and the 2×3 Hankel matrix has a nonzero 2×2 minor. The number with h≠0 over a given r is q² times the number of projective F outside the kernel. Hence the rational-common-root incidence count is q³+q(q+1)q²=q⁴+2q³.

At any degree-two shared factor f, g=f L for projective linear L. There are q admissible L unless h(f² V1)=0. In the two models, the latter condition follows from
```
h(f² t)=2f0 f1,    h(f²)=f1²+2f0 f2+λ f0².
```
Exactly two projective quadratics solve it: f=t² (double root at 0) and f=1−λ t²/2. The latter has no root at zero and can be split with distinct rational roots, irreducible, or double at infinity. Let ε_s,ε_i be its corresponding split-distinct and irreducible indicators. The former double root is not involved in the correction for TWO distinct common rational roots.

There are binom(q+1,2) projective quadratics with two distinct rational roots and q(q−1)/2 irreducible quadratics. Hence the total point count is exactly
```
|U_H(F_q)|=(q²+q+1)q³−(q⁴+2q³)
            +q[binom(q+1,2)−ε_s]−q[q(q−1)/2−ε_i]
          = q⁵−q³+q²+q(ε_i−ε_s).
```
This is strictly smaller than q⁵ at every odd q>=3. For λ=0 the last term vanishes, since the special second solution is the double root at infinity. For λ=1 the correction is ±q depending on the splitting of 1−t²/2.

If either Q-model were isomorphic over C to A⁵, such an isomorphism and its inverse descend to finitely many coefficients over a finite type Q-algebra, and may be specialized to a number field (the inverse equations persist). Spread out over a localization of its integers and reduce at a good odd prime. The resulting finite field isomorphism would have exactly q⁵ points. This contradicts the displayed count. Thus even the exceptional χ_c=1 hyperplanes are impossible, completing the theorem.

## 5. Direct checks and precise boundary

An independent literal census of normalized nonzero coefficient vectors over F_3,F_5,F_7,F_11 tested h(fg)≠0 and coprimality, including common roots at infinity, obtaining:
| q | λ=0 | λ=1 |
|---:|---:|---:|
|3|225|228|
|5|3025|3030|
|7|16513|16506|
|11|159841|159852|
All agree with the exact point formula. Here is a dependency-free exact replay (Node/JavaScript; small primes keep all integers within exact native range):

```javascript
function projective(q,m){
  let out=[];
  for(let i=0;i<m;i++)for(let j=0;j<q**(m-i-1);j++){
    let a=Array(m).fill(0),x=j; a[i]=1;
    for(let k=i+1;k<m;k++){a[k]=x%q;x=Math.floor(x/q);}
    out.push(a);
  }
  return out;
}
function gcdDegree(a,b,p){
  function trim(x){while(x.length&&x.at(-1)===0)x.pop();return x;}
  let x=trim(a.slice()),y=trim(b.slice());
  const mod=z=>(z%p+p)%p;
  while(y.length){
    let inv=1;while(y.at(-1)*inv%p!==1)inv++;
    while(x.length>=y.length){
      let t=mod(x.at(-1)*inv),off=x.length-y.length;
      for(let j=0;j<y.length;j++)x[off+j]=mod(x[off+j]-t*y[j]);
      trim(x);
    }
    [x,y]=[y,x];
  }
  return x.length-1;
}
for(let q of [3,5,7,11]){
  let count=[0,0];
  for(let f of projective(q,3))for(let g of projective(q,4)){
    if(f[2]===0&&g[3]===0)continue; // common root at infinity
    if(gcdDegree(f,g,q)!==0)continue;
    for(let l=0;l<2;l++)
      if((f[0]*g[2]+f[1]*g[1]+f[2]*g[0]+l*f[0]*g[0])%q!==0)
        count[l]++;
  }
  let split=false;for(let t=0;t<q;t++)if(t*t%q===2%q)split=true;
  let expected=[q**5-q**3+q**2,q**5-q**3+q**2+q*(split?-1:1)];
  if(count.some((v,i)=>v!==expected[i]))throw Error("count mismatch");
  console.log(q,count);
}
```

The proof is unrestricted in the hyperplane and not limited to enumerated λ or q: the second-jet normal form and spread-out argument remove those constraints.

The actual split 1+2 gives the cubic-sheet example; the nominal next 2+3 split has Petersen disjointness on ten sheets and passes Picard but fails the exceptional Euler/point count. The two-factor (1,1) planar model has residual free Picard group. Thus an attempted planar counterexample cannot be obtained from this factorization mechanism by deleting just the intrinsic ramification and a pulled-back hyperplane. Other compactifications, other exceptional divisors, other geometric covers, and all general polynomial Keller maps are NOT forced into this model. The general complex JC2 remains open. Higher odd consecutive partitions (3,4), etc., survive the first Picard gate, and are a concrete next question.

Archive connections: [THM-2696 reflection-completed relative different](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2696-reflection-completed-s4-relative-different-and-coordinate-invariant-jacobian-gate.md) retains actual ramification, not merely the permutation monodromy; [marked 56-symbol Moore route Jacobians](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_30240_two_center_function_20261203/JACOBIAN.md) distinguish a route incidence detector from ambient polynomial extension; [planar five-direction certificate](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/planar_five_direction_27_records_20261208.md) identifies the precise restriction under which extra direction checks force a shear. The recent HN four-sheet paired-face and 50-realizable-profile result supplies the parallel: passing an arithmetic cap is not the same as a geometric carrier. Here even trivial Picard and Euler number one can miss a genuine arithmetic obstruction.
