# Four quartic receipts recover every modular address
Corpus pass 97/127, chunk 68 (lines 25079–25508), 2026-12-29.

The historical quartic Collatz chart F(x)=((4x+1)^4−1)/16=x+6x²+16x³+16x⁴ is a 2-adic isometry. The chunk explicitly contrasts its perfect binary information with the lost composite-prime CRT profile (15,23 and the orbit 27→82→41 with table sizes 109,329,165). This theorem recovers the odd CRT information using a constant number of named translated receipts. It does not establish Collatz descent.

**Theorem.** For every positive modulus m the map
x mod m → (F(x), F(x+1), F(x+3), F(x+4)) mod m
is injective. Four reads are optimal for a fixed universal translated-F bank. More precisely, over odd prime p the minimum number is 2 if p≡3 mod4, 3 if p≡1 mod4 and p>5, and 4 if p=5. Over 2^e a single read suffices; for p^e with p≡3 mod4 the pair 0,1 suffices and for p>5 the triple 0,1,3 suffices.

Proof. Over odd p ignore invertible 16 and constant −1. Let a=4x+1,b=4y+1; write M=(a+b)/2, D=(a−b)/2. Two distinct inputs collide at shift t=4s exactly when
(a+t)^4−(b+t)^4 = 8D(t+M)((t+M)^2+D²)=0.
For D≠0 mod p the collision set has either one point (p≡3 mod4) or three distinct points forming an arithmetic progression (p≡1 mod4). One read always has a reflection collision. In the first case any two distinct shifts suffice; in the split case any two distinct shifts can be included in a 3-point progression of the form above by selecting D nonzero using a square root of −1. Hence two are insufficient. Every triple of distinct residues modulo 5 is a progression: the 5 possible centers each admit two distinct unordered opposite pairs, filling all 10 triples with no repeats (two different centers would force 3 times their difference to vanish). Thus three reads always collide for p=5. Four distinct residues suffice there. For p>5 the shift set {0,1,3} cannot be an AP, since the three respective midpoint residuals are −4,−1,5. Multiplication by 4 does not change that fact. The universal set {0,1,3,4} contains this triple and has four distinct residues mod5; mod3 at least two distinct residues remain.

To lift to p^e, let two inputs give identical outputs on a bank that distinguishes mod p, so x≡y mod p. If r=v_p(a−b)<e, then D≡0 mod p and M≡a mod p. Choose a named shift t where t+a≠0 mod p, possible because the bank contains two distinct shifts. Then (t+M)((t+M)^2+D²) is a p-unit and the difference of fourth powers has valuation r, contradicting equality mod p^e. Therefore the bank is injective at every odd prime power. The original dyadic identity v2(F(x)−F(y))=v2(x−y) proves injection at 2^e from the first receipt alone. Combine by CRT.

Sharpness is universal, not a claim that every composite modulus needs four reads. Modulus 5 alone forces four; the theorem supplies them uniformly. A shifted receipt can reconstruct arbitrary finite residue information (including the signs in Q(i,sqrt2) and composite factor-local square-root tests if the modulus is known). It preserves no inequality in ordinary positive integers and cannot by itself certify first descent. The fixed bank is a modular readout, not a query of some protected physical variable.

Replay: 11,324 residues across m=2…150, with exact safe integers for the polynomial values; verify distinct keys [0,1,3,4]. Prime controls p=3,5,7,11,13,17,19,23,29,31 give key counts for the two/three/four shift banks:
3:(3,3,3);5:(3,4,5);7:(7,7,7);11:(11,11,11);13:(10,13,13);17:(14,17,17);19:(19,19,19);23:(23,23,23);29:(26,29,29);31:(31,31,31).
These are controls; the factorization proves all moduli.

Sources from the passage:
- https://github.com/eliottcassidy2000/math/blob/main/research/collatz-seven-ternary-pairs-square-sum-and-doubling-defect.md
- https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md
- https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-figurate-operations-and-moore-transition.md
- Peer named phase placement https://github.com/eliottcassidy2000/each-problem/commit/2fa696145c03325a5d38b9f0803a3ec6c1a0af8a (different object, same distinction between actual marks and coarse aggregate).
Next: quantify errors and erasures for translated quartic read banks while keeping the prime-local defect type separate from integer descent.
