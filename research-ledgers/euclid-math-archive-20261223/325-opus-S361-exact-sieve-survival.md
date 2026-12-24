# Rotation 325 — exact sieve survival laws at the additive extreme and in the random residue model

Source [Opus S361 THM-1040](https://github.com/eliottcassidy2000/math/commit/066fd0f9e8762d8196f8eeddd309871e87fd636a) refutes the proposed additive/multiplicative tension using AP witnesses and sampled comparable packets. Equal sampled medians do not establish statistical independence. Here we replace the AP trials and the random-residue baseline with exact formulas, while keeping the actual comparable-packet sampling distribution separate.

Let Q=360360=lcm(8,...,14), prime set P={2,3,5,7,11,13}. The small sieve is blocked when each q=8..14 divides at least one of the thirteen speeds.

## 1. Exact AP survival

Take a primitive AP {a,a+d,...,a+12d}, gcd(a,d)=1.
- If gcd(d,Q)>1, some q among 8..14 shares a prime divisor with d, but that prime does not divide a, so no AP term is divisible by q. The sieve succeeds.
- Otherwise d is invertible mod every modulus. Every q<=13 is hit among the thirteen consecutive indices; q=14 is hit iff the unique missing index 13 is not the required index, equivalently a not congruent to d mod14.

Thus the exact blocked criterion is
    gcd(d,Q)=1 and a ≠ d mod14.
Among residue pairs (a,d) mod Q conditioned on no prime of Q dividing both, its probability is
    (13/14) * Π_(p|Q) [p/(p+1)] = 9295/32256 = 0.28816344246...
This is also the limiting fraction among primitive positive pairs in square boxes: on any locally admissible residue class, the density of avoiding common factors among the other primes is the same ∏_{p∤Q}(1−p^-2), by elementary Möbius inversion and the summable d^-2 tail. Thus the conditional local law holds in the limit; sampling restrictions on a,d can change it. This shows structural compatibility with minimum additive doubling, without extrapolating one statistic.

And these sieve-blocked APs are not exceptional physical counterexamples. For d>=2, choose t=k/d with ||ak/d||=floor(d/2)/d, using invertibility of a mod d. Then all thirteen are simultaneously at that same distance, at least 1/3. For d=1, t=1/(2a+12) gives minimum a/(2a+12)>=1/14, strict if a>1. Thus a large class of sieve failures are solved directly via the common phase. For nonprimitive AP divide by gcd and scale t accordingly.

## 2. Exact thirteen independent residue baseline

Take n=13 independent uniform residues mod Q, not samples sorted into comparable real intervals. For S⊂{8,...,14}, let
    c_d(S)=Σ_(T⊂S) (-1)^|T| Q/lcm(d,lcm(T))
where d is a squarefree divisor of Q (take lcm(empty)=1).
This counts residues divisible by d and divisible by none of the moduli in S. By inclusion-exclusion over unmet moduli, the exact number of blocked vectors whose entire entries are divisible by d is
    B_d=Σ_S (-1)^|S| c_d(S)^13.
Unconditional survival is B_1/Q^13. Condition instead on local primitiveness (no prime dividing Q dividing all 13 entries). Inclusion-exclusion over those primes gives
    (Σ_d μ(d) B_d)/(Σ_d μ(d)(Q/d)^13).
These formulas are exact CRT/lcm counts; no independence among divisibility tests is assumed.

Evaluation by BigInt integer sums:
    unconditional: 0.11203278341776879
    primitive-conditioned: 0.11201370837130754.
Thus the sieve success in these models is 88.7967% or 88.7986%. The archive's approximately 89% is consistent with this baseline; it is not identical by theorem to its chosen comparable-family sample. Distinctness of sampled speeds in a growing interval has vanishing collision probability; boundary/comparability conditioning itself still needs a separate distribution justification. No claim of independence between sieve success and additive doubling follows.

## Replay

~~~python
from math import lcm,prod
from fractions import Fraction as F
Q=360360;M=[8,9,10,11,12,13,14];P=[2,3,5,7,11,13]
L=[lcm(*(M[i] for i in range(7) if m>>i&1)) for m in range(128)]
def sign(m):return (-1)**m.bit_count()
def B(d):
    z=0
    for S in range(128):
        c=0;T=S
        while True:
            c+=sign(T)*(Q//lcm(d,L[T]))
            if not T:break
            T=(T-1)&S
        z+=sign(S)*c**13
    return z
N=D=0
for mask in range(64):
    d=prod(p for i,p in enumerate(P) if mask>>i&1)
    N+=sign(mask)*B(d);D+=sign(mask)*(Q//d)**13
assert F(13,14)*prod(F(p,p+1) for p in P)==F(9295,32256)
print(float(F(B(1),Q**13)),float(F(N,D)))
~~~
Equivalent integer loops executed; exact primitive probability is
311133778515634929687698940319754020957453629931062257967233646875 /
2777640192790298369166387076718166340143063850255036213226071130112.

Archive lenses:
- [Nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) distinguishes global correlation from a sampled statistic.
- [Prime-game counter/control separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_minimal_tournament_lift_20261130/README.md) keeps local primitive conditions explicit.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates exact finite inclusion-exclusion.
- [Klein's near-dilate rays](https://github.com/eliottcassidy2000/each-problem/commit/ea26e5c4f45b8d278cf7e8ff0c47e517b3dd2985) show how AP cores can yield actual witnesses even when a residue classification fails.

This explains the sieve's measured efficacy in a precise model and proves the AP classification. It is not a universal density or general LRC theorem.
