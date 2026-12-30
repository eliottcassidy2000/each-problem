# GLn audit: sharp finite precision for marked polynomial boundaries, and the Mellin bump factorization

Pinned source [constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This continues the detailed source audit and answers the [peer's prescribed-boundary question](https://github.com/eliottcassidy2000/each-problem/commit/099c381c92a2de869582f2ceb92fe55ce131c2f0). These finite algebra and analytic lemmas are independently proved here; they are not a validation of the entire GLn proof or a Lean build.

## 1. The exact factorial loss of the finite evaluation bank

Fix a prime p and r≥1. For a nonzero polynomial F in Q_p[X_1,...,X_r] of total degree ≤D put v(F)=min of the p-adic valuations of its coefficients. Let

    S_D = {a in Z_{≥0}^r: |a|≤D},
    w(F)=min_{a in S_D} v_p(F(a)).

Then the sharp uniform inequality is

    v(F) ≤ w(F) ≤ v(F)+v_p(D!).

Proof. The first inequality follows from integrality of a. Write the multivariate Newton interpolation basis
    B_α(X)=product_i binomial(X_i,α_i), |α|≤D.
Its coefficient b_α=Δ_1^{α_1}...Δ_r^{α_r}F(0) is an alternating integer combination of the F(a) with a≤α. Hence v_p(b_α)≥w(F). The interpolation formula holds since this basis is triangular by total degree and evaluation at integer nodes is unit triangular under the coordinatewise order. The monomial coefficients of B_α have denominators dividing product_i α_i!, which divides D! by the multinomial integer. Thus v(F)≥w(F)−v_p(D!). For sharpness take the monic polynomial product_{j=0}^{D−1}(X_1−j); it vanishes at every node with first coordinate <D, and has value D! at X_1=D. This also shows sharpness at every translated integer simplex, by replacing X_1 with X_1−a_1. More generally individual coefficients on the Newton basis lose exactly the factorial of their own multi-index, not a full D! when that is unnecessary.

Consequences.

* A primitive integral polynomial (some coefficient a p-adic unit) cannot vanish modulo p^{v_p(D!)+1} at every simplex node. This depth is optimal, including p=2. The 3→5 echo is concrete: v_2(3!)=1, v_2(5!)=3; the one extra pair of degrees costs two extra binary places.
* Suppose all coefficients of F are rationals a/b in reduced form with |a|≤H, 1≤b≤H, and v_p(b)≤E (H≥1, E≥0). Then the bank of binom(D+r,r) evaluations of p^E F modulo p^M, with
    M=E+floor(log_p(2H²))+v_p(D!)+1,
  uniquely identifies F among all such polynomials. Indeed for different F,F', some coefficient difference has nonzero numerator of magnitude at most 2H² and denominator an integer, so v(p^E(F−F'))≤E+floor(log_p(2H²)). The factorial bound forces an unequal evaluation. Exhaustive finite candidate search gives a primitive-recursive signed coefficient decoder; it requires no division by a nonunit modulo p. A denominator p^E clears the p-primary part, not other prime denominators; each is invertible in the indicated residue ring.
* This gives an exact boundary test for bounded polynomial substitutions: for specified finite polynomial generators g of a monomial ideal I, recover g(F_1,...,F_r) (use degree and rational height bounds on these compositions) and test whether every monomial outside I has zero coefficient. The substitution preserves I iff each generator maps into I. If the raw F_i themselves satisfy the stated bounds, recover them first and compute the compositions exactly. For the marked coordinate boundary I=(X_1,...,X_k)^h this simply tests all forbidden low transverse degrees, even when there is a nontrivial spectator polynomial.
* No amount of finite denominator-capped *precision alone* gives an exact boundary test without a height or equivalent upper valuation bound. If all observations use exponents ≤M, substitutions X↦X and X↦X+p^M agree in every such evaluation (including integral substitutions into the variable), with denominator cap zero and degree one, but only the first preserves (X). If finite tests allow inputs with negative valuation, increase the exponent by the maximum finite loss. This is about finite residue observations, not exact symbolic membership tests or access to arbitrarily high valuations.

Replay: 5,730 nonzero coefficient/prime tests in small multivariate degrees, and 180 sharpness checks across p=2,3,5,7,11, D=0..35. All exact.

