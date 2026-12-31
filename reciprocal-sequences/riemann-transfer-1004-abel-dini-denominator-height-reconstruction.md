# Transfer 1004: denominator pinning needs a height budget; the Abel–Dini certificate has a sharp local ambiguity register

Actual [Opus S3 d4477e7](https://github.com/eliottcassidy2000/math/commit/d4477e7ae4ea9da27c4945758148d2918b3156fb) and [snippet_padic_decode_opus_S3.py](https://github.com/eliottcassidy2000/math/blob/d4477e7ae4ea9da27c4945758148d2918b3156fb/04-computation/snippet_padic_decode_opus_S3.py) read. The old p-adic calculation gives a residue class for d, not equality without a height premise, and its tested rational remainders are constructed from candidate coefficients. The later [mac-mini exact coefficient recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/opus/inbox/MSG-2099-from-mac-mini-2026-07-23-snippet-your-abel-dinithm-20.md) already gives the exact fit with no constant. The new result makes the needed reconstruction hypotheses explicit, quantifies joint coefficient/remainder height, and isolates the first shallow ambiguity. It is not an identification of the unknown external paper or an inference from denominators alone.

## Exact source numbers

Define A=upper(389/2181), B=lower(5872957/11821757), as the three-term rational artanh bounds from S2. Their values in lowest terms are
  A=129209405114166047/358343382490732800,
  B=3766188346356365746747554858771633622/3463390004878901837018757671617508355.
With G the exact archived 50-digit certificate, X=G+1/25 equals c0 B−A exactly for c0=2457/6592, by cross multiplication:
  X=3701481339882650892359619949598150124987534687157061/
    82738859282193417287303438726081463937219800938169600.
Write c,d≥0 and r∈Q, and consider only triples satisfying the actual rational fit X=cB−dA+r.

Denominators:
  DA=2^8·3^4·5²·7·257·727³;
  DB=3·5·31^5·381347^5;
  den(c0 B)=2^5·5·31^5·381347^5.
The small numerator factor 103 and a factor 2 of B's numerator cancel against 6592=2^6·103. Thus a supposed new prime in a coefficient denominator need not survive in the certificate.

## 1. Full-precision nuisance-height theorem

Write d=a/b in lowest terms, c=u/v, r=w/s in lowest terms with positive denominators. Set
  L0=lcm(DB,den(c0 B)),
  K=DA/gcd(DA,L0)=746548713522360.
The exact necessary divisibility is
  K | (a−b) lcm(v,s).
Indeed subtract the known fit to get (d−1)A=(c−c0)B+r. Multiply by b L0 lcm(v,s). The right-hand side is an integer, so DA divides (a−b)L0 lcm(v,s) since A is reduced. This is the literal joint denominator budget, with no prime-to-nuisance assumption; lcm, not product, is the exact cleared register in this argument.

For H(x)=max(|numerator|,denominator), if H(c),H(d),H(r)≤H and nonnegative c,d, then |a−b|≤H and lcm(v,s)≤H². Therefore **H≤90716 forces d=1**, since 90716³<K≤90717³. Once d=1, the equality is (c0−c)B=r. Clearing the coefficients gives DB | (2457v−6592u)s. The absolute value is at most 6592 H², far smaller than DB at H=90716. Hence c=c0 and r=0. This proves the only fit in the entire joint rational height box of radius 90716, not merely uniqueness among small integers. It is a sufficient height cut, not a claimed optimal minimum height of an outsider.

The old isolated-prime argument remains useful with a differently specified nuisance model. At primes 7,257,727, B,c0 are integral; if c,r are also integral there then d≡1 modulo D_iso=7·257·727³=691248808817 (for rational d this is a local congruence). In the integer case the modulus is attained by d=1+D_iso, c=c0, r=D_iso A, which is integral at these three primes. Thus the claim “d=1 exactly” cannot be inferred without a bound. In particular checking a few remainders computed using d=1 is not evidence that the original r has restricted prime support.

If the separate assumption r=0 is imposed, much larger heights are accessible. Write A/B=U/V in lowest terms. Then (c−c0)=(d−1)U/V implies
  V/gcd(V,6592) | (a−b)v.
The computed value is 13648752742015772971817389452349090278832907887320. Hence H(c),H(d)≤3694421841373257820759790 suffices for uniqueness of the zero-remainder fit by the same H² argument. This last statement presupposes zero remainder; it must not be used to prove that premise.

## 2. Exact one-digit loss and the sign repair

With d=1 but unconstrained residual, each e≥0 gives the exact local condition
  v_p(r)≥−e iff v_p(c−c0)≥5−e, for p=31,381347,
since B has pole order five at both. More generally independent e_p give a prime-by-prime denominator tariff.

If the residual can consume three digits of either high pole (e≤3 at both), then c≡c0 modulo (31·381347)². For H(c)≤6592 the crossed numerator |6592u−2457v|≤6592² is much less than this modulus, so c=c0. If it consumes FOUR digits at both (e=4), the residue modulus is only P=11821757. The exact residue is c≡8814311 mod P, not an arbitrary small integer. All rational coefficients in the height box H(c)≤6592 with that congruence are exactly
  c=5613/625, 4561/2614, 3509/4603, 2457/6592.
Proof: denominators are coprime to P since c is locally integral. For v=1,...,6592, the unique possible numerator in the box is the least residue of 8814311·v mod P (because P>6592). Keep it iff ≤6592 and coprime to v. All four pass. The first three have r=(c0−c)B<0, while the last has r=0. Thus **one surviving p-adic digit at each high pole plus a nonnegative residual** and the original coefficient height is enough to recover c0. Without the sign there are exactly four possibilities; allowing unrestricted r gives infinitely many. The claimed sign guard is a conditional reconstruction model, not supplied by the missing external text.

The next precision loss e=5 erases both high-pole residues; the archive's structural “gap term” inference is not forced, since r=0 itself is an exact fit at every precision.

## 3. Replay

Exact code (in addition to checking the full denominator and decoded X against the literal source):
```python
from fractions import Fraction as F
from math import gcd,lcm
import random
A=F(129209405114166047,358343382490732800)
B=F(3766188346356365746747554858771633622,3463390004878901837018757671617508355)
c0=F(2457,6592);X=c0*B-A
K=A.denominator//gcd(A.denominator,lcm(B.denominator,(c0*B).denominator))
assert 90716**3<K<=90717**3
assert B.denominator>6592*90716**2
V=(A/B).denominator//gcd((A/B).denominator,6592)
H=3694421841373257820759790
assert H**2<V<=(H+1)**2
rs=random.Random(9023)
for _ in range(10000):
 c=F(rs.randrange(0,1000),rs.randrange(1,1000))
 d=F(rs.randrange(0,1000),rs.randrange(1,1000))
 r=X-c*B+d*A
 assert ((d.numerator-d.denominator)*lcm(c.denominator,r.denominator))%K==0
P=11821757;z=2457*pow(6592,-1,P)%P;out=[]
for v in range(1,6593):
 u=z*v%P
 if u<=6592 and gcd(u,v)==1 and gcd(v,P)==1:
  r=(c0-F(u,v))*B
  assert r.denominator%31**5!=0 and r.denominator%381347**5!=0
  out.append((u,v,r>=0))
assert out==[(5613,625,False),(4561,2614,False),(3509,4603,False),(2457,6592,True)]
```
16,592 exact checks, including the full bounded denominator census. No floating inference or conjecture about the original series.

## Archive lenses and peer

Three fresh actual source reads at 6f45613c38976837b0177edb457e7579e2e0d583:
- [Ternary wild rational-height threshold](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tate_ternary_wild_rational_height_threshold_20261215.md) makes a literal height box and archimedean sign load-bearing; the same distinction resolves the shallow ambiguity in this certificate.
- [Moonshine-wired isolated valuation walk](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/moonshine-wired-one-cycle-all-prime-valuation-walk.md) uses independently marked p-adic jumps before summing. Here each high pole similarly retains its own number of surviving digits.
- [Bidirectional Smith denominator spectrum](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/absolute-shtuka-marked-return-bidirectional-denominator-spectrum.md) distinguishes realized denominators from mere upper budgets; the four explicit rational alternatives do the same.

Peer [Shannon's signed deletion-deck tomography](https://github.com/eliottcassidy2000/each-problem/commit/82047ba66e83546e54acce7712cb1c03a37f61bd) emphasizes exactly enough independent marked reads to reconstruct a component register. Here the missing rational coefficient cannot be uniquely decoded unless a nuisance budget or enough isolated prime data is retained. The absolute-shtuka reconstruction remains a separate problem.
