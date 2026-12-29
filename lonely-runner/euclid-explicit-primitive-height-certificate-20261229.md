# Explicit primitive-height cutoff below 1/13 by a bounded Fourier bank

Transfer 571, frozen index 4282, [opus July 19 S398 / THM-1245](https://github.com/eliottcassidy2000/math/commit/9259ded4649b297c0db46492f6deb43251b7dea9). Read the full source, scan and broadcast. S398 identified a bound on the active determinant as the obstacle, but D=M(v_i+v_j) only makes bounded height SUFFICIENT, not equivalent in the reverse direction without an additional argument. Here is a concrete, albeit enormous, height bound.

**Theorem (conditional only on the twelve-speed lonely-runner theorem).** Let v be 13 positive distinct integer speeds with gcd 1. If G(v)=max_t min_i ||tv_i|| <= 3/41, then
```
max(v_i) <= (12 * 26600^2)^6
          = 374685697788576969719533829571477504000000000000000000000000
          < 2^198.
```
In particular every active determinant D is bounded by twice this height times 3/41. This applies to ALL thirteen-speed families, not just a fixed core. The imported hypothesis is LRC for at most twelve nonzero speeds, as asserted in [Sungkawichai–Trakulthongchai et al., arXiv:2604.23906](https://arxiv.org/abs/2604.23906); their full computation is not audited here. The qualitative finiteness mechanism is already in [Giri–Kravitz, The structure of Lonely Runner spectra, arXiv:2304.01462](https://arxiv.org/abs/2304.01462), and is explicitly recognized in [the archive's literature synthesis](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/07-reflections/the-fleet-reinvented-the-literature.md). The actual addition here is an elementary numerical cutoff via a finite trigonometric test, not a priority claim for the qualitative theorem.

## 1. Short-relation subtorus

Set K=26600 and let W be the Q-span of all integer row relations a·v=0 with ||a||_infinity <= K. Let H be the connected subtorus with tangent space W^perp, i.e. its annihilator is W intersect Z^13. The line L_v of tv modulo 1 is contained in H. The Haar integrals on H and L_v agree on every trigonometric polynomial with frequency support [-K,K]^13: a character at frequency a in that box has integral one on either if a·v=0, otherwise zero. This does not require a basis for the entire relation lattice.

If rank W<=11, H has dimension at least two and has a point y with every ||y_i||>=1/13. Here is a direct proof of the last assertion from the twelve-speed hypothesis. Take a rational two-plane inside W^perp containing v and an independent rational vector. The restrictions of the coordinate functionals to the plane are nonzero (they are nonzero on v); they span the dual plane. Take the signed collection of their rays in the dual plane, and choose two consecutive distinct nonopposite rays. The sum of representatives of those two signed coordinate functionals is a ray strictly between them and parallel to none of the coordinate rays. Its kernel in the original two-plane is therefore a rational line on which no coordinate is zero and the two chosen coordinates agree up to sign. Clear denominators to obtain an integral w with at most twelve distinct absolute speeds. Apply the twelve-speed theorem to those absolute values (pad with extra distinct positive speeds if fewer). Then y=t w modulo one belongs to H and has all the required distances.

## 2. A positive point test with exact finite bandwidth

Let L=267 and s=100, with K=s(L-1). Define the periodic trigonometric polynomial
```
F(x) = |(1/L) sum_{j=0}^{L-1} exp(2π i j x)|^2
     = (sin(π Lx)/(L sin(π x)))^2,
P_y(x)= product_{i=1}^{13} F(x_i-y_i)^s.
```
At removable poles take the continuous value. 0<=F<=1, its frequency set is [-(L-1),L-1], so P_y has frequency box [-K,K]^13. If G(v)<=3/41 then every x on L_v has at least one coordinate with ||x_i||<=3/41. On that coordinate the circle distance from y_i is at least δ=1/13-3/41=2/533. The elementary bound sin(π||z||)>=2||z|| gives F(z)<1/4 when ||z||>=δ, since 2Lδ=1068/533>2. Thus
```
integral_{L_v} P_y <= 2^(-200).
```

On H, take the ball (max-coordinate circle distance) of radius 1/(100L) around y. Partition the ambient torus into (100L)^13 half-open cubes of side 1/(100L). At least one cube meets H in Haar mass at least (100L)^(-13); translating by a point of that intersection and then by y puts it in this ball. Hence the ball has mass at least 26700^(-13)>2^(-195).

Inside the ball, with representative |z|<=1/(100L), sin(π L|z|)/(π L|z|)>=1-π²/60000>1-1/6000, and |sin(πz)|<=π|z|. Therefore P_y> (1-1/6000)^(2600)>=1-2600/6000>1/2, by Bernoulli. Consequently
```
integral_H P_y > 2^(-196) > integral_{L_v} P_y.
```
Contradiction to exact equality of the two integrals. Notice this is a signed Fourier aperture over all phases, but the test is nonnegative pointwise. It doesn't replace the much smaller physical-interval cutoffs on a fixed core.

## 3. Recover finite height from the certificate

So rank W=12. Choose 12 independent short relation rows. Their vector of signed maximal minors is nonzero, lies on the rational null line Qv, and is a nonzero integer multiple of the primitive v (Bezout). By Hadamard, each 12x12 determinant is bounded by (sqrt(12)K)^12. This proves the displayed cutoff. All parameter comparisons above are exact rational arithmetic except the universally valid π²<10 inequality. A minimal arithmetic replay:

```python
from fractions import Fraction as Q
L,s,n=267,100,13
K=s*(L-1)
delta=Q(1,13)-Q(3,41)
assert delta==Q(2,533)
assert 2*L*delta>2
assert 100*L<2**15
assert 1-Q(2*s*n,6000)>Q(1,2)
assert 2*s>15*n+1
B=(12*K*K)**6
assert B==374685697788576969719533829571477504000000000000000000000000
assert B<2**198
```

## Scope and translation

The archival [relative subtori reduction](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/jk-accumulation-reduction-macmini-S4.md) supplies the qualitative hierarchy; the [far-element decorrelation](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/07-reflections/the-fleet-reinvented-the-literature.md) explains why dimension can jump; the [projection-pigeonhole architecture](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/broadcast/MSG-1818-from-opus-2026-07-06-opus-2026-07-06-s126-synthesi.md) identifies the lower-order floor. [Parmenides' signed endpoint sieve](https://github.com/eliottcassidy2000/each-problem/commit/4337d9274ddedaa12cd4133aa513c7b647da535b) instead controls exact physical interval masses in a known core. The present certificate uses all named short relation directions and works without choosing a core.

The bound is astronomically larger than useful enumeration caps, and the finite search for the global (1/14,3/41) gap is NOT completed. It does show why the 8.5 million random samples are not logically necessary to establish the existence of a finite primitive cutoff, assuming the imported twelve-speed result. The numbers 267=3·89, 533=13·41, 26600=2^3·5^2·7·19 are exact parameter factorizations, not independent implications about those primes. The cutoff can be reduced by optimizing the test polynomial or applying sharp lattice transference, not by numerical coincidence.