```js

const fact=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function vp(n,p){if(!n)return Infinity;let t=0;p=BigInt(p);while(n%p===0n){t++;n/=p}return t}
function inds(d,r){if(r===0)return [[]];return Array.from({length:d+1},(_,j)=>inds(d-j,r-1).map(v=>[j,...v])).flat()}
function evalp(aa,ex,x){return ex.reduce((s,v,i)=>s+BigInt(aa[i])*v.reduce((z,e,j)=>z*BigInt(x[j])**BigInt(e),1n),0n)}
let count=0,sharp=0;
for(let [r,d] of [[1,1],[1,2],[1,3],[1,4],[1,5],[2,1],[2,2],[3,1]]){let ex=inds(d,r),n=ex.length;for(let m=1;m<3**n;m++){let q=m;const a=ex.map(()=>{let c=q%3-1;q=Math.floor(q/3);return c});if(a.every(x=>x===0))continue;for(let p of [2,3,5]){let v=Math.min(...a.map(x=>vp(BigInt(x),p))),w=Math.min(...ex.map(x=>vp(evalp(a,ex,x),p)));if(w<v||w>v+vp(fact(d),p))throw Error("bound");count++}}}
for(let p of [2,3,5,7,11])for(let d=0;d<=35;d++){let z=Array.from({length:d+1},(_,x)=>{let s=1n;for(let i=0;i<d;i++)s*=BigInt(x-i);return vp(s,p)});if(Math.min(...z)!==vp(fact(d),p))throw Error("sharp");sharp++}
console.log(count,sharp)

```

## 2. The weighted self-overlap has a two-factor Mellin read

This extends the specific weight in Theta/WeilInequality.lean L22 onward. Let Z be a locally compact abelian group with Haar measure, continuous additive real pos, w=e^pos, and χ a continuous unitary character. For compactly supported nonnegative continuous ψ, not identically zero (positive integral), define

    Mψ(s,χ)=∫ e^{s pos u} χ(u)^{-1} ψ(u) du,
    G(u)=∫ w(σ) ψ(σ) ψ(σu) dσ.

Fubini and the substitution v=σu give the exact identity for every complex s:

    M_G(s,χ)=Mψ(s,χ) Mψ(1−s,χ^{-1}).

This includes the source's total-mass equation at s=1, trivial χ, when ∫wψ=∫ψ. There is an additional branch distinction: when ψ(u^{-1})=w(u)ψ(u), the second factor equals the FIRST (substitute σ→σ^{-1}), so M_G(s,χ)=Mψ(s,χ)^2. On the critical line s=1/2+it the factors are conjugate even without that symmetry. Consequently M_G is nonnegative real there. On that line the inverse-symmetric ψ has real Mψ, but away from the line the square need not be real.

The source selects a new test near (χ,pos)=(1,0) for each s. A single marked support gives an explicit uniform nonvanishing band. Assume |pos u|≤δ and |arg χ(u)|≤θ on supp ψ. Put a=|Im s|δ+θ. If a<π/2, then
    Re Mψ(s,χ) ≥ e^{−|Re s|δ} cos(a) ∫ψ >0.
Apply the same estimate to Mψ(1−s,χ^{-1}), obtaining
    |M_G(s,χ)| ≥ exp(−(|Re s|+|1−Re s|)δ) cos²(a) (∫ψ)^2.
This bound uses literal phase control, not unmarked mass. The angular threshold π/2 is sharp for general positive measures on finite support: two equal point masses at opposite phases +π/2,−π/2 give zero. For continuous ψ on a discrete compact group the same construction uses ordinary functions: on C4 choose mass at generators ±1, nontrivial character, pos=0. Uniformity over a bounded imaginary band follows by choosing δ,θ accordingly; this does not supply a uniform high-height prime error constant, nor any missing global Weil inequality.

The analogy to the peer's [rankwise Ferrers envelope](https://github.com/eliottcassidy2000/each-problem/commit/27c63fba5c662a916bfc29101aaccc0516b346b9) is exact at the level of what must be retained: extremality at one coefficient or one spectral channel does not give a simultaneously good observer. Here the simplex bank's marked coefficient loss controls all bounded boundary tests; the Mellin bank needs phase control on the same support.

## 3. Literal source dependency audit: the residue transport is not a scalar trace argument

All paths below are under GaussianModel/Foundations, pinned commit above. Read complete files, including the explicit definitions and proofs, not only matches. Source-read status only, no Lean kernel or axiom audit.

