# GLn intake 07: exact adic denominator tariff, and joint marked cancellation

Pinned source: constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read the complete actual [State/Basic.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/State/Basic.lean) and [Noise/Basic.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Basic.lean), plus the complete [Noise/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Defs.lean), [Basic/AdicSize.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Basic/AdicSize.lean), and relevant definitions and lemmas of State/Defs, Basic/Adic, Basic/Size. These are source-level readings, not an independent Lean build.

## Source map

State/Basic compares fibre distances by both directed cut excesses; Normed bounds are O(√U), and Tame implies Normed by clipping. Fibre.Same is characterized by equality in the polarization distance (pairing self plus pairing self ≤ twice cross pairing). Reduced pairing is monotone as the reduction scale tends to zero and bounded by norms, giving the specified iterated limit. The source carefully distinguishes closeness after reduction, exact equality, legitimate cone addition and source pairing equality. Shears compose additively and permit the declared morphism operations.

Noise/Defs defines a dimensioned subgroup functor and exactness as interfaces, taking an inverse limit over moderate moduli. Noise/Basic proves basic dimension identities and preservation of maps/kernels, and the actual denominator-cancellation step:

- Adic.intCast_dvd_pow: m ≠ 0 implies m divides L^floor(log₂|m|) in R.
- Index.HasSize.exists_dvd_pow: an integer of size a admits an exponent of PowSize ν≤L·a with this divisibility.
- Index.Null.of_zsmul: if m_i x_i is null and m_i has finite IntSize, then x_i is null, using shifted modulus n+e and free-module cancellation.

The cost estimate can be made exact; this does not remove the source's NoisesExist/ElementFunctorNoiseTheory interfaces.

## A. Exact least scalar denominator exponent

Let L=Adic.L R>1 and L=∏_{p|L}p^{a_p}. For integer m≠0 define
e_L(m)=max_{p|L} ceil(v_p(|m|)/a_p).
Then in **every ring satisfying the source's Adic interface**, not merely in a convenient model,
```
(m:R) divides (L:R)^e iff e≥e_L(m).
```

Sufficiency: factor m up to sign as d·u with d=∏_{p|L}p^{v_p(m)} and gcd(u,L)=1. The source Adic.isUnit_natCast says u is a unit, and d divides the integer L^e exactly when e≥e_L(m). Necessity: use the source's ring hom R→ZMod(L^(e+1)). If m divides L^e in R, reduce an actual witness. The congruence m y≡L^e mod L^(e+1) implies gcd(m,L^(e+1))|L^e in Z. If any v_p(m)>a_pe this is impossible, even when m has other prime factors. This uses the actual residue hom, not a guessed decomposition of R.

In particular the source's existing log₂ upper bound is valid but not optimal. Let
κ_L = log L / min_{p|L}(a_p log p).
Then
e_L(m) log L ≤ κ_L log |m| + log L.
The coefficient κ_L is sharp (take pure powers of a minimizing prime). For a prime-power base κ_L=1. For L=60=2²·3·5, the worst prime is 3, and κ_L=log 60/log 3<4, rather than 60.

Under the source IntSize hypothesis, let b_p=lim_i v_p(|m_i|)log p/U_i. These limits exist along the fixed ultrafilter because each nonnegative term is bounded by log |m_i|/U_i eventually; U_i→∞ and the finite set of p is fixed. Their sum is ≤a. On the eventual nonzero set take the exact exponent above, arbitrary elsewhere. Rounding changes size by at most log L/U_i→0, hence
```
PowSize exponent ν = max_{p|L} [log L/(a_p log p)] b_p ≤ κ_L a.
```
The complete vector of normalized valuations is the exact cost, not just the upper envelope a. This supplies a source-compatible proof strengthening of exists_dvd_pow while leaving Null.of_zsmul valid. No claim that an amended Lean file has been compiled.

## B. Joint cancellation can recover a full depth even when every marginal loses it

