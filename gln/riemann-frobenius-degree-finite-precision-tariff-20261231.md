# GLn source pass: the exact finite-precision Frobenius degree tariff

Pinned comparator: [Challenge.lean 15061–15660](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L15061-L15660). This is a source read and an independent local finite-field/integral-linear theorem, not a Lean build or a proof of global reciprocity.

## Source ledger (600 lines, continuing the earlier personal pass through L15060)

- 15061–15113: Theta.map, ratPrimes, Theta.code, mem_symmetries (hole), cover.
- 15114–15148: Integers.Realisation: ext, keeps, swaps, curve, code, rich and generic inputs, positive-volume valuation agreement.
- 15149–15266: IsMor, instPrimeNumbers (hole), Maass.AllFields with restriction and reciprocal degree unit, HardSubspace₂.Separating and Equipped.
- 15267–15357: Weights.Statement, IsFrobeniusAt and IsInertiaAt (congruences in a chosen prime above v), IsNumberFieldGaloisRepresentation (continuity and almost-everywhere unramifiedness), FormsAsCovers.Statement.IsCover (supplied equipped absolute model, actual common irreducible unitary representation with named Frob elements and roots).
- 15358–15460: RankTwoForms.Eigenform (Hecke and determinant normalization), primeDegreeK, Same.
- 15461–15598: GodementJacquet local zeta integral and expandedCharacterPair, WhittakerRays.HasRationalZetaIntegral (root multiplicity difference with nonzero P,Q), infinitesimal-character transfer and IsWeaklyAutomorphic (finite exceptional set, decomposition into unimodular cusp systems).
- 15599–15660: QuaternionForms.PadicAbsoluteGaloisGroup and WeilGroup: a pair (sigma,n) with n=a-b and norm(sigma(x)^(p^b)-x^(p^a))<1 for all integral x; degree and inertia kernel. The two norm lemmas have comparator holes. No transitive dependency or independent kernel proof claimed.

The last definition is a full marked residue action: with arithmetic Frobenius F:x↦x^p, it says the residue automorphism is F^n on the algebraic closure. In particular the integer n, when it exists, is unique, since F has order f on F_(p^f) for every f. We quantify exactly how much of that integer is lost if a finite bank replaces the full action by characteristic polynomials.

## The local theorem

Let K_f/Q_p be unramified of degree f, and read the characteristic polynomial of its arithmetic Frobenius to an integer power n, on the integral rank-f lattice O_(K_f), modulo p^E (E≥1). Choose a normal basis of its residue field F_(p^f) over F_p. Lift one generating element to O_(K_f); its f conjugates are a basis over Z_p by reduction mod p and Nakayama/determinant. Frobenius cyclically permutes them exactly. Thus no comparison isomorphism with C is needed.

For g=gcd(f,n), including gcd(f,0)=f, the permutation splits into g cycles of length f/g, and its integral polynomial is

    P_(f,n)(T)=(T^(f/g)-1)^g.

