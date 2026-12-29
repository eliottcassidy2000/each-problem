# A locally admissible Gilbreath apex need not be a unit
Source themes: the half-gap perturbation (3,2,7,5)→(3,2,7,4), cyclic versus open absolute differences, the quadratic map (k²−29)/4, mod-nine digit clocks and cubic compression, and the 23 exponentiation bracket. This is a test of a proposed local arithmetic inference, not Gilbreath's leading-prime conjecture.

## 1. Complete one-coordinate gap fiber
For d>=1 the four half-gaps (3,2,7,d) correspond to marked prime offsets H_d={0,6,10,24,24+2d}. Their open three-step difference apex is exactly
F(d)=|4-||d-7|-5||.
Their prime-tuple admissibility (no prime whose residues are completely occupied) is equivalent to d!=1 mod3. Proof: prime 2 all offsets even; mod3 the first four offsets occupy residues 0,1, and the fifth occupies the last iff d=1 mod3. Mod5 the first four occupy {0,1,4}, and a fifth cannot fill all five. For all primes>=7 there are only five sites. Thus the original isolated obstruction at d=4 does not generalize to the full fiber. For d>=16, F=d−16, and every positive large integer apex not divisible by 3 is represented by an admissible tuple. Early allowed apices include 0 (d=6,8), 3 (d=3,11), 4 (d=2,12), and 1 (d=5,9,15,17).

There are literal *consecutive-prime* realizations of all these local failures:
- d=2, apex 4: 8263,8269,8273,8287,8291.
- d=3, apex 3: 9127,9133,9137,9151,9157.
- d=6, apex 0: 7717,7723,7727,7741,7753.
- d=14, apex 2: 39877,39883,39887,39901,39929.
- d=26, apex 10: 152287,152293,152297,152311,152363.
These were found by the sieve of Eratosthenes through 2,000,000, retaining every actual consecutive block with first three gaps 6,4,14. Counts by d: 2:52,3:47,5:72,6:30,8:21,9:9,11:18,12:5,14:8,15:12,17:4,18:2,20:5,21:1,23:2,26:3,27:1,29:1,42:1. Each listed witness can also be certified by trial division of integers in its interval. These are not leading-apex counterexamples to Gilbreath (the leading apex is anchored at 2 and uses growing depth), and indeed show why local modulus constraints and finite interior-regime checks cannot prove that every local apex is small.

Conditional extension: for each admissible H_d, enforce compositeness at all unmatched offsets between 0 and max H_d by prescribing one distinct prime larger than max H_d per unwanted offset (choose the start congruent to the negative of that offset). CRT gives a progression where the wanted offsets are units at each forced prime. On this progression the corresponding five affine forms are admissible for every prime: if it divides the progression modulus, they are nonzero; otherwise the first residue test applies by an invertible change of variable. Dickson's prime-tuple conjecture would yield arbitrarily large actual consecutive-prime instances with that d, hence arbitrarily large interior apex. This is a clearly named conditional implication, not a new assumption of prime randomness.

## 2. General arithmetic digit-clock compression
For m>=1 take base b=3m+1 and the nonzero digit labels 1..3m representing Z/(3m) with 3m used for zero. Use the ordered words (a,a-m,a+m) reduced to these digit labels. Adding 1 to every digit has order 3m; its m-th power rotates the three digits, and rotation classes have cardinality 3. The digit-cube sum gives exactly m distinct reports: for representatives r=1..m the report is r³+(r+m)³+(r+2m)³, strictly increasing. This generalizes 9→3 at m=3, retaining the actual cyclic C_(3m) rather than an asserted split C_m×C_3 (the latter is isomorphic precisely if gcd(m,3)=1). Coincidence of cube reports means exactly the same rotation class inside this restricted tape, not a general inverse of digit cubing. No global claim about all these reports having the same fixed point in arbitrary base, and no physical or therapeutic frequency assertion.

This separates two sorts of arithmetic observer: the local prime gap fiber has an unbounded range even with all admissibility constraints; the digit cube quotient loses exactly one marked ternary orientation. The needed Gilbreath ingredient is the growing anchored boundary, not a generic local apex bound.
