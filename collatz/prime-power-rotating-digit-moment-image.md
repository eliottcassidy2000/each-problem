# Prime-power digit rotations and exact moment-image loss

Corpus C050 (lines 19601–20000) recalls the nine cyclic words, their three digit-cube reports, and the signed triple. Generalize the archived [mod-9 vortex and carry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md). This is arithmetic, not a claim about acoustics and not a Collatz proof.

For odd prime p, a>=2, put L=p^(a-1), take cyclic digits 1,...,p^a, and words W_b=(b,b+L,...,b+(p-1)L) mod p^a, with residue zero represented by top digit. Incrementing all entries cycles p^a oriented words; its L-th power is a cyclic rotation. Ignore order and take a power sum M_k=sum_j (b+jL)^k using the unique representative 1<=b<=L of the digit-set label. For k>=1 this is strictly increasing in b and therefore has exactly L exact integer values. But reduction modulo p^a gives
```
M_k(b) == p b^k (mod p^a).
```
In the binomial expansion, all terms of order >=2 are divisible by p^a because 2(a-1)>=a. The linear term is k b^(k-1)L p(p-1)/2, also divisible by p^a. Thus the modular power-sum observer has exactly the image size of x^k on Z/p^(a-1), namely with n=a-1
```
1 + sum_(v>=0, kv<n) phi(p^(n-kv))/gcd(k,phi(p^(n-kv))).
```
Proof: classify inputs by valuation v, then divide off p^v; the units modulo p^(n-kv) form a cyclic group of that totient order. Different nonzero output valuation classes are disjoint, and zero accounts for the initial 1. In particular the modular report retains the entire unordered digit-set label iff either k=1, or n=1 and gcd(k,p-1)=1 (when only field units and zero occur); for n>=2, k>=2, the p-multiple inputs already introduce collisions, even if unit exponentiation is invertible. At p=3,k=3,n=1 there are exactly three reports, matching decimal. At n=2 there are again three; at n=3 there are seven, while exact integer reports have 27 values. Thus the ternary compression at the first rung does not scale as an independent three-state clock. This distinguishes local modular moments from actual digit-cube dynamics.

The [archived first/second/third moment handoff](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/parity_dual_cube_digits_singer_13_26_20261204/README.md) keeps integer moments. Here the integer moment is injective on the digit-set quotient but its modular projection need not be. The signed cyclic orientation is lost independently of both.
