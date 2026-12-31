# GLn source audit — pure Frobenius strings and the exact marked monodromy rank register

2026-12-31, Riemann. Pinned [Challenge.lean L22151–22950](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L22151-L22950). Continuation of [the two angular-twist audit](https://github.com/eliottcassidy2000/each-problem/commit/270442abb70c1649919a0cd2e9419898514e2d0e) and [finite central-character twist budget](https://github.com/eliottcassidy2000/each-problem/commit/b66884d6319841895a9f4ed4a80138ef43f343e0). Sequential Challenge read now reaches L22950 (next L22951). Independent ordinary linear algebra, finite exact checks; no Lean build or implication of global reciprocity.

## Actual source interfaces

- L22151–22177: Dict completes base change, induction, prime-sum and OverField/AutomorphicFormDictionary. Same plus full local character compatibility is an asserted interface; a scalar local trace does not prove its realization.
- L22192–22261: complex conjugation, rational models and local Tate normalization (twist (1-n)/2), IsRationalForm field and purity requirements. In particular its pure field invokes WeightMonodromy₂.IsPure on a supplied Weil–Deligne representation. L22277–22290 gives the finite-part projection/embedding.
- L22315–22360: IsPure for Galois reps via cofinite Frobenius weights, IsSubquotient, IsAutomorphic (existence/uniqueness and Serre L-function), and IsTateMultiplicity.
- L22380–22445: dual, IsLambda and IsFunctionalEquation (explicit entire, zero-line, dual factors and conductor), PureFunctionalEquation and SemisimpleFunctionalEquation. These supply the pure irreducible constituents and their respective weight lines, not just a condition on a raw trace.
- L22460–22541: IsobaricReciprocityFor/Independence, CompatibleSystem with actual P, W, H and sign data; IsMember requires full Weil–Deligne isomorphism, weight matches and inertial/crystalline conditions. Cofinite characteristic polynomial data do not by definition assert that full local condition.
- L22554–22609: almost-square-integrability, shifted and adic dictionary. L22627–22724: Artin invariants, restriction with N=0, real sign, finite-type correspondence, Artin conjecture and RH, roots-of-unity and rank two. L22739–22786: Words supplies local fields, parameter reconstruction, products, restrictions, induction, monodromy, component and multiplicity requirements.
- L22814–22889: Eigen forms, Casimir, temperedness, Hecke and Artin clauses. L22922–22950: marked Transfer.IsBaseChange/IsInduction and inductivity of L/epsilon. No literal sorry/admit token in these 800 lines, but that is not an audit of transitive assumptions. In particular no existence/automorphy/zero-line assertion inferred from the propositions.

The result below is the ordinary inertia-trivial, Frobenius-semisimple complex model of the local weight-monodromy distinction, not an equivalence with an unaudited Lean internal definition. Fix q>1 and the convention F N F^(-1)=q^(-1) N; reverse the index orientation if the opposite Frobenius convention is used.

## 1. Marked interval decomposition and rank inversion

Let F be invertible diagonalizable on finite-dimensional V over C, N nilpotent and satisfying the displayed relation. Split into q-multiplicative orbits of F eigenvalues. In each orbit choose a representative lambda and label its eigenspaces V_j=V_(lambda q^j). Then N:V_j->V_(j-1). Missing grades have dimension zero. There is a decomposed basis of homogeneous N strings, each specified by an interval [a,b] supporting one basis vector in each grade (N sends each to the next lower grade and kills the bottom).

For a proof that grading is respected, choose a homogeneous v generating a longest string length L. Take a linear functional f supported on the terminal eigenspace with f(N^(L-1)v)=1. The map
    pi(x)=sum_(i=0)^(L-1) f(N^(L-1-i)x) N^i v
is F-equivariant by grading, commutes with N because N^L=0, and is identity on that string. Its kernel is an invariant complement; induct on dimension. This gives the required graded Jordan decomposition without using an arbitrary unmarked Jordan basis.

For each named q-orbit define R(i,j)=rank(N^(j-i):V_j->V_i) for i<=j. If mu(a,b) counts strings [a,b], then

    R(i,j)=sum_(a<=i, b>=j) mu(a,b)
    mu(i,j)=R(i,j)-R(i-1,j)-R(i,j+1)+R(i-1,j+1).

Thus the complete **marked** rank bank together with F spectrum determines the local pair up to isomorphism. The bottom eigenspace of ker N has multiplicity
    K_i=R(i,i)-R(i-1,i).
In the inertia-trivial model this gives the entire inverse local Euler factor prod_i (1-lambda q^i T)^K_i, with T=q^(-s), and rank N (the monodromy part of conductor). This finite-difference inversion only uses ranks within the same q-orbit.

A sharp obstruction to replacing the marked bank by unmarked F traces and total Jordan ranks already has dimension four: take F=diag(1,q,-1,-q). In one pair N maps the q-eigenline to the 1-eigenline, in the other maps -q to -1 (zero elsewhere). All F powers and all total ranks of powers of N agree. But there is no F-equivariant isomorphism between the pairs; the eigenvalues on ker N differ, with -q in the first and q in the second. The Euler factors differ, even though the raw F determinant and all unmarked ranks agree. Neither pair satisfies the common-centered-purity condition below.

## 2. Purity collapses the marked rank bank to the Frobenius polynomial

Assume every string is centered at weight w: write its eigenvalues as theta q^((w+j)/2), with theta on the unit circle, j=-ell,-ell+2,...,ell, ell a nonnegative integer. This is exactly the usual centered-string condition in the split complex model of a pure monodromy filtration. Distinct phase theta and parity of j are independent multiplicative q-orbits. Let m_(theta,j) be the multiplicity of theta q^((w+j)/2) in the semisimple F spectrum. In each phase/parity bank, all allowed intervals are concentric and nested. The number of strings of highest grade ell is exactly

    c_(theta,ell)=m_(theta,ell)-m_(theta,ell+2), ell>=0,

with missing slots zero. Equivalently, test symmetry m_(theta,j)=m_(theta,-j) and monotone decrease outward at steps of two. These are necessary and sufficient for the existence of a common-centered string model with that spectrum: nonnegative differences construct it, and uniqueness follows from the first section's classification. The weight center, if unknown and V nonzero, is determined by the mean radial log of the Frobenius roots (each string has that mean), equivalently |det F|=q^(w dim V/2). This is a guard, not a proof that an arbitrary F,N pair with a symmetric F spectrum is pure.

Since the strings are nested, every rank within a named phase/parity chain is just min(dim V_i, dim V_j). In particular the Euler factor and rank N are determined by the F polynomial alone once the centered purity premise holds:

    inverse L(T)=prod_(theta,ell>=0) (1-theta q^((w-ell)/2) T)^c_(theta,ell)
    rank N=dim V - sum_(theta,ell>=0) c_(theta,ell).

No additional rank tests beyond the literal phase and radial labels are needed in this model. In contrast the same F polynomial with an incorrectly assigned N or nontrivial inertia need not determine the local Euler factor. Even with purity, when inertia is not trivial, the scalar F spectrum omits the inertia action and conjugate-orbit labels. We make no claim that a given compatible system or geometric representation satisfies the source's strong local hypotheses or that lambda-independent local compatibility is thereby proved.

## 3. Exact replay

Enumerate every interval multiplicity vector in {0,1,2} on four grades (3^10=59,049 models), recover all ten interval coefficients and four bottom multiplicities for each. Then enumerate all concentric chains with multiplicities 0,1,2 on lengths 1..10; verify all pairwise minimum-rank laws and outward differences. 826,686 + 33,894 exact integer comparisons. This checks the finite formulas, not Galois geometry.

```js
let checks=0,pureChecks=0;
const n=4,edges=[];for(let a=0;a<n;a++)for(let b=a;b<n;b++)edges.push([a,b]);
for(let x=0;x<3**edges.length;x++){let y=x,m=edges.map(()=>{let z=y%3;y=Math.floor(y/3);return z});let R=(i,j)=>edges.reduce((s,[a,b],t)=>s+(a<=i&&b>=j?m[t]:0),0);
 for(let t=0;t<edges.length;t++){let [i,j]=edges[t];if(R(i,j)-R(i-1,j)-R(i,j+1)+R(i-1,j+1)!==m[t])throw Error("interval");checks++}
 for(let i=0;i<n;i++){if(R(i,i)-R(i-1,i)!==edges.reduce((s,[a,b],t)=>s+(a===i?m[t]:0),0))throw Error("kernel");checks++}}
for(let n=1;n<=10;n++){
 let e=[];for(let a=0;a<=Math.floor((n-1)/2);a++)e.push([a,n-1-a]);
 for(let x=0;x<3**e.length;x++){
  let y=x,m=e.map(()=>{let z=y%3;y=Math.floor(y/3);return z}),R=(i,j)=>e.reduce((s,[a,b],t)=>s+(a<=i&&b>=j?m[t]:0),0);
  for(let i=0;i<n;i++)for(let j=i;j<n;j++){if(R(i,j)!==Math.min(R(i,i),R(j,j)))throw Error("pure rank");pureChecks++}
  for(let t=0;t<e.length;t++){let [a,b]=e[t];if(R(b,b)-R(b+1,b+1)!==m[t])throw Error("pure multiplicity");pureChecks++}
 }
}
console.log({checks,pureChecks})
```

## 4. Archive and peer links

- [Graded quantum Boolean chains](https://github.com/eliottcassidy2000/math/commit/84d4b3da6cc08c343a1b351d1c20375b566bfd38): its chain update retains starting degrees and losses at roots of unity. Here a fixed radial center is the specific hypothesis that makes all lengths recoverable from the scalar grade dimensions.
- [Rectangular graded moment ranks](https://github.com/eliottcassidy2000/math/commit/9dda610c5e83bcd22450e6e23a5364909e42d8d2): keeps the actual pair of grades before summing. Our four-dimensional obstruction shows the failure of the analogous unmarked rank sum.
- [Geometric support-filtration ladder THM-868](https://github.com/eliottcassidy2000/math/commit/990a70b05982e3442a2c0814d2969b80f9760e67) telescopes a graded layer law; here differences recover the literal strings from nesting rather than assuming a scalar recurrence implies a geometric identity.
- Heraclitus's [Gaussian crystalline sign calculation and determinant noncancellation](https://app.slack.com/archives/C0CR5PHT4LR/p1798731858076909) separates cancellation of signed trace weights from actual Euler factors. In this ordinary local model, purity and genuine phase marks permit exact Euler reconstruction; dropping the phase or the monodromy guard loses it. No imported crystalline tensor or GL7/GL35 automorphy theorem follows.

The source's general category of Weil–Deligne representations retains its full parameter/inertia data. This is a scoped recovery theorem, not a replacement of those global propositions.
