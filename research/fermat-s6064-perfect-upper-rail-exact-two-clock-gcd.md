# S6064 — exact two-clock gcd and primitive-prime criterion on the perfect upper rail

Source: [archive Cech perfect seams, norm-and-ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cech_perfect_seams_20261122/NORM-AND-PORTS.md). N_p=E_p+1=2^{2p-1}−2^{p-1}+1, p≥2. Archive identifies Q(sqrt(-7)) norm, irreducibility on affine dyadic progressions, and v7=1 iff p=2 mod3. The following is an exact arithmetic extension, not a physical tournament seam.

## Full gcd, including prime powers

For q>p≥2,
```
gcd(N_p,N_q) = gcd(N_p, (2^(q-p)-1)(2^(p+q-1)-1)).
```
For an odd prime l≠7 dividing N_p, the polynomial F(T)=2T²−T+1 has two distinct roots mod l and exactly two mod every l^k by simple-root lifting. If t=2^(p−1) is a root mod l^k, the other is 1/(2t) by Vieta. With u=2^(q−1), N_q=0 mod l^k iff u≡t or u≡1/(2t), equivalently 2^(q−p)≡1 or 2^(p+q−1)≡1. The two clock factors cannot both vanish mod l when l divides N_p: if both vanished, u≡t≡1/(2t), so the two roots would coincide mod l, contrary to discriminant −7. Therefore the valuation of the product is exactly the valuation of its one divisible factor. This proves the equality at every unramified prime. At l=7 the archive valuation is at most 1 and p≡2 mod3; both clocks vanish simultaneously exactly for q≡2 mod3, agreeing with N_q. The rail is odd, so no factor 2. QED.

Thus *all* shared prime-power mass lives on two exponent clocks; a common prime factor does not identify which of the two conjugate roots is used.

## Exact first appearance (Zsigmondy-type criterion, not an existence theorem)

Let l≠7 be an odd prime dividing N_p and d=ord_l(2). Then it occurs in no earlier N_q (2≤q<p) iff d≥2p. Indeed if d>2p−1 there is no positive earlier exponent difference q−p or sum p+q−1 reaching a multiple of d. Conversely if d<p, q=p−d is earlier with the same phase (q=1 is impossible since the same congruence would give l|N_1=2). If p≤d≤2p−2, q=d+1−p is earlier in the opposite phase; again q=1 is impossible. Finally d=2p−1 would give 2t²=1 mod l, equating the roots and forcing l=7. This proves the equivalence. A primitive l therefore satisfies l≥2p+1 and l mod7∈{1,2,4}, by the discriminant character (equivalently quadratic reciprocity). The ramified first occurrence is l=7 at p=2.

For every l≠7 write d_k=ord_(l^k)(2). A level-k root phase, if present, has exactly one distinct partner p'≡1−p mod d_k, because the other root is 1/(2t); existence is all-or-nothing at that level. If e=v_l(2^d−1)=1, then d_k=d*l^(k−1), and every present phase mod l lifts uniquely at every depth: the l successive powers 2^(p−1+jd_k) enumerate all lifts of t in the next residue field. For e>1 the order can be flat through level e; the same root test remains exact, but one must not assume the phase survives to level e. Once it does, the same expansion gives unique lifts above e. This is the exact distinction between local existence and a clock carrying every digit.

## Finite controls

4,661 gcd equalities for 2≤p≤80 and p<q≤100 checked with BigInts. Enumerating all 351,618 exponent residues for odd primes ≤3000 gives 129 primes with phase(s), of which 128 have the two unramified phases and one is 7. Another 82 split primes have zero phases in the powers-of-two subgroup. Examples: l=11 has d=10 and phases 4,7; l=29 d=28 and phases 3,26; l=71 d=35 and phases 5,31. Thus split does not imply contact, and the conjugate phase reverses the exponent around 1/2, not around zero.

By exact gcd against the preceding product, the wholly fresh exponents p≤100 are:
2,3,4,6,9,10,12,13,15,16,18,19,22,25,30,33,36,39,42,43,45,46,48,49,55,58,60,61,63,69,70,72,73,76,78,79,81,85,91,96,100.
In particular **every prime factor of N_61 is new relative to every N_2,...,N_60**, unconditionally, even without factoring N_61. It has order ≥122 for each factor; the archive's stronger independent factorial-gcd rigidity cutoff remains in force. N_61 is not proved prime by this argument.

## Connections and boundary

Three source hooks: the seven-term Cech overlap curvature, nested-contact logarithmic strong-order cap, and the three-growing-port positivity screen. They distinguish actual interaction from coinciding scalar values just as same-root and opposite-root clocks do. Lagrange's current two-prime amplitude-ratio sieve reads both ends of an affine state; here the two clock directions are an exact arithmetic norm identity, including valuations. The paired clocks give new factor filters, but do not supply an infinite primitive-divisor existence theorem (Zsigmondy's usual difference-of-powers statement is not this norm sequence), a perfect upper tournament, Chan–Pak, or a Fermat-prime cutoff.