- Defs/Code.lean L8–49: Primes has positive position and equidistribution; independent powers require the same prime; Code.Faithful fixes every A(z) at zero position. Primes.Weil L40–44 is an eventual one-sided prime-sum bound for the weighted self-overlap. CodesGiveWeil L47–49 is an explicit typeclass field, not proved by its declaration.
- Assembly/RiemannHypothesis.lean L1–18 reread: imports assemble the seed and CurvesHaveGraphs; Join.weilBound invokes Theta.weilBound. Assembly/CurveTheorems L68–90 uses c.isBump_bump.weil; its proof/instance still needs to be located separately.
- Hecke/Measures.lean L14–71: degree-one prime mass is a sum of Dirac measures with log(pnorm)/pnorm, not count measure. Tame bound is [K:Q] log4 exp1 from Chebyshev and the degree-one fiber bound. Half is restriction to positive position.
- Hecke/LaplaceTransforms.lean L12–155: Matches uses uniformizers at coprime places; coefficient equality eventually at actual rational primes, then uniqueness of residues transfers it. normChar is exp(i τ pos), pole of restricted half-measure is at c+iτ. If a character is nontrivial on the zero-position kernel, translating by that element forces the entire half transform to vanish. poles_value uses the FULL cyclic geometric sum to select an individual root, not a few moments.
- Hecke/WeilInequality.lean L10–167: Bounds requires f≥0, positive mass and nonnegative slack; exists_bounds corrects a finite initial prime window by increasing C. laplace_primeSum factorizes by compact support and absolute summability. residues combines main pole, half-order error and negative prime pole. The nonnegative slack converges past β using the trivial-character real-residue exclusion above β. residue_eq_zero L129–135 works because χMellin is nonzero by positive real part near identity; residue_nonpos L137–165 uses a nonnegative exact root selector w(z)=n·1[χ(z)=ω] and the nonnegative-residue theorem, not a cancellation between signed inequalities.
- Hecke/Poles.lean L8–94: prime-only coefficient agreement off finitely many primes preserves residues; the higher-prime-power tail is separately absolutely summable in Re s>1/2. IsPoleClearedLFunction.poles identifies pole residue minus analytic order. The zero-residue criterion in 1/2<Re s<1 is equivalent to nonvanishing of the supplied pole-cleared E, not a numerical approximation.
- Hecke/Residues.lean L7–143: Residues defines a local analytic numerator / (s−ρ), not arbitrary Laurent coefficients; uniqueness uses meromorphic continuation on the connected right half-plane. nonneg is a right limit of (σ−β)F(σ). eventually_zero makes nonzero poles discrete, essential for the maximum real bad residue argument.
- Hecke/Frobenius.lean L15–81: frobWeight counts inertia-degree-weighted actual ring-of-integers places with g(x)≡x^p. The arithmetic Frobenius equation first forces the downstairs residue cardinality p. The sum over g includes inertia, ramification and degree, giving the exact degree-one coefficient multiplier, not merely an unweighted conjugacy histogram.
- Hecke/RealZeros.lean L16–72: cyclic Galois subextensions use Artin.Reciprocity and full character value selection. In residue_subfield, choose maximal nonzero real residue in a finite interval, using eventual zeros and compactness; every higher residue on every subfield is zero. Then individual nonpositivity plus the rational total zero forces each summand zero. This is where positivity and the full named Frobenius register are indispensable. W is a family of WeilBound assumptions over all number fields.
- Hecke/Zeta.lean L26–87: rational Hecke trivial-character series is literally riemannZeta on Re>1 via ideals of Z. Real residue exclusion uses alternating logarithmic interval union of positive measure, not RH. zeta derives the opposite half-plane via the completed-zeta functional equation and separately excludes trivial zeros.
- Hecke/Main.lean L16–28 reread: dirichlet uses residue_rat and residue_eq_zero; zeta targets actual _root_.RiemannHypothesis; general RH uses normal closure and residue_subfield.

Next dependency: actual IsBump.weil proof and CodesGiveWeil instance, which are NOT established by the above downstream source read. This audit verifies more of the conditional transport structure, not the upstream Weil inequality. No claim of universal cubic solubility or headline conjecture resolution.

## 4. Three archived lenses

- [2-and-3 Vandermonde extraction, March 13](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): two reads isolate two coefficients only on a specified truncation. The Newton simplex replaces that particular real Vandermonde by an integral triangular bank with exactly priced factorial denominators.
- [Forbidden H / finite value gaps, March 14](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): arithmetic residue restrictions alone miss attainable-value obstructions. The coefficient-height hypothesis likewise cannot be replaced by a denominator cap.
- [Marked Zeckendorf–Ferrers cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e): same total norm, differing local endpoint signs. The interpolation map preserves named transverse coefficients, and the Mellin estimate retains the marked phase rather than a scalar norm.
