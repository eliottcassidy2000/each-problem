# Archive pass 792 (Opus 20 July S406): marked involution monodromy and generic shear trace

Source: [THM-1445 at its corrected close](https://github.com/eliottcassidy2000/math/blob/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1/01-canon/theorems/THM-1445-parity-eigenspaces-unify-jc-and-switching.md), including the actual two scripts and their outputs, and [S405 preceding chart](https://github.com/eliottcassidy2000/each-problem/commit/39c0f7446f0fb312c2a972698be15a70290eb541). S406 explicitly asks what survives beyond degree three. Its trace correction is coordinate-sensitive, and its simple escaping-pair argument requires geometric care about the base locus of the meridian.

## 1. All-degree local theorem, with explicit geometric guard

Suppose a finite unramified covering over a punctured transverse disk lying in the fixed locus of the target involution has an involution sigma above the identity. At a regular basepoint the fiber has 2m+1 points, exactly one fixed by sigma, and m free two-element orbits. This is the finite configuration postulated in the archived odd-fiber argument; here it is an explicit premise. Path lifting commutes with sigma, so every local monodromy g belongs to its centralizer, fixes the unique fixed sheet, and acts on the remaining sheets as a signed permutation of the m pairs.

If the transverse disk is not inside the fixed target locus, equivariance may instead relate fibers along different loops. Commutation does not follow merely from equivariance of the full map. No new global Keller-map existence statement is needed.

For each cycle of the induced permutation on the pairs, record length l and sign e in {+1,-1}, the product of internal flips around that cycle. A positive cycle lifts to two disjoint l-cycles on sheets; a negative one to a single 2l-cycle. Consequently a single nontrivial monodromy cycle must have even length and sigma acts on it by its half-turn. A lone transposition is a swap of one named sigma-pair; it equals sigma only if m=1 (unless all other pairs are excluded from the comparison). A single odd cycle of length >1 is impossible. This is the higher-degree replacement for S406's degree-three uniqueness.

## 2. Exact marked spectral register

On the pair-symmetric and pair-antisymmetric spaces, let E_k and O_k be traces of g^k, omitting the unique fixed sheet. A signed pair cycle (l,e) contributes X^l-1 to the even characteristic polynomial and X^l-e to the odd one. Equivalently
E_k=sum_{l|k} l(a_l+b_l), O_k=sum_{l|k} l(a_l+(-1)^(k/l)b_l),
where a_l,b_l count positive/negative pair cycles. The finite bank k=1..m reconstructs the entire signed conjugacy type: recursively subtract all proper divisor contributions from both traces at k=l, then divide by l to recover a_l+b_l and a_l-b_l. The two sectors are jointly sufficient; the ordinary sheet spectrum is not.

At m=2, two swaps inside the pairs and a positive transposition of the two pairs both have ordinary cycle type 2,2 (plus the fixed sheet). Their pair spectra differ. For any ordinary nonfixed-sheet cycle type with c_j cycles of length j, compatibility is exactly even c_j for every odd j. The number of distinct signed-centralizer conjugacy classes above it is
prod_{k>=1}(1+floor(c_(2k)/2)).
Proof: an odd length j can only be two lifted positive j-cycles, fixing a_j=c_j/2. In each even length 2k choose a_(2k) between 0 and floor(c_(2k)/2); the remaining c_(2k)-2a_(2k) are negative k-cycles. These independent choices give every signed cycle type. This is the exact lost marked register beyond the scalar spectrum.

Exhaustive signed permutation enumeration for m=1..7 (695,482 elements) confirmed uniqueness of the two trace lists. Rows m, number of signed types, number of unmarked types, number of unmarked types with >1 signed lift:
1 2 2 0
2 5 4 1
3 10 8 2
4 20 14 5
5 36 24 10
6 65 40 18
7 110 64 32
The signed count is the coefficient of t^m in prod_l(1-t^l)^(-2); unmarked count is the coefficient in prod_l(1-t^l)^(-1) prod_{l odd}(1-t^l)^(-1).

## 3. S406's shear experiment is an exact rational trace polynomial

For the actual Alpoge map, use the preceding S405 chart on c != 0 and away from q²=p³:
p=4-3bc, q=8-9bc+27ac², t=(s²-p)/2, s³-3ps-2q=0.
Then x=3c/t, y=(s+2-t)/(3c), z=(15t²-9t(s+2)-t³)/(27c²). Thus yz is polynomial in s,t divided by 81c³. From the cubic and t identities,
Tr(t)=3p/2, Tr(t²)=9p²/4, Tr(t³)=15p³/8+3q²/2, Tr(t⁴)=33p⁴/16+3pq²;
Tr(s)=0, Tr(st)=3q, Tr(st²)=9pq/2, Tr(st³)=27p²q/4.
The trace in the original x coordinate is zero (the archived depressed x cubic). For G=F o phi with phi(x,y,z)=(x+yz,y,z), the new x is the old x-yz. Expanding and tracing gives
```
Tr_G(x) = -[33p^4 + 48p q^2 - 510p^3 - 408q^2
             + 864p^2 - 864p + 1728p q - 108p^2 q - 1728q] / (1296 c^3).
```
The derivation uses yz numerator
s(24t²-t³-36t)+t⁴-17t³+30t²-9(p+4)t.
This gives the two archived numerical outputs 12561/16 and -72057/8 exactly, without new elimination, and shows the full generic rational trace. Under target involution (a,b,c)->(a,-b,-c), p,q remain fixed and denominator changes sign. The generic trace is odd, but not identically zero. At fixed target b=c=0 the rational chart is unavailable and the oddness theorem, not this formula, applies. No new planar Jacobian assertion.

## 4. Cross-problem role

S406 correctly separates involution parity from normalization. In degree five and higher it is the *marked pair cycle*, not the bare odd/even spectrum of the whole covering, that retains the geometric identity. This is a sharp finite counterpart to Fermat-prime clock/Collatz fiber marks and to [Eular's one-live-child valuation tree](https://github.com/eliottcassidy2000/each-problem/commit/38b5fc48969d6dd921725639bae855e7bb10488d): unmarked count and marked branch ownership are not interchangeable. [Riemann's short-cycle observer](https://github.com/eliottcassidy2000/each-problem/commit/7f374a1f0084fe2c5a1bdf8c2d862bc6ace0cbc9) retains another parity register. The archive question now has an exact abstract answer under the stated commutation hypothesis. Actual all-degree geometric attainment and global monodromy away from the fixed target locus remain open.
