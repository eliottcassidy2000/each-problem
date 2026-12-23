# A 14-odd, 33-step guarded Collatz block: exact saturation frontiers and uniform concatenation

Archive pass 5890. Input [pentagon Jacobian and mod27/divisor exchange](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pentagon_jacobian_collatz27_divisor_exchange_20261208/README.md), which proves the first common length 9 for three odd shortcut steps hitting all 18 units mod27 and provides the uniform length 4(h-1)+2. Here we introduce a **unit-source guard one digit deeper**, solve the short saturation frontiers exactly, and concatenate actual positive inverse blocks to improve the all-h length bound. Related [signed bank overlap gap](hadamard-archive-5884-forbidden-ternary-slot-signed-schedule.md), [cyclotomic phase-only reconstruction](../pi-digits/hadamard-archive-5881-cyclotomic-phase-only-digit-receiver.md), and [odd-square height sampling](../riemann-hypotheses/hadamard-archive-5889-fourth-power-one-sided-grh-sampling.md). No unrestricted Collatz descent is claimed.

## Two exact reachability tables, with one extra ternary digit

Write U(t,h) for all landing residues modulo 3^h from shortcut words of length t with exactly h odd moves E:x/2, O:(3x+1)/2 on their actual legal dyadic source cylinders. Write G(t,h) for landings modulo 3^(h+1) for the SAME kind of words but requiring the source to be a 3-adic unit. G reads exactly the extra digit needed to compose blocks with physical source eligibility; for h=0 use U(t,0)={0} mod1 and G(t,0)={1,2} mod3.

Since 2 is invertible modulo these powers, splitting at the final step gives exact Boolean set recurrences
   U(t,h) = (U(t-1,h)/2) union ((3 U(t-1,h-1)+1)/2),
   G(t,h) = (G(t-1,h)/2) union ((3 G(t-1,h-1)+1)/2),
where the first is computed mod3^h and the second mod3^(h+1), using the prescribed preceding modulus in each summand. Set h>t empty. These are exact, not rounded transition probabilities: the final O kills the unused highest input trit, while the extra source-unit mark controls the next one. Each word with h odd steps has one landing mod3^h; with source unit it has exactly TWO of the three lifted landings mod3^(h+1). Every such finite register is compatible with its actual legal dyadic source cylinder by CRT. Once a bank saturates it stays saturated, since E acts as a permutation of the whole unit bank.

The minimum common lengths u_h and g_h are thus finite exact hitting times. Computed for h=1,...,14:
```
h        1  2  3  4  5  6  7  8  9 10 11 12 13 14
u_h      2  6  9 11 14 16 18 20 22 25 27 29 31 33
g_h      4  7 10 12 14 17 19 21 23 25 27 29 31 33
U holes  1  1  1  3  1  3  9 22 48  2  1  3  1  3
G holes  1  1  1  3  9  1  3  6  9 19 33 54 63 68
```
Last two rows are the number of missing unit residues ONE step before the corresponding first saturation, certifying sharpness at these depths. Thus the archival length-nine first 27 saturation is independently recovered, with one extra step needed for the guarded 81 bank. From h10 through14 both thresholds coincide; the extra mark is observable without buying another full time tick in those cases. The guarded h14 bank checks all 2*3^14=9,565,938 unit addresses modulo 3^15, with precisely 68 holes at length32 and none at33. No extrapolation that g_h=2h+5 forever is part of this proof.

## Uniform all-order bound and actual backward realization

Fix h=14k+r, 0<=r<14. Use k guarded blocks of 14 odd moves and 33 total steps, followed in reverse by a guard-saturated r-block (g_0=0). For any positive integer target y not divisible by3, choose its residue in G(33,14) to recover a word. Reverse the actual word from y: inverse E doubles; inverse O is (2y-1)/3 when y=2 mod3. Integrality is guaranteed by the congruence on the full affine numerator, proceeding from the last O backward one trit at a time. Inverse E yields an even predecessor; inverse O yields an odd predecessor; both are positive whenever the edge is legal (the smallest positive y admitting inverse O is 2). The final predecessor is a unit by the extra guarded trit. Thus NO target is lost between the blocks, and these are literal integer paths, not independent choices of modular images at incompatible sources.

By induction after k+r blocks every target y has one such positive, unit source x, with exactly h odd steps and t=33k+g_r shortcut steps. For all h>=1 the table verifies
         t <= ceil(33h/14)+2.
This improves the old universal 4h-2 length guarantee to 2.357143 h+O(1), and retains the extra source-unit guard. For example at h=28 one can concatenate two exact 14-odd blocks in 66 steps rather than 110. The unguarded final block may instead use u_r, giving the same bound or a smaller length. Uniform minimal length h beyond14 is not claimed.

The forward affine coefficient is positive 3^h/2^t<1; in reverse the actual ancestor obeys x<=2^t y/3^h because all forward additive terms are nonnegative. Thus the guarantee has height tariff at most 8*(2^(33/14)/3)^h*y (factor 8 from rounding), with exponential base 1.7078489197 rather than the old fixed 4h-2 length's 16/3. This is a backward accessibility bound and cannot prove the forward descent of an arbitrary fixed integer. Integral cotangent lift (3^h/2^t,2^t/3^h) transfers exactly h ternary index digits between axes as in the source; guarded concatenation provides a compatible state at each actual integer boundary.

Counting gives a necessary floor: because each fixed t,h word covers just two unit-source landings mod3^(h+1), saturation requires binom(t,h)>=3^h. Stirling asymptotic implies liminf g_h/h >= alpha≈1.6417941208, where alpha log alpha-(alpha-1)log(alpha-1)=log 3. Thus the new all-h bound has a finite quantitative gap remaining. The exact g_h series itself is subadditive by guarded concatenation, so its limiting ratio exists and lies between alpha and 33/14; no independence of actual parity branches is needed.

## Reproducible computation and actual integer audit

Initialize bit arrays for U(0,0), G(0,0) as above. For t increasing from1, h increasing from1..min(t,14), compute into a fresh array B of size M=3^h (U) or 3^(h+1) (G):
```
for (x of present(A[h]))   B[(x odd ? x+M : x)/2] = 1;
for (x of present(A[h-1])) {
  y = 3*x+1;
  B[(y odd ? y+M : y)/2] = 1;
}
```
Use only A from previous t; zero-length extra levels are empty, and saturated arrays may be reused unchanged. Count nonzero bytes, recording first full 2M/3 bank and the previous deficit. This uses at most the two banks through h14 at any instant; no word-sampling or orbit extrapolation. At h<=8 also retained every intermediate G bank and reconstructed 300 deterministic varying positive unit targets per h by direct inverse (try E when preceding state present, otherwise O, then reverse the tape to independently check actual forward parity and landing). All 2,400 exact integer checks succeeded. The large finite h14 proof uses the exact reachability recurrence, not this smaller sample.

The [earlier repeated-growth ternary cylinder](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/collatz-repeated-growth-ternary-saturation-and-finite-fresh-join-frontier.md) concerns selected ascending repeated words; this new guarantee is over selectable guarded reverse words with increasing available odd count. The joint lost-address distinction matches [Gauss's ramified trace history](https://github.com/eliottcassidy2000/each-problem/commit/c5fcdbd36f46d9f7d7eb3bd0675070f41d3ae174) and the [unit-phase bank equality theorem](hadamard-archive-5884-forbidden-ternary-slot-signed-schedule.md). Next attempt a symbolic bound on the small residual hole sets at times 2h+4, rather than assume the observed 2h+5 cutoff or rely on ever larger complete arrays.
