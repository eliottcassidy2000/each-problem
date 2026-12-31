# S156 audit: pair circuits, joint quarter-threshold law, and a uniform Fourier certificate

Actual source: [mac-mini S156, HYP-8620](https://github.com/eliottcassidy2000/math/commit/15b3ac6e88fbeb41f568d5028f7bf5ecdeaddb1b), full reflection, script, output and handoff. The source's four raw truncated-sinc numerical comparisons all report False, although its trigonometric-polynomial Fourier identity is correct. Its distinction between support-minimal relations and first-return atoms needs a correction.

## 1. Signed lattice versus conformal atoms

For positive integer speeds v, divide by their gcd and choose any integer u with u·v=1. For every k with k·v=0,

k = Σ_{i,j} k_i u_j (v_j e_i−v_i e_j).

Each parenthesized vector is an integer multiple of its primitive pair circuit. Thus those circuits generate the full signed relation lattice integrally; it is not merely a rational-span assertion. But signs and multiplicities can cancel in this expression. For v=(1,2,3), the vector (1,1,−1) is conformally indecomposable: no nonzero proper vector with the same coordinate signs and bounded absolute coefficients is balanced. The pair-circuit assertion concerns minimal support, not first-return atoms or the nonnegative monoid in a selected orthant. This is exactly the distinction in [S154](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a).

## 2. Entire named pair laws fail to detect tightness

Let g(t)=1_{||t||>1/4}. Haar t on the unit circle gives mean 1/2 for every nonzero integer speed. For speeds a,b with different 2-adic valuations their safety bits are independent: translating by 1/2^{min(v₂(a),v₂(b))+1} toggles the lower-valuation safety bit and keeps the other fixed.

For equal valuations, remove gcd and denote the reduced odd coprime speeds by A,B. The centered covariance is χ₄(A)χ₄(B)/(4AB), where χ₄ is the nontrivial character modulo four. Indeed the centered Fourier coefficient at nonzero k is −sin(πk/2)/(πk), so the two-factor Fourier sum (absolutely convergent) over (Bℓ,−Aℓ) has this value by Σ_{ℓ odd, ℓ nonzero} ℓ⁻²=π²/4. In particular pairwise independence of the entire bank occurs iff the 2-adic valuations are distinct, and then it implies mutual independence: each nonempty centered product has a unique lowest-valuation speed, and that same translation negates it. This special quarter-threshold fact is not a generic claim for other thresholds.

Now fix the three named speeds (1,3,j) with j positive even. Every member has the same complete collection of named pair distributions: P(g1=g3=1)=1/6, P(g1=gj=1)=P(g3=gj=1)=1/4, and all singles equal 1/2. Yet the entire triple mass is

M(j)=1/12+σ(j)/(6j),

where σ=-1 for j ≡ 2,4 mod12, +1 for j ≡8,10 mod12, and 0 for j ≡0,6 mod12. Proof: simultaneous safety for speeds 1 and 3 is exactly the open interval (5/12,7/12). As j even, translating the center 1/2 gives integer phase, hence M(j)=(2/j)∫₀^{j/12}g(x)dx. Split full periods and the remaining fraction of a period. The displayed formula is immediate. In particular the tight (1,3,2) has zero strictly safe mass, while (1,3,4) has 1/24; all pair marginals coincide. Pair-level inclusion-exclusion predicts M=1/12 when the centered three-way term is omitted, and the three-way term is exactly σ(j)/(6j). So even the correct complete pair statistics cannot settle the three-runner covering-nullcone boundary. This does not contradict the full marked relation lattice, which determines the entire direction.

Exact grid replay for all 500 even j≤1000: q=12j; sampling the q open cell midpoints is exact since every speed's quarter-threshold endpoints lie on that grid. The count equals j+2σ(j), without failures.
```js
for(let j=2;j<=1000;j+=2){
 const q=12*j;let cnt=0;
 for(let i=0;i<q;i++){
  if([1,3,j].every(s=>{const z=(2*i+1)*s%(2*q);return 2*z>q&&2*z<3*q})) cnt++;
 }
 const r=j%12,d=(r===2||r===4)?-1:(r===8||r===10)?1:0;
 if(cnt!==j+2*d)throw Error([j,cnt]);
}
```

## 3. Replace raw sinc truncation by a certified finite relation read

For any threshold δ∈[0,1/2] and any n positive integer speeds, let f=1_{||t||>δ}. Write Fejér F_m(t)=m⁻¹(sin(πmt)/sin(πt))², m≥2, and J_m=F_m²/∫F_m². Then J_m≥0, integral one and Fourier support |k|≤2m−2. Set f_m=f*J_m. The finite Fourier relation read
S_m(v)=Σ_{k·v=0, |k_i|≤2m−2} ∏ᵢ f̂(k_i) Ĵ_m(k_i)
is exactly ∫∏f_m(v_i t)dt by orthogonality; no infinite rearrangement is needed. It satisfies the uniform error bound

|M_δ(v)−S_m(v)| ≤ 3n/(2m).

Proof: |f_m|≤1 and product telescoping plus measure-preserving integer dilation bounds the error by n||f−f_m||₁. For any shift u the symmetric difference of a circular interval and its translate has measure ≤2||u||. By the elementary sine lower bound on [−1/2,1/2], F_m(t)≤min(m,1/(4mt²)). Splitting at |t|=1/(2m) gives ∫ ||t||F_m(t)² dt ≤1/2. Parseval gives ∫F_m²=(2m²+1)/(3m)≥2m/3. Thus ||f−f_m||₁≤2∫||t||J_m(t)dt≤3/(2m). Uniform in heights, ratios, threshold, and arithmetic relations. A lower certificate S_m>3n/(2m) proves positive safe mass (strict clearance); a zero limit need not have a finite equality certificate. This is a replacement for the archived numerical truncation, not a new general positive lower bound or sharp Fourier rate.

## Bridges and next test

- [S153 first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): signed linear generation does not preserve conformal decomposition.
- [S154 pair-lattice saturation](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a): bipartite-only pair generators can have a finite primary defect; all pair circuits eliminate that defect.
- [Pair-preserving Fourier screening](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8): cubic information can differ despite coinciding pair reads.
- [Shannon exact interval tariff](https://github.com/eliottcassidy2000/each-problem/commit/64ab9b72057480edc1f19657befbf648e8d27652): a literal certified margin is stronger than a numerical approximation to the same measure. The finite Fourier read is a different (height-independent) certificate, but the needed positive margin is not given universally.

Next: identify a family at the actual n-runner threshold with matching higher-order safety marginals and different strict clearance, or prove that the relevant dependencies are forced by specific named core relations. The quarter-threshold result alone cannot transfer to 1/14 or 1/15.
