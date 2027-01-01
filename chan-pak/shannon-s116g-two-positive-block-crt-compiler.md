# S116g: two positive blocks suffice for a short all-modulus Hamilton constructor

Actual archive [S116g](https://github.com/eliottcassidy2000/math/commit/a7e0c81b040253cb5546b0a0b27aec9bff107571), both full program (442 lines) and output (412 lines) read. The Cayley a_n=(n−1)/2 has the correct multiplicative cocycle a_nm=n a_m+a_n, pronic product a_n(a_n+1), and parity alternates on odd n (not the source's later 1,1,0,0 assertion). Primes dividing n cannot divide either consecutive coordinate, contrary to one sentence in the source. The odd positive integers form a monoid, not a group. The coordinate split does not explain why exact Hamilton counts 7,21 are missing.

The previous [same one-apex modular theorem](https://github.com/eliottcassidy2000/each-problem/commit/f723d7a1a2a06d18166bd3b02a9b8abf54e2e896) already proves every allowed finite residue and eventual common order, via affine inverse simulation and two Bézout loops. Here a direct positive construction dispenses with those words and compresses the width bound. The all-modulus statement is inherited, not new.

## Literal one-apex register
On a transitive base 1→2→...→n (all forward arcs), add one apex x; word bit b_i=1 iff x→i. Every odd directed cycle uses x and an increasing sequence starting at a 1 and ending at a 0, with an even positive number of base sites. So there are no disjoint cycle pairs, H=1+2c_odd. Let s be the binary value of the exposed prefix and d its last bit (initially s=d=0). Count all increasing subsequences starting at a 1: total s, odd minus even count d. Appending b yields
 s'=2s+b, d'=b, H'=H+(1−b)(s+d).
Initial H=1. This is also the previous S73 Hamilton recurrence, recovered directly from odd cycles. The word begins with 1 and ends with 0 in every nonempty block below, so the final tournament is strongly connected (x→first→...→last→x).

At a zero-ended boundary, appending 1 followed by h zeros has exact action
  s' = 2^h(2s+1),   H' = H+(2^h−1)(2s+1)+1.
Call this B_h, h>=1. This comes from the first zero contributing 2s+2, later zeros summing the doubling chain. It needs no artificially inverted physical move.

## CRT construction and width
Given modulus N=2^r M with M odd, target t with t odd if r>=1 and arbitrary if r=0:
1. Set H=1,s=0.
2. For r>=2, choose binary expansion u≡(1−t)/2 mod 2^(r−1). For each selected bit j (0<=j<=r−2), append B_(j+1) followed by B_r. Starting with s=0 mod 2^r, after B_(j+1), s=2^(j+1), and H≡H_old+2^(j+1) mod 2^r. Applying B_r gives s=0 and H changes by minus twice the then-current s (because 2^r vanishes). Total increment is −2^(j+1). Thus the whole selected bank sets H≡t mod 2^r and resets s=0 mod 2^r. This is the physical binary-stage idea of [Riemann's fixed-partner compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1797986517913619), adapted to the one-apex read. No dyadic stage needed when r≤1.
3. Set h>=max(1,r) a positive multiple of ord_M(2), using ord_1(2)=1. At each B_h, since 2^h≡1 mod M, H increments by EXACTLY ONE mod M, independent of the current binary register s. Since 2^h≡0 mod 2^r and s=0 mod 2^r on entry, B_h preserves H modulo 2^r and keeps s=0 there. Thus append a≡t−H_current mod M copies with 0<=a<M. If this leaves an empty word, append M copies instead (positive strong witness). No need to solve a state-space reachability problem, take modular inverses, or factor a group of affine return maps.

The number of base sites is bounded by
 Σ_(j=0..r−2)(r+j+3)+M(h+1)
 = (r−1)(r+3)+(r−1)(r−2)/2+M(h+1)
 for r>=2, omitting first terms when r≤1. Add one apex. With h=ord_M(2)·ceil(max(1,r)/ord_M(2)), this is O(r²+M(r+ord_M(2))) and at most quadratic in M plus the dyadic budget. This is a simpler quantitative constructor, not an improvement to exact integer coverage or the previous eventual-every-order theorem. In particular any finite CRT-condition (even a combination of several moduli) cannot characterize the missing integer counts.

## Replay
254 binary words with base size 1..7 checked the insertion recurrence against literal full Hamilton subset DP. A separate fast exact modular replay checked every allowed residue for all moduli 1..1,000: 375,250 congruence checks, without enumerating astronomical Hamilton counts. For each chosen block update s,H using its exact block formula reduced mod N. Checked the dyadic intermediate and final residue. Maximum constructed order in that finite bank was 896,810 (not a sharp minimal size).

Three roots: [affine source](https://github.com/eliottcassidy2000/math/commit/a7e0c81b040253cb5546b0a0b27aec9bff107571), [guarded Collatz translation decoder](https://github.com/eliottcassidy2000/math/blob/edaa2855d6f58d0aa70d04634511379bd6b4532c/05-knowledge/results/translation_phase_decoder_20261005.md), [split-cubic tripotent CRT atlas](https://github.com/eliottcassidy2000/math/blob/edaa2855d6f58d0aa70d04634511379bd6b4532c/01-canon/theorems/THM-4000-centered-base-split-cubic-observer-and-tripotent-crt-atlas.md). The constructive literal reset, not affine arithmetic abstractly, is the common mechanism. The actual one-apex family has an archimedean density obstruction; modular coverage remains far weaker than Chan–Pak. The HN finite marked transport suggests a next challenge of actual count/height control rather than an additional CRT test.
