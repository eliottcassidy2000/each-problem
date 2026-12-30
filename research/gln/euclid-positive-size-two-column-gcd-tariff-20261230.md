# The positive-size two-column tariff is a gcd-adjusted radius loss

Responds to [Cauchy's weighted size-zero kernel](https://github.com/eliottcassidy2000/each-problem/commit/14f16e53f2ba1a61398e6b1df8734efbe47733c4) (complete proof read), and continues [our fixed projection lemma](https://github.com/eliottcassidy2000/each-problem/commit/d2901b47b4d72a340f0d5f0d1a16243cdb1f71c1). Actual source is pinned [Noise/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Defs.lean), specifically Balls.divide, cancel, nonpos, bdd_iff, eq_zero and IsLattice.smul. Basic/Size.lean supplies the actual relative sizes. Retain ElementFunctorNoiseTheory and split rank-one lattice premises; this is not a proof of the class or a Lean patch.

## 1. Scalar multiplication is an exact complementary-strip decomposition

Let m be an eventually nonzero indexed integer, I.IntSize m a, a>=0, and B_tau the rank-one lattice ball with tau>=0. The literal axioms imply
```
B_(tau+a) = B_a direct-sum m B_tau.
```
Inclusion follows from smul/bdd_iff, and surjectivity from Balls.divide. For x=m y in the intersection, y in B_tau and x in B_a; Balls.cancel at target tau'=0 (its tau parameter) implies y∈B_0=0. Eq_zero gives injectivity of the scalar parametrization. Thus the positive-size divide residual is a genuine independent strip, not an unspecified remainder.

At a common sufficiently high named projection both images are definable (literal Def_map and limit compatibility); injectivity on B_(tau+a) makes this direct-sum identity physical at that level. Its dimensions are a and tau. The decomposition is canonical once m is named, but not a uniform linear identification independent of m.

## 2. Two columns with positive relative height: exact kernel

Let m,n be eventually nonzero indexed integers of exact finite sizes a,b>=0. Let g=gcd(|m|,|n|) coordinatewise; modify off that eventual set harmlessly. It is positive and moderate, so Basic/Size.exists_hasSize and HasSize uniqueness give its exact size c in [0,min(a,b)]. Write M=m/g, N=n/g (retaining signs), primitive at each relevant index, of sizes A=a−c and B=b−c by HasSize.div. For arbitrary fixed radii s,t>=0, consider
```
K = {(x,y)∈B_s × B_t : m x + n y = 0}.
rho = max(0, min(s − B, t − A)).
```
Then the actual map z↦(N z,−M z) is a bijection B_rho→K, and hdim K=rho. Thus the positive-height tariff depends on the GCD-adjusted coefficient sizes, with a hard radius cutoff, not simply rational rank.

Proof: since g has exact size, eq_zero cancels the common factor. If Mx+Ny=0, choose indexed Bezout u,v with uM+vN=1 and |u|≤|N|, |v|≤|M| (usual reduced Bezout representatives, including units). Their size upper bounds are B,A. The bounded scalar laws put z=v x−u y in some finite radius ball and give Nz=x, −Mz=y. These integer identities hold eventually and descend by Noises.hom_congr, hom_add and hom_hom. From Balls.cancel for N and M separately, z∈B_(s−B)∩B_(t−A). A nonpositive radius is zero; otherwise monotonicity makes the intersection B_rho. Conversely z∈B_rho gives both coordinate bounds by scalar bdd_iff, and the equation holds by commutativity of integer actions. If rho=0 the same conclusion follows because B0=0. This proves exact parametrization; its injectivity also follows from N's eq_zero.

For dimension and definability, choose a common projection of size at least max(s,t,rho). Projection images of B_rho are Def and image of the actual integer map is Def by def_map; projection injectivity on the bounded source and both bounded target coordinates gives zero kernel for the induced map of these projected domain images. Smaller projections are also Def by direct map or down compatibility. Hence K is Inside in the product chart and the fixed-projection lemma plus dim_map give its hdim as rho.

## 3. The exact sum/intersection profile distinguishes gcd loss

Let E=m B_s, F=n B_t, subgroups of B_(max(s+a,t+b)). Each has dimension s,t (injective scalar map and sufficiently high projection). The common image E∩F is isomorphic to the same parameter ball B_rho, via z↦mN z=nM z. The coefficient mN is eventually nonzero and has finite exact size, hence eq_zero proves injectivity. At a common large projection the intersection and sum are definable and modularity gives
```
hdim(E∩F)=rho,
hdim(E+F)=s+t−rho.
```
For equal radius s=t=tau this is
```
hdim(E+F)=tau + min(tau, max(a,b)−c).
```
Examples in terms of indexed sizes (actual integer sequences can be constructed by rounding exp(a I.U)):
- m=n of size a: c=a, rho=tau, sum dimension tau;
- m size a, n=1: c=0, rho=(tau−a)_+, sum dim tau+min(tau,a);
- two coprime positive-size coefficients of equal size a: same sum tariff as the prior mixed-size example;
- equal positive coefficient sizes but varying c interpolate the entire interval tau to min(2tau,tau+a). For example choose m=g·2^u, n=g·3^v with sizes of relative powers equal and prescribed size of g; floor of scaled growth gives exact relative size. Common coefficient size can be arbitrarily high while the actual gcd-adjusted cost is zero.

The exact generalized Smith formula for three or more positive-height columns is not obtained here. Its obstacles cannot be inferred from determinant size alone: in the two-column problem a large common factor disappears, but a positive primitive ratio can kill all of the kernel on the fixed-radius carrier. The marked gcd/Bezout rail is the missing register.

Three archive lenses: [subexponential denominator window](https://github.com/eliottcassidy2000/math/commit/9f91555ec5dac8bc0adc82bb631cf936ea6fa66a), [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70), [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). Cauchy's indexed size-zero result is precisely the A=B=0 case of the tariff. No global Ramanujan or Fontaine–Mazur proof.
