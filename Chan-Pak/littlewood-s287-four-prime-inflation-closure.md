# Exact four-prime correlated closure for the first open-dyadic inflation family

**Pass 193/5413 · S287 · 2026-12-24. Proved all-depth simultaneous local image and exact period.**

Source [S287 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/SYNTHESIS.md) proves that the actual tournament obtained by inflating a vertex of the cyclic order-five core to a transitive chain of positive size m has Hamilton path count

    H_m = -5 + 7·2^m + 2·3^m.

It proves its dyadic closure and local open image at every prime. The *joint* image at 2,3,5,7 is not the product of the marginals. The following classifies it exactly, including four isolated small-order exceptions and a constructive inverse for any attainable residue tuple.

## 1. Joint phase boxes

Let r∈{0,...,11}. For the common m≡r (mod12) define

    A_r = -5+2·3^r (mod32),
    B_r = -5+7·2^r (mod9),
    C_r = H_r (mod5),
    D_r = H_r (mod7).

The 12 boxes have these residues:

|r|mod32|mod9|mod5|mod7|
|--:|--:|--:|--:|--:|
|0|29|2|4|4|
|1|1|0|0|1|
|2|13|5|1|6|
|3|17|6|0|0|
|4|29|8|4|3|
|5|1|3|0|5|
|6|13|2|1|4|
|7|17|0|0|1|
|8|29|5|4|6|
|9|1|6|0|0|
|10|13|8|1|3|
|11|17|3|0|5|

The closure of the actual sequence (m≥1) in Z_2 × Z_3 × Z_5 × Z_7 is the disjoint union of the 12 compact open boxes

    (A_r+32 Z_2) × (B_r+9 Z_3) × (C_r+5 Z_5) × (D_r+7 Z_7),

plus the four diagonal isolated integer points 15,41,105,269 (m=1,2,3,4).

The boxes are disjoint because A_r distinguishes r mod4 and B_r distinguishes r mod6; together these give r mod12. Every m≥5 belongs to exactly its box, since the nonunit exponential terms disappear at these coarse precisions. The four small integer points have residue tuples (15,6,0,1), (9,5,1,6), (9,6,0,0), (13,8,4,3); none is a box. Direct substitution verifies these. They are isolated because the box union is closed and the exceptional finite points are distinct.

## 2. Stable prime-local lifts in one common phase

On the cofinal m=r+12t, define the limit analytic component expressions

    F_2(t)=-5+2·3^r (3^12)^t,
    F_3(t)=-5+7·2^r (2^12)^t,
    F_5(t), F_7(t)=-5+7·2^r (2^12)^t+2·3^r (3^12)^t.

No term is dropped at a prime where it is a unit. The nonunit term at 2 (respectively 3) vanishes modulo 2^a (respectively 3^b) for m>=a (respectively b). Each of the four normalized phase functions is an isometry of its p-adic digit address after removing its constant term and dividing by the respective scales 32,9,5,7.

Proof: for a unit U∈1+p Z_p (and U∈1+4Z_2 at p=2), positive valuation v_p(U−1)=d, binomial lifting gives U^(p^j h) ≡ 1+h p^j(U−1) mod p^(d+j+1), for all digit h and j≥0. This follows by induction on j with the binomial theorem, and then a second binomial expansion in h. For F_2, v2(3^12−1)=4, hence 2 times the increment has valuation5; for F_3, v3(2^12−1)=2, hence scale9. At the odd unit primes the normalized derivative mod p is the sum of the two coefficient-weighted Fermat quotients. At 5 use (2^12−1)/5≡4 and (3^12−1)/5≡3, giving

    7·2^r·4+2·3^r·3 ≡ 2^r(3+(-1)^r) mod5,

never zero. At7 the first coefficient is divisible by7; (3^12−1)/7≡5, so derivative ≡10·3^r mod7, nonzero. Since U^t≡1 mod p, these first derivatives are stable throughout the phase. Each next target digit therefore uniquely selects the next address digit. This proves the isometry and all-depth bijection onto the corresponding ball. There is no appeal to a finite empirical coverage.

## 3. Exact simultaneous finite residue law

At requested precisions a≥5,b≥2,c≥1,d≥1, let

    K=2^(a−5) 3^(b−2) 5^(c−1) 7^(d−1).

An arbitrary target tuple at these precisions is attained on the eventual tail iff it belongs to one of the 12 boxes. Given that phase, the preceding unique lifts determine t modulo each of the four pairwise-coprime factors of K. CRT gives its unique t mod K. Thus every box contains exactly K attainable residue tuples and they are realized once per period 12K in m, for m≥max(a,b,5). Distinct phases are disjoint and intra-phase lifting is injective, so the eventual period is *exactly* 12K, not merely a valid multiple. Choose m=r+12t at or above the cutoff in the resulting residue class modulo12K; it is less than cutoff+12K. A literal tournament of m+4 vertices realizes the requested tuple with actual count H_m. The integer count may be exponentially larger than the moduli, so this is not an absolute target selector.

## 4. Size of the true local image

The joint closure has normalized product-Haar measure 12/(32·9·5·7)=1/840. Its marginals have measures 1/8 (2-adic), 2/3 (3-adic), 3/5 (5-adic), 6/7 (7-adic); the product is 3/70. Thus the true correlated image has only **1/36** the product measure. Although each marginal contains an open ball, most combinations of independently accepted local digits cannot be realized by one inflation size. All four extra points have measure zero. In particular this is not the 4^r paired digit geometry of the S287 reset; the explicit common phase, not an assumed independence, controls this different family.

## 5. Replay and archive transfer

Independent direct modular exponent recurrences in m, starting at max(a,b,5), give the following distinct tuples over a complete eventual period:

| (a,b,c,d) | unique tuples |
|--|--:|
| (5,2,1,1) | 12 |
| (6,3,2,2) | 2520 |
| (8,4,2,2) | 30240 |
| (7,3,3,3) | 176400 |

Each tuple belongs to the right phase box, with no collisions. 209,172 total exact checks, plus the four exceptional integers. To reproduce, keep modular 2^m,3^m at each modulus, update by multiplication, store the tuple and check its base phase residues. The stable derivative and CRT prove all precisions; the finite tests are independent controls.

Roots S269 Moon common-prime-power ratio bank, S281 marked doubling paid phase, S264 simultaneous CRT controller, and S286 conditional Apéry inverse. Noether's joint 2/13 reset sum order (commit fa4cef53e7d2617964fe4d73dec24a3612dc3059) concerns correlated binary addresses; here a single exponential clock has a finite twelve-phase obstruction with explicit product balls inside each phase. Weil's actual local-field distinctions likewise caution against multiplying marginal acceptance sets. Open local image and bounded modulus inverses do not furnish all positive odd integers or prove Chan–Pak; absolute height and renewal remain missing.