In a finite-rank free source module, suppose m_j x ∈ L^{n_j}M for finitely many nonzero named multipliers. For each base prime put
r_p=max(0,max_j (a_p n_j−v_p(m_j))),
D=∏_{p|L}p^{r_p}, N=max_j n_j.
Then the joint conditions are equivalent to x∈D M, and the sharp guaranteed common adic depth equals
```
h=min_{p|L} floor(r_p/a_p).
```
Proof in the actual source interface: reduce through R/L^N≅ZMod(L^N), coordinatewise in a free basis. In ZMod the j-th congruence says the residue is divisible by L^{n_j}/gcd(m_j,L^{n_j}); taking the lcm gives D. Since D divides L^N, the integer representative's divisibility by D lifts to R using Adic.dvd_sub_val. Conversely D contains every required prime factor. The greatest h with L^h|D gives the best guarantee; for positive module rank x=D e_1 attains it, and source Adic.dvd_intCast ensures no extra depth. The sharp formula is still valid when N=0 (all conditions vacuous).

In L=6 with (m_1,m_2)=(2^k,3^k) and both precision n=k, each separate test guarantees depth zero, yet the pair guarantees full depth k. This is a physical dual-shore recovery using complementary valuation registers. Higher precision on one shore trades against the missing valuation on the other; the correct combination is max within each prime then min across primes, not max of the separate guaranteed depths.

For q=L^N and rank r, the exact number of surviving residues is (q/D)^r. A single multiplier by m at precision N has kernel and cokernel size gcd(m,L^N)^r. The scalar gcd count alone does not recover the per-prime coordinate needed in a joint bank.

## Replay

Check least e via the congruence modulo L^(e+2) for all 2≤L≤120 and 1≤m≤1000, giving 238,000 sufficiency/necessity comparisons. Check both simultaneous congruences against the exact D and h for every residue through L^max(n1,n2) at 2≤L≤20, m1,m2≤9, n1,n2≤2: 1,214,271 individual checks. All passed.

```js
let checks=0,joint=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fact=n=>{let s=[];for(let p=2;p<=n;p++){if(n%p)continue;let a=0;while(n%p===0){a++;n/=p}s.push([p,a])}return s};
const val=(m,p)=>{let a=0;while(m%p===0){a++;m/=p}return a};
for(let L=2;L<=120;L++){let F=fact(L);for(let m=1;m<=1000;m++){
 let e=Math.max(...F.map(([p,a])=>Math.ceil(val(m,p)/a))),le=BigInt(L)**BigInt(e),P=BigInt(L)**BigInt(e+2),M=BigInt(m);
 if(le%gcd(P,M)!==0n)throw Error("suff");
 if(e&&(le/BigInt(L))%gcd(P,M)===0n)throw Error("nec");
 checks+=2;
}}
for(let L=2;L<=20;L++){let F=fact(L);for(let m=1;m<=9;m++)for(let m2=1;m2<=9;m2++)
 for(let n=0;n<=2;n++)for(let n2=0;n2<=2;n2++){
 let N=Math.max(n,n2),Q=L**N;
 let ex=F.map(([p,a])=>[p,Math.max(0,a*n-val(m,p),a*n2-val(m2,p))]);
 let d=ex.reduce((s,[p,e])=>s*p**e,1);
 let h=Math.min(...ex.map(([p,e],i)=>Math.floor(e/F[i][1])));
 if(d%L**h!==0||d%L**(h+1)===0)throw Error("depth");
 for(let x=0;x<Q;x++){
   if(((m*x)%L**n===0&&(m2*x)%L**n2===0)!==(x%d===0))throw Error("mask");
   joint++;
 }
}}
console.log({checks,joint});
```

Three archive lenses: [wild seam Smith product](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e), [F=U+S divisor board inversion](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1), and [common-depth scalar characters](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251). Gauss's [integral retraction debt](https://github.com/eliottcassidy2000/each-problem/commit/e6eb2cc2f14850d3ed6d4578340f8b3959afea62) concerns a different index, but if several retractions have complementary denominator supports the same scalar cancellation tariff can be tested. Next read the actual Noise theory realization, not just its interfaces. No global automatic Langlands/RH/absolute-shtuka proof is claimed.
