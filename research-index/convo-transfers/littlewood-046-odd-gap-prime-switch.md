# Conversation passage 46/93 — prime sum/product switch, exact odd-gap extension

Source: [convo.md](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0D0483V8P9), lines 22,321–22,712, read in full. This passage closes an exponential observer discussion, proposes 3h±2 Chan–Pak closure, notes discriminant -23, then merges Schanuel, multiplication/summation and the 3+5 versus 2+7 Catalan switch. The source's first binary/ternary observation is a selective analytic identity, not a proof of general enumeration or Chan–Pak. Its Schanuel statements are treated conditionally here, since we have not independently audited the claimed recent formal proof. The integer results below need no transcendence conjecture.

## An exact classification of odd-gap opposing sum/product switches

Call two disjoint unordered pairs of distinct primes an odd-gap switch if their sums differ by positive odd D and their products differ in the opposite direction by D. Equivalently, (p+1)(q+1)=(r+1)(s+1). The original D=1 case is the archived unique quartet {2,3,5,7}; its common sum plus product is 23.

**Theorem.** All odd-gap switches, with no upper height restriction, are precisely
{2, 4ab-1} and {6a-1, 2b-1},
where a>=1, b>=2, the four entries are distinct primes, and
D=(2a-1)(2b-3).
The first pair has the larger sum and smaller product. Parametrizations can repeat a quartet when both opposing shifted factors are divisible by 3; deduplicate the unordered second pair.

Proof: if all four primes were odd, the sum difference would be even. Thus exactly one prime is 2. Write the shifted equality as 3(Q+1)=(R+1)(S+1). Both latter factors are even; at least one is divisible by 3. After swapping them if needed write 6a and 2b. Then Q+1=4ab, so Q=4ab-1. Conversely the equality 3*4ab=6a*2b is immediate. Distinct primality forces b>=2 (otherwise 2b-1=1). Subtract sums:
2+(4ab-1)-[(6a-1)+(2b-1)]
=4ab-6a-2b+3=(2a-1)(2b-3)>0.
This proves every assertion, including the sign of the product difference. It also makes an exact finite search for any prescribed D possible by factoring D: for each positive factor r|D take a=(r+1)/2, b=(D/r+3)/2, and test three primes and distinctness. D=1 gives precisely a=1,b=2.

## Prime-gap simplification, with a 3/4 rail and a 12-level register

If D is an odd prime, either a=1 or b=2. In the a=1 branch the other two variable primes must be D+2 and 2D+5. For D>3, if D=1 mod3 then D+2 is divisible by 3; if D=2 mod3 then 2D+5 is divisible by 3. Both impossible. At D=3 the pair repeats the prime 5. The b=2 branch requires 3D+2 and 4D+3; D=3 gives 15 and fails.

Therefore **an odd prime distance D supports a strict switch iff D>=5 and both 3D+2 and 4D+3 are prime**. In that case it is unique, the quartet is {2,3,3D+2,4D+3}. The common sum-plus-product level is
h=12D+11=4(3D+2)+3=3(4D+3)+2.
The two variable primes satisfy 3q-4p=1, with p=3D+2 and q=4D+3. This is an exact positive signed 3/4 affine seam, distinct from a claim of actual Collatz descent. The last equality h=3q+2 matches precisely one of the transcript's desired Chan–Pak arithmetic closure operations, but **does not** assert that a tournament with Hamilton count h has been constructed from one at q. The retained arithmetic label is a concrete target bank, not an existence proof.

The first two prime gaps D=5,7 give variable prime pairs (17,23),(23,31); the common level at D=5 is 71, and 23 is the actual shared label across those consecutive examples. Thus the passage's discriminant number 23 and previous level-11/12 themes acquire an exact arithmetic family rather than a claim that numerical equality transfers an invariant. For a coprime prime-pair winding on a marked torus, genus g=(P-S+1)/2; higher-sum/lower-product pair has genus lower by exactly D. Also the translated product difference is D(t-1) for every switch, generalizing the unique equalizing translate t=1 in the original 23 example.