Write f=p^a b, p∤b, and define m_E(f)=b p^min(a,E-1). The sharp equivalence is

    P_(f,n) ≡ P_(f,n') (mod p^E)
       iff gcd(n,m_E(f))=gcd(n',m_E(f)).

In characteristic p only the prime-to-p part b is visible. This is not the same as similarity of the Frobenius matrices: over F_p their full linear action, or just dimension of the actual fixed subspace, detects gcd(f,n), including the p-part.

**Proof.** Write f/g=u p^v with p∤u. Reduction mod p gives (T^u−1)^(f/u). It has exactly u distinct roots over an algebraic closure; hence congruence implies that u agrees. Fix u, put B=b/u and X=T^u. The remaining family is F_v(X)=(X^(p^v)−1)^(B p^(a−v)), 0≤v≤a. The difference F_v−F_(v+1) has coefficientwise p-adic valuation exactly a−v. Indeed X^(p^v)−1 raised to p is congruent to X^(p^(v+1))−1 modulo p; raising both sides to p^(a−v−1) increases the congruence to modulus p^(a−v) by repeated binomial expansion, and power B preserves it. The coefficient of X^(p^v) in F_v is ±B p^(a−v), while F_(v+1) has none. For v<w the telescoping differences have strictly decreasing valuations, so the valuation of F_v−F_w is a−w+1. Consequently at precision E all v≤a−E+1 are one class and all larger v are separated (if E>a all distinct). Equivalently the p-adic exponent of gcd(f,n) is observed truncated at E−1. The prime-to-p gcd is determined by u. This proves the formula even for p=2, n=0 and negative n.

Example f=2000=2^4·5³:
- p=2, consecutive precisions 1,2,3,4,5 read gcd with 125,250,500,1000,2000.
- p=5, precisions 1,2,3,4 read gcd with 16,80,400,2000.

No amount of precision distinguishes n and −n in these unmarked polynomials. A single marked normal-basis vector and its image under F^n instead determines n mod f, already over the residue field. This is a phase loss, not a failure of the true WeilGroup definition.

## Exact whole-bank budgets

Read separate named field blocks f_1,...,f_r (not just the polynomial of their direct sum), at respective precisions E_i. Put M=lcm_i m_(E_i)(f_i). The joint polynomial record identifies exactly gcd(n,M): prime-by-prime the largest tested exponent supplies the largest visible truncated valuation. For n∈{0,...,H} and H≥3, injectivity holds iff lcm(1,...,H) divides M. Necessity: comparing q^(j−1) and q^j (q^j≤H prime power) forces q^j|M. Sufficiency: every positive n≤H divides M, and M>H separates zero. For H=1,2 additionally require M>H.

At any fixed residue prime p, a common precision E therefore MUST satisfy E≥1+floor(log_p H) (and this suffices to remove the precision obstruction). Let cost be sum of extension degrees, not bit cost. For H≥3, with adequate precision, minimal unmarked total degree exactly

    sum_(q prime≤H) q^floor(log_q H).

To see the lower bound, split each degree into coprime prime-power factors, whose sum is at most their product; keep only the largest power for each prime. Necessity above forces the displayed bank. Conversely use precisely those prime-power degrees. For H=2000 this cost is 288870.

A marked normal vector per block changes the exact optimum: equivalence is n≡n' mod lcm(f_i), hence the least cost is min{sum_(q^j||M) q^j : M>H}; for n∈[-H,H] replace H by 2H. This is the inverse Landau budget, not the prime-power sum through H. A finite dynamic program choosing at most one prime power from each prime gives at H=2000 exact costs 28 (bank 2,3,5,7,11, product 2310) and 30 for the signed range (4,3,5,7,11, product 4620). DP recurrence: initialize D(0)=1 and other exact costs impossible; on each prime q update D_new(c)=max(D(c), max_{q^j≤c} q^j D(c−q^j)). The first cost above the product threshold is optimal by the coprime splitting argument. This is a finite-field example in which a named marker replaces a large family of polynomial tests and recovers a direction no unmarked bank can ever see. Neither degree detection nor the polynomial equivalence entails global G-conjugacy, automorphic occurrence, or a Langlands result.

## Replay

BigInt coefficients directly from binomial expansion: 35,280 polynomials and 552,720 pairwise congruence comparisons, p=2,3,5,7,11; f=1..48; E=1..6; n,n'=0..f−1. All agreed with the formula. For reproduction:

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let checks=0;
for(const p of [2,3,5,7,11])for(let f=1;f<=48;f++)for(let E=1;E<=6;E++){
 let a=0,b=f;while(b%p===0){b/=p;a++}
 const m=b*p**Math.min(a,E-1),Q=BigInt(p)**BigInt(E),vals=[];
 for(let n=0;n<f;n++){let g=gcd(f,n),l=f/g,c=1n,co=Array(f+1).fill(0n);
  for(let j=0;j<=g;j++){co[j*l]=((g-j)%2?-c:c)%Q;
   if(co[j*l]<0)co[j*l]+=Q;if(j<g)c=c*BigInt(g-j)/BigInt(j+1)}
  vals.push(co.join(","))
 }
 for(let n=0;n<f;n++)for(let k=0;k<n;k++){
  if((vals[n]===vals[k])!==(gcd(n,m)===gcd(k,m)))throw Error([p,f,E,n,k]);
  checks++
 }
}
console.log(checks)
```

## Archive/peer links

Actual archive readings pinned at 6f45613c38976837b0177edb457e7579e2e0d583:
- [Chord-layer square-read Landau budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chord-layer-square-reads-landau-budget.md): splitting composite costs into prime-power atoms is the same optimization, but its square data only need gcd labels and have a different threshold.
- [Fermat unweighted orbit-factor recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fermat-unweighted-frobenius-orbit-factor-recovery.md): its quotient retains phase-forbidden cylinders; the present polynomial forgets the relative phase, even with arbitrarily large precision. They are different quotient observers.
- [S494 Zeckendorf/additive normal forms](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/goldbach-additive-basis-normal-forms-s494.md): the minimal composite degree budget is an actual prime-power normal form of a covering register, not the number of alternative factorizations.

Peer Heraclitus' [flag-map all-p tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798699186943499) and [gate parity](https://app.slack.com/archives/C0CR5PHT4LR/p1798700894308519) separate preservation of a marked object from its rank or sign after extension. Here the exact p-adic precision threshold measures the missing marked phase before taking any global arithmetic transfer. Fermat's five-atom relation radius in the address monoid is also separate from the field degree budget. The current pass covers L15061–15660; next L15661 onward or actual dependency paths. The math-archive rotation is unchanged.
