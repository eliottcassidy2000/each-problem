# S262: no-zero CRT counterexample to the four-runner fixed-window shrink, through denominator 50

Pass 60/5047, index3624. [Klein S262 archive](https://github.com/eliottcassidy2000/math/commit/7a36d7931591438c73d8a84211765e919259e0fe) extends the one- and two-mark odd composite clearing formulas and reports that 99.9% of its finite sampled DC families clear at a composite modulus. It explicitly rejects pair-sum equality as a universal explanation. The empirical fraction has a much stronger structural obstruction: failure can be a whole CRT cylinder, without ANY zero-speed residues on the candidate denominator bank.

## Explicit witness and full verification

Let M=lcm(1,...,49)=3099044504245996706400. Take the following positive 13 speeds V (the listed order fixes the CRT address):
```
1675465055216914839407
1613119185830931458947
48232910768711521051
652871766468547668991
2520339793659544465279
1971632375392969809010
1288531208190815325127
2038746480115559191317
140532947665272040837
115826684781236248956
18534667000664738617
2710860925043013358856
415302065553391405261
```
They are distinct, gcd=1, and divisor-complete for every d=1..13. Every reduced q in 15..50 has **no zero speed residues and no clearing unit numerator** even for the weak threshold >=1/14. This includes q=28,30,42 (not just the source's odd/composite safe window). The number of folded coprime numerators checked at 15..49 is 345, plus ten at 50. The minimum coprime subfamily size anywhere on this bank is eight (q42), so the putative four-runner shrink never occurs. At q14 every unit numerator gives exactly 1/14. For q<=13 divisor-completeness blocks all unit numerators. Thus first strict clearing denominator is exactly 51, where folded numerators 8,14,23 succeed. No assertion of global optimality over speed families is made.

The sole discovery heuristic was a finite stochastic search in the prime-power CRT coordinates (32,27,25,49,11,13,17,19,23,29,31,37,41,43,47); no heuristic is needed for the proof. This is a direct integer verification:
```python
from math import gcd,lcm
V=[1675465055216914839407,1613119185830931458947,48232910768711521051,652871766468547668991,2520339793659544465279,1971632375392969809010,1288531208190815325127,2038746480115559191317,140532947665272040837,115826684781236248956,18534667000664738617,2710860925043013358856,415302065553391405261]
M=lcm(*range(1,50))
def U(q):return [i for i in range(1,(q+1)//2) if gcd(i,q)==1]
def n(v,u,q):return min(u*v%q,-u*v%q)
assert len(set(V))==13 and gcd(*V)==1
assert all(any(v%d==0 for v in V) for d in range(1,14))
assert gcd(*(v-V[0] for v in V))==1
assert all(M%q==0 for q in range(1,52))
for q in range(15,51):
    assert all(v%q for v in V)
    assert all(any(14*n(v,u,q)<q for v in V) for u in U(q))
assert all(min(n(v,u,14) for v in V)==1 for u in U(14))
assert [u for u in U(51) if all(14*n(v,u,51)>51 for v in V)]==[8,14,23]
assert sum(len(U(q)) for q in range(15,51))==355
assert min(sum(gcd(v,q)==1 for v in V) for q in range(15,51))==8
```

## Entire open arithmetic cylinder, including an opposite physical extreme

All tuples v_i≡V_i mod M retain the entire receipt, including q51 (both 50 and 51 divide M). In particular this is not the old zero-blocker trick where one runner is divisible by the whole denominator window. The property holds on a positive-density subset of all ordered integer 13-tuples, even imposing primitiveness and distinctness. The exact density of this one marked cylinder with gcd=1 is
M^(-13) product_(p not dividing M)(1-p^(-13))>0.
For a finite list of primes the formula is CRT; to pass to the infinite list, prime divisors of the common gcd outside the list contribute at most sum_{p>P}(floor(H/p))^13/H^13 <=sum_{p>P}p^(-13) in [1,H]^13. For primes dividing M the common gcd is already forbidden by the original residue pattern. Coincident coordinates have zero density.

Moreover all common translates V+MT are primitive for every nonnegative integer T: the gcd of the fixed differences is 1. Write a=min V, b=max V. At physical time 1/(a+b+2MT), every speed lies between (a+MT)/(a+b+2MT) and its complement, so the actual lonely-runner maximum is at least the former. It tends to **1/2**, even while every rational denominator below 51 fails strict clearing. This establishes a clean separation between finite modular first-clearance complexity and physical distance from the LRC boundary.

There are also arbitrarily spread primitive lifts of the very same cylinder: V_1,V_2 are coprime; fix them and independently choose remaining coordinates in their arithmetic progressions, in increasing order with each arbitrarily larger than the preceding. If a growing minimum is desired first add a common multiple of M|V_1−V_2| (keeps those first two coprime). This preserves all no-zero and finite-denominator tests. No statement that the empirical percentage at height400 itself was incorrect is made, and this does not show the exception set has large density.

## Cross-archive routes and next question

- [Marked congruence contact and noncoverage](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-marked-congruence-noncoverage.md) joins the Erdős–Straus marked divisor contact and Sierpiński smooth-order noncoverage. Our witness retains every small denominator's named blocker, not just an lcm-zero certificate.
- [Maximal divisor owners to simultaneous CRT](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s54-local-profile-to-prime-atom-crt.md) isolates arithmetic local constraints from continuous geometry: explicit nonzero CRT coordinates preserve every local test while a common shift moves the physical maximum to 1/2.
- [Witt diagonal/Jacobsthal 49 clock](https://github.com/eliottcassidy2000/numerology/blob/main/49/witt-diagonal-and-jacobsthal-clock.md) gives a separate seven-by-seven carry store and order-42 Jacobsthal matrix. Our q49 row has twelve coprime speeds and all 21 folded classes blocked; 42 signed classes alone do not identify the physical named blockers.
- [Klein pass96 paired CRT energy](https://github.com/eliottcassidy2000/each-problem/commit/d905e9bcad0a166b73c003178ad4654932e8c5f5) proves that shared gcd does not fix the energy because unit twists matter. The marked CRT cylinder here retains those twists, yet the geometry can still approach the maximal possible crest.

Next: how far can the no-zero first-clearance obstruction be extended by optimizing the CRT cylinders, and is there a provable height-dependent deadline substantially below 3H? Fixed-window coverage statistics cannot close the unrestricted LRC(14) conjecture.
