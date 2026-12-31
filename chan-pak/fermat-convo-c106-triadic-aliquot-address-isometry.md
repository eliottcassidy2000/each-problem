# C106: joint triadic height/aliquot observer isometry

Status: unconditional arithmetic and finite tournament construction; NOT a classification of Hamilton counts. Conversation corpus F0D0483V8P9, C106 [1054817,1066809), UTF-16 length 1147554, FNV-1a d581282c. Full chunk read: compactified scale and reciprocal phase, 8/9-position geometry, 7p aliquot reflection, balanced ternary shear, four windows and triangle sign defect. The philosophical interpretation is a model, not a physical theorem. The address H=2N+5 requires odd p in the prime family. The integer color identity only constrains congruences, not realizability.

## Theorem

Let k>=1, M=3^k, e>=0, and U be any residue congruent to 1 mod 3. For every V mod M there is a unique pair
0<=a<2*3^(k-1), 0<=b<M
with
5^a 13^b = U (mod M),
sigma(3^e 5^a 13^b) = V (mod M).
The exponent a is even. In particular every such pair of reads is realized by an actual tournament Hamilton-path count H=3^e 5^a 13^b. If H=1 use the singleton tournament.

For fixed U, the map b -> sigma(H) is an isometry for the 3-adic metric on Z/M, and its next digit has slope 1:
F(b+t*3^j)-F(b) = t*3^j (mod 3^(j+1)), 0<=j<k,
with b and b+t*3^j interpreted modulo M.

Proof. 5 has order 2*3^(k-1) modulo M: 5=-1 mod3 and v3(25-1)=1, then the binomial lifting step gives v3(25^(3^j)-1)=j+1. Hence choose a uniquely from the stated range to solve 5^a=U/13^b; a is even by reduction mod3. Write S_p(d)=1+p+...+p^d, so multiplicativity gives F(b)=S_3(e) S_5(a(b)) S_13(b). If b' = b+t*3^j (within representatives), then 13^b'=13^b mod 3^(j+1) by v3(13-1)=1 and binomial lifting. Consequently 5^a'=5^a mod 3^(j+1), and S_5(a')=S_5(a) mod 3^(j+1) from 4*S_5(a)=5^(a+1)-1. Also S_5(a)=1 mod3 (a even), S_3(e)=1 mod3.

For d=t*3^j>=0, S_13(b+d)-S_13(b)=13^(b+1)(13^d-1)/12. Since (13^(3^j)-1)/12 = 3^j mod3^(j+1) by induction (cubing adds exactly one 3-adic digit), the difference is d mod3^(j+1). Negative d follows by subtracting; wrapping mod M preserves the congruences. Thus the claimed next-digit law follows. Its first unequal ternary digit cannot cancel, so F is injective, hence bijective. A lift reconstructs b one ternary digit at a time; compute a by the finite unit clock or its standard successive-digit lifting.

Ordinary ordinal sum of tournaments with all cross-arcs pointing forward has multiplicative Hamilton count: every Hamilton path traverses each block consecutively in order. Explicit founder adjacency masks (row i lists outneighbors as bits, vertex 0 least significant):
H=3: [4,1,2], endpoint counts [1,1,1].
H=5: [8,1,3,6], endpoint counts [1,2,1,1].
H=13: [18,8,3,5,14], endpoint counts [2,4,2,3,2].
These are strong founders; the ordinal sum need not be strong. Endpoint counts follow from subset DP D({i},i)=1, D(S,i)=sum_{j in S-i, j->i} D(S-i,j). No theorem about strong tournament realizations is assumed.

## Consequence: the infrared/turquoise holes cannot be detected by this joint finite register

For any k take U=7 mod M and V=8 mod M with e=0. The construction gives an actual count H with H=7, sigma(H)=8, s(H)=1 modulo M, yet H is not 7 because its prime support is {5,13}. For e=1 use the very same (a,b); then H'=3H is actual, H'=21, sigma(H')=32, s(H')=11 modulo M, but H' is not 21. The two address values (H-5)/2 agree with 1,8 modulo M respectively. These are simultaneous aliases at EVERY finite triadic precision, including all lower depths. Infinitely many for each depth follow by increasing even a by its full 5 clock; sigma remains unchanged because the denominator 4 is a 3-unit. Thus even reading both aliquot and full divisor sums together with the height cannot certify the two exceptions at finite triadic precision. Do not confuse the inverse-limit target with a single physical integer matching at every depth.

For the actual 7p family, the sum of the two translated reads is 9(p+2), so the sign reflection at precision 3^k for k>2 imposes p=-2 mod3^(k-2), not automatically true at higher precision. More generally, for gcd(7,m)=1 the translated read sum is 16 sigma(m)-7m+2, which vanishes mod9 iff s(m)=1 mod9. This gives the missing arithmetic hypothesis when upgrading a color analogy to a detector.

## Replay

1071732 exact modular checks: for k=1..4 every U=1 mod3; for k=5..9 four targets U=1,7,10,M-2. Enumerate b modulo M, calculate the unique a by a map of powers of 5 modulo M, recursively accumulate geometric sums; check all F values are distinct, then compare every b,b+3^j in range against the next-digit law. For U=7 and V=8 the witnesses (a,b) at k=1..9 are:
(0,1),(4,1),(16,1),(52,28),(106,28),(268,271),(268,1729),(3184,3916),(11932,10477).
The same witnesses handle 21 and sigma=32. The proof gives all levels, unlike the bounded verification. The recursive digit states are a literal triangular dependency (height fixes a, divisor sum fixes b), analogous to the marked rather than unmarked contact data in the peer denominator-pinch discussion.

Source concepts: abstract-structures concepts/residue-tree-precision, concepts/divisor-symmetry-unit-quotient, fermat-affine-converse-rail-phase. Next: a joint observer at independent prime precisions or an actual strong reset stock with two independent unit clocks. Neither the 7,21 exclusion nor Chan–Pak surjectivity follows from this result.
