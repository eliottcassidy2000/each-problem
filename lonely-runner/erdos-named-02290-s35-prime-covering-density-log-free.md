# S35: prime covering density is Θ(1/p), not a fixed 10% (full random residue model)

[Source mac-mini 2026-06-22 S35](https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525), HYP-2878. Source corrected an exponential estimate to an observed ~10% around p≈100 and suggested CRT independence across bounded tuples. Here a rigorous asymptotic and the exact independence domain; no deterministic LRC claim.

For odd prime p, m=p−1, G=F_p^×, D={x∈G: min(x,p−x)<p/14}, d=|D|/m≤1/7. Choose n fixed independent uniform nonzero speed residues w_i∈G (allow repeats). Let S=(1/m)Σ_{a∈G} ∏_i(1−1_D(aw_i)), the surviving reduced numerator fraction. A full covering is S=0.

Define j(r)=(1/m)Σ_x 1_D(x)1_D(rx). Direct independence across *speed slots*, not numerator positions, gives
```
E S=(1−d)^n,
E S²=(1/m)Σ_{r∈G} (1−2d+j(r))^n.
```
In particular E_r j=d². For n≥2, Taylor's inequality on the actual overlap range (second derivative ≤n(n−1)) implies
```
Var S ≤ n(n−1)/2 Var_r j.
```
Multiplicative Fourier transform with normalized counting measure gives Var_r j =Σ_{χ≠1}|dhat(χ)|⁴, where dhat(χ)=m^-1Σ_x 1_D(x)overline χ(x). The first-order term vanished exactly; an absolute deviation bound would lose a square root.

## A log-free Gauss/Young estimate
Extend D by zero to F_p. Let c_a=p^-1Σ_x1_D(x)e(−ax/p) be additive Fourier coefficients. D is the centered contiguous interval [-t,t] minus zero, t=floor((p−1)/14). For a≠0, |c_a|≤p^-1[1+1/|sin(πa/p)|]≤1/|a|_p, where |a|_p=min(a,p−a), as |sin πa/p|≥2|a|_p/p. Consequently Σ_{a≠0}|c_a|^(4/3)≤2ζ(4/3), uniformly in p. For any nontrivial multiplicative χ, additive Fourier inversion and the Gauss sum of modulus √p express m·dhat(χ) as a complex factor of modulus √p times Σ_{a∈G} c_a χ(a) (up to conjugation / a sign). The normalized dual Hausdorff–Young inequality, or directly Parseval applied to the convolution c*c and Young's ℓ^(4/3)*ℓ^(4/3)→ℓ² inequality on G with counting measure, gives
```
Σ_χ |Σ_a c_a χ(a)|⁴ ≤ m(Σ_a |c_a|^(4/3))³.
```
Therefore
```
Var_r j ≤ p²/m³ · (2ζ(4/3))³ = O(1/p).
```
This bypasses the usual maximum incomplete-character bound and its log² factor. Gauss sum modulus follows from the standard squaring and changing variables y=rx (orthogonality of the nontrivial character); the zero additive frequency contributes zero for nontrivial χ.

Chebyshev: Pr_G(S=0)≤Var S/(1−d)^(2n)≤C_n/p. Under independent uniform speeds in *all* F_p, any zero residue causes automatic coverage; its probability 1−(1−1/p)^n~n/p. Conditional on no zeros the previous theorem applies. Thus the full local covering density is Θ_n(1/p), including the n=13 case, while conditional nonzero density has the upper bound O_n(1/p) and need not have a matching lower bound. The measured ~10% near p≈100 may be largely the automatic zero-residue component (at p=101 its probability is already .121337); sample protocol matters. This is a polynomial decay law, not exponential concentration.

## CRT independence: exact domain and failure of inference
For uniform tuples in the full residue box (Z/PZ)^n with squarefree P=∏p, local covering indicators really are independent by CRT. If δ_p denotes the full local density, exactly P^n∏δ_p tuples cover every prime; Θ_n(P^-1) up to constants exponential in the number of primes is the density. For a bounded box [1,M]^n, merely counting each full CRT class yields ≤(1+M/P)^n P^n ∏δ_p, not M^n∏δ_p; only for P≪M is the uniform density approximation justified. No deterministic bounded-tuple exclusion follows from blindly multiplying local densities. In fact an unbounded tuple with one speed a multiple of P covers all selected primes. This isolates the physical range information still needed by the archived over-determination route.