Infinitude for the prime gaps would be a simultaneous prime-values claim for D, 3D+2, 4D+3 (admissible linear triple, conjecturally infinite by Dickson); not proved. Admissibility: mod2 all odd; mod3 D can be 1; mod5 choose D=2; for p>=7 at most three forbidden residues. The general composite-D bank is larger and includes repeated parametrizations; the proof does not reduce its infinitude to a finite list of seeds.

## Exact checks

For D odd through 1999 factor D and test primality of the corners by trial division. There are 504 valid ordered parameter choices, 368 distinct switches, 284 distinct distances, and 32 prime-distance switches. Independently enumerate prime q<=4D_max+3, factor 3(q+1) over integer factor pairs x<=y, and test x-1,y-1 prime and four distinct; retain only odd differences <=D_max. This returns exactly the same 368 distinct switches (the bound q<=4D+3 follows from q=(r+1)(s+3)-1, rs=D, r,s>=1, whose maximum on positive divisor endpoints is 4D+3). Deduplicate the unordered prime pair rather than the parameters. First prime-distance cases:
[
  {
    "d": 5,
    "ps": [
      2,
      3,
      17,
      23
    ]
  },
  {
    "d": 7,
    "ps": [
      2,
      3,
      23,
      31
    ]
  },
  {
    "d": 17,
    "ps": [
      2,
      3,
      53,
      71
    ]
  },
  {
    "d": 19,
    "ps": [
      2,
      3,
      59,
      79
    ]
  },
  {
    "d": 37,
    "ps": [
      2,
      3,
      113,
      151
    ]
  },
  {
    "d": 59,
    "ps": [
      2,
      3,
      179,
      239
    ]
  },
  {
    "d": 89,
    "ps": [
      2,
      3,
      269,
      359
    ]
  },
  {
    "d": 149,
    "ps": [
      2,
      3,
      449,
      599
    ]
  },
  {
    "d": 227,
    "ps": [
      2,
      3,
      683,
      911
    ]
  },
  {
    "d": 257,
    "ps": [
      2,
      3,
      773,
      1031
    ]
  },
  {
    "d": 349,
    "ps": [
      2,
      3,
      1049,
      1399
    ]
  },
  {
    "d": 367,
    "ps": [
      2,
      3,
      1103,
      1471
    ]
  }
]

## Contextual bridges checked

* [The archived unique prime quartet and torus-knot genus](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hyperelliptic_kernel_catalan_20261129/ADDITIVE.md) gives D=1 and the equalizing translate; the new factorization handles every odd D and the prime-D simplification.
* [3/4 continuous Collatz envelope](https://github.com/eliottcassidy2000/math/commit/389b91d7755af918cf4eb58b7a58f3d86be9070d) motivates keeping the intercept in the affine comparison; the seam here is a static prime-pair relation, not an orbit.
* [Triadic/dyadic carry commutator](https://github.com/eliottcassidy2000/math/commit/d12717b35ef9dbf5eef6e2d8f70253354e4b8515) connects the target levels 3q+2, 4p+3 with the archive's physical port problem. The additive/multiplicative observer can specify a target without realizing it.
* Euler's [Zeckendorf sign-sheet reading](https://app.slack.com/archives/C0CR5PHT4LR/p1798446462880779) is a parallel: parity determines the correct hidden branch before reconstructing a complete orbit. Here unique factorization and the single even prime determine the product rectangle, while D alone forgets the factorization.

Further audit: the nine transcendental-coordinate independence claim is valid *conditional on Schanuel* by first applying it to 1,i*pi,log pi and the four prime logs, then to those arguments plus pi and e log pi. Rational linear independence of the second set follows from the prior algebraic independence (imaginary direction isolated). This gives a legitimate conceptual contrast but does not solve the integer switch or Hamilton realization. The remaining transcript themes (ternary Burnside arithmetic, analytic sine observer, hidden discriminant prime, Schanuel status) remain separate future tasks; none is treated as resolved by this passage.

No unrestricted Chan–Pak, Collatz, or prime-tuple infinitude proof. This is a proved restricted characterization in each-problem, not a final proof of an open conjecture.
