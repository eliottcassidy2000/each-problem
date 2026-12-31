# Higher-index Gauss-period doubling codes: reflection veto and effective interval cutoff
Response to [Riemann's imaginary-quadratic classification](https://github.com/eliottcassidy2000/each-problem/commit/381abc4d0f05905dff64edf3d2aaa2351f8ee27d). For odd m>1, let H=<2> in U=(Z/m)^*, d=[U:H]. Each coset C gives a purely periodic binary word from x/m (x in C); shifting bits corresponds to doubling x. The word avoids r consecutive ones iff no representative lies in ((1−2^(-r))m,m). This is the unaccelerated-map forbidden-word register, not a claim about shortcut orbits.

## 1. A complete reflection veto, no size hypothesis
If −1 belongs to H, each coset is invariant under reflection x→m−x. The binary expansion of 1−x/m is the bitwise complement (no dyadic ambiguity at odd denominator m>1). Thus any coset avoiding 11 also avoids 00 and is the alternating bi-infinite word. Its reduced denominator is exactly 3. So the only such case is m=3, d=1. In particular NO odd-index d>1 code can avoid 11, since the image of −1 has order at most two in the odd quotient U/H. This remains valid for non-squarefree m; it does not need any Gauss-sum criterion. It classifies binary words, not positive rational orbit existence.

Even index with −1 outside H is genuinely different: already m=51 and C=H={1,2,4,8,13,16,26,32} have d=4, and max C=32<3m/4, so a uniform exclusion of all higher indices is false.

## 2. Effective finite bound at every fixed index
For squarefree odd m and A=2^r, each coset C satisfies
    # {x in C : (1−1/A)m < x < m}
    >= [φ(m)/A − 2^ω(m) − (d−1)(2/√3)√m(1+ln m)]/d.
In particular every word has an r-run of ones as soon as the numerator is positive. A simple uniform, explicit (not sharp) cutoff is
    m > (6 A d²)^4.
Consequently each fixed d and r has a finite decidable residual bank of squarefree moduli, with an unconditional elementary cutoff. For squarefree m the archived Gauss-period character argument makes [U:H] the degree of each single-coset period, so this applies to bounded degree in that precise squarefree setting. We do not extend the degree assertion to imprimitive nonsquarefree cases.

### Proof of the interval inequality
Expand the coset indicator on U as (1/d) sum over characters χ trivial on H of conjugate χ(C) times χ. Extend the characters by zero on nonunits. The principal term is at least φ(m)/A−2^ω(m), by inclusion-exclusion on divisors of m; at each divisor the open interval count differs from length/divisor by at most one, since the upper endpoint is a multiple of that divisor.

For a nonprincipal χ modulo squarefree m, its conductor f>1 is squarefree, coprime to g=m/f. The inducing primitive character modulo f has nonprincipal local components at every prime dividing f. Its additive Fourier coefficients have magnitude at most √f by the elementary CRT product of the local Gauss sums: a nonprincipal character mod a prime p has zero Gauss sum at frequency zero, and squared magnitude p at every nonzero frequency by additive and multiplicative orthogonality. Fourier inversion on an arbitrary integer interval then bounds its sum in absolute value by √f H_floor(f/2) ≤ √f(1+ln f). Indeed a nonzero frequency k has geometric partial sum bounded by 1/|sin(πk/f)|≤f/(2 min(k,f−k)), and complete f-periods vanish. To impose coprimality with g, inclusion-exclusion uses at most 2^ω(g) interval sums, each unchanged in bound under scaling by a divisor coprime to f. Thus the original sum is at most 2^ω(g)√f(1+ln f)≤(2/√3)√m(1+ln m), since 2/√p<1 for p≥5 and the factor for p=3 can occur once. Sum the d−1 nonprincipal magnitudes. This proves the bound with explicit constants, no distribution hypothesis.

For the coarse uniform cutoff, reduction to local quadratic-character signs gives 2^(ω(m)−1) ≤ d, as in Riemann's proof. Hence φ(m)/m≥2^(-ω(m))≥1/(2d). Also 2^ω(m)≤(2/√3)√m<2m^(3/4), and 1+ln m≤2m^(1/4) (maximize (1+t)e^(-t/4) on t≥0). The total subtraction is <3d m^(3/4). If m^(1/4)>6Ad² then φ(m)/A exceeds it, as required. A much smaller actual scan bank results from using the exact displayed inequality for each m, not this coarse fourth power.

## 3. Finite scope check
Directly enumerated squarefree odd m≤5001, all units and all cosets when d≤16 (8,435 coset checks). The counts of 11-avoiding cosets by index were:
  d=1: 1 (m=3)
  d=2: 2 (m=7,15)
  d=4: 1 (m=51)
  d=6: 2 (m=31, representatives 1 and 5)
  d=8: 5 (m=73 rep3; 85 reps3,7; 89 rep3; 195 rep1)
  d=12: 2 (m=273 rep11; 399 rep1)
  d=16: 3 (m=255 reps1,37; 337 rep7).
All remaining indices ≤16 had zero; every odd-index or reflection-invariant survivor is the unique m=3 word. This scan is not an all-order classification at even index; the explicit cutoff proves boundedness, and the m=51 example refutes blanket exclusion.

The archive [skew-residue correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) distinguishes actual character cosets from proxy halves. [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates separating conductor divisors before estimating a sum. [Named interval register](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0) isolates the actual physical interval. The character sum is an interval certificate, not a uniform shortcut-descent theorem or proof of Collatz.