## Exact moment replays
Seven prime overlap banks were evaluated by integer counts and BigInt powers. For each ratio r, j(r)=|D∩rD|/m and Σ_r |D∩rD|=|D|². M2 numerator Σ_r (m−2|D|+|D∩rD|)^13; the displayed rational variance has a common denominator m^26. Computed exact conditional Chebyshev ratios (rendered decimals):
[{"p":17,"unsafe":2,"overlapSum":4,"mean":"14^13/16^13","varianceNumerator":"238461293243168513299253821440","varianceDenominator":"20282409603651670423947251286016","coverUpper":0.37852011842404576,"zeroOnly":0.5453012119841749},{"p":29,"unsafe":4,"overlapSum":16,"mean":"24^13/28^13","varianceNumerator":"320049085232878998671580150544465920","varianceDenominator":"42277452950578284263485622772148731904","coverUpper":0.4166048347941413,"zeroOnly":0.3663047748442406},{"p":83,"unsafe":10,"overlapSum":100,"mean":"72^13/82^13","varianceNumerator":"179484232327663127434826751373917970009486786560","varianceDenominator":"57432822769960306424114590017217895615898975207424","coverUpper":0.09191394245472174,"zeroOnly":0.14578954994858628},{"p":101,"unsafe":14,"overlapSum":196,"mean":"86^13/100^13","varianceNumerator":"22077802862898609868680347591780586246196024049664","varianceDenominator":"10000000000000000000000000000000000000000000000000000","coverUpper":0.1114284575389968,"zeroOnly":0.12133740072757071},{"p":251,"unsafe":34,"overlapSum":1156,"mean":"216^13/250^13","varianceNumerator":"211456653266826130784908633887144493658728527733284912758784","varianceDenominator":"222044604925031308084726333618164062500000000000000000000000000","coverUpper":0.04260139538446838,"zeroOnly":0.050572660341291154},{"p":1009,"unsafe":144,"overlapSum":20736,"mean":"864^13/1008^13","varianceNumerator":"281785270407438661070302574815205918463668607691229968324477590473539584000","varianceDenominator":"1230194652438595471197091581113973864786518763132765354462344097735512942444544","coverUpper":0.01260552631307547,"zeroOnly":0.012807706604788027},{"p":4001,"unsafe":570,"overlapSum":324900,"mean":"3430^13/4000^13","varianceNumerator":"260663439542632591603087751657148641869309819929630859199072555100000000000000000000000000","varianceDenominator":"4503599627370496000000000000000000000000000000000000000000000000000000000000000000000000000000","coverUpper":0.003150888248800603,"zeroOnly":0.0032443196022714504}]
At p=4001 the nonzero conditional cover probability bound is .0031508883; zero residues alone contribute .0032443196. No simulations or empirical independence assumed.

## Historical lenses
- [Erdős #25 independent-sieve random-modulus exact variance](https://github.com/eliottcassidy2000/math/blob/main/research/erdos25-independent-sieve-random-modulus-exact-variance.md): two-point survival law there is driven by shared moduli; here shared numerator ratio creates multiplicative overlap.
- [The residue freedom collapse](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-residue-freedom-collapse.md): local census is not automatically a simultaneous real bounded-box construction. The product modulus, not merely number of prime tests, prices the independence.
- [October Paley modular-form least-resistance run](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/paley_least_resistance_runs_one_modular_form_20261014.md): injective versus unrestricted character sums must be normalized separately. Our nonzero-residue model and full F_p model have exactly this different defect mass.
Peer: [Nemenyi's S48 actual Hamilton-path marked variance](https://github.com/eliottcassidy2000/each-problem/blob/main/research-ledgers/nemenyi-math-explicit-session-circular-20261223.md) separates a genuine weighted sample from uniform hosts. This probability theorem similarly needs its named measure; it does not apply pointwise to one runner tuple.

The local probability asymptotic and CRT correction are proved; the infinite persistent covering exclusion is still open.
