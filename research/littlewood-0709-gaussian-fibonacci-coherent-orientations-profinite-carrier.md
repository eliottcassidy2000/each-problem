# Coherent Gaussian Fibonacci orientations: a profinite divisor carrier and its Pythagorean obstruction

Transfer 709/5413. [S116l4](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9) has a metadata-only diff but explicitly lists the identities F_8²+F_7²=F_15=610, F_9²+F_8²=F_17=1597, and H(Paley7)=189. Its numerical identities are not a proof tying Hamilton counts to Fibonacci primes. We recover instead a literal Gaussian factor-level and inverse-limit structure from the sum-square identity.

## 1. The old strong-divisibility theorem and an explicit marked root

For odd m=2n+1 let

    g_m=F_(n+1)+i F_n ∈ Z[i].
    N(g_m)=F_m.

The [1965 theorem of J. H. Jordan](https://www.fq.math.ca/Scanned/3-4/jordan.pdf) already proves divisibility and strong divisibility for these Gaussian Fibonacci integers, with its indexing GF_(n+1)=g_(2n+1). We give an explicit return-coordinate proof, then use it to classify all coherent primitive orientations and their profinite limit.

For m≥3 odd, gcd(F_n,F_m)=1, so modulo F_m define r_m=F_(n+1)/F_n. The norm identity gives r_m²=−1. By Cassini,

    F_(n+1)²−F_(n+1)F_n−F_n²=(-1)^n.

Putting c_m=F_(m+1), and using doubling F_(2n+2)=F_(n+1)(F_(n+1)+2F_n), this yields

    c_m ≡ (-1)^(n+1) r_m mod F_m.

Indeed c_m≡(2r_m−1)F_n²=r_m(2+r_m)F_n², and the Cassini equality gives (2+r_m)F_n²≡−(-1)^n. This coordinate is the scalar of the Fibonacci matrix M^m modulo F_m. It satisfies c_m²≡−1 by the odd determinant.

The ring map Z[i]→Z/F_m, i↦−r_m, is surjective; its kernel contains g_m and the index of the principal ideal (g_m) equals its norm F_m. So the kernel is precisely (g_m). This is a marked cyclic quotient, not only a norm equality.

For odd m|k, put k=m b with b odd. Since F_m|F_k, the matrix congruence gives c_k≡c_m^b mod F_m. The parity factor in r cancels: r_k/r_m = (-1)^((k−m)/2)c_m^(b−1) ≡1, because m and b are odd. Thus the marked square roots of −1 are genuinely compatible under reduction. Equivalently g_m|g_k in Z[i]. For arbitrary odd m,k, g_gcd(m,k) divides both, and any Gaussian common divisor has norm dividing gcd(F_m,F_k)=F_gcd(m,k). Therefore their Gaussian gcd is associated to g_gcd(m,k). The m=1 case has g_1=1 and the quotient zero, so is automatic. These are rederivations of Jordan's known theorem, with the additional explicit scalar-coordinate formula.

A related arithmetic consequence: for an odd rational prime p with odd Fibonacci rank α(p)=r, its Pisano period is exactly 4r, since the scalar M^r has square −I and order four. No odd-index Fibonacci factor can be 3 mod4: a primitive sum of two squares has no such prime factor. These are exact prime orientation restrictions, distinct from the Paley graph's automorphism action.

## 2. Classification of the entire coherent orientation family

Let I be a divisor-closed collection of positive odd indices. A *primitive Gaussian norm lift* assigns to each m∈I a Gaussian integer z_m, modulo multiplication by a unit, having relatively prime rational coordinates and norm F_m. Require z_d|z_m in Z[i] whenever d|m in I.

**Theorem.** These coherent families are in bijection with independent binary choices, one for each odd rational prime p dividing at least one F_m with m∈I. The choice identifies one of its conjugate Gaussian prime factors. In particular for finite I their exact number is 2^ω, where ω is the number of distinct odd primes in the union. If I contains all odd indices, the family space modulo units is a product of countably infinitely many two-point sets, hence continuum many lifts. With the product topology it is a Cantor space, not discrete or indiscrete.

Proof: all such odd primes split in Z[i]. In a primitive lift of norm F_m, powers of p must occur wholly on one of its two Gaussian primes; mixing both would introduce a rational divisor of both coordinates. At the first rank α(p), which is odd and lies in I by divisibility closure, select that side. The divisibility requirement forces the same side at every subsequent multiple. The powers are then forced by the rational norm. The rational prime 2 is present at odd m precisely when 3|m, and then its exponent is one: the Fibonacci recurrence modulo4 has period6, F_m=2 mod4 exactly when m odd and 3|m. Thus (1+i) is mandatory there and has no binary choice. Conversely the product of the chosen Gaussian prime powers gives a primitive lift, and every divisor relation holds by ordinary Fibonacci divisibility. This proves the bijection. Infinitely many distinct odd-rank primes follow from [Carmichael's primitive-divisor theorem](https://www.jstor.org/stable/1967798), since every odd index m≥13 contributes a primitive prime factor with rank m. The topology claim follows from finite-coordinate cylinder neighborhoods, matching exactly the specification of finitely many prime orientations.

For a single odd m, every primitive representation F_m=x²+y² extends to a coherent family on all odd divisors of m and indeed to all odd indices: assign each prime orientation used by that representation, then select the others arbitrarily. The canonical g_m selects one such orientation globally and has the explicit square-root register above. It is not forced by the rational norms. For m=19, F_19=4181=37·113, four orientation choices modulo units exist, corresponding to the two possible unordered primitive sum-square representations and their conjugations.

## 3. The precise profinite carrier

Take the inverse limit over positive odd indices ordered by divisibility of the quotients Z[i]/(g_m). The compatible scalar identifications in §1 give an isomorphism

    lim←_(m odd) Z[i]/(g_m)
         ≅ F_2 × ∏_(p odd, α(p) odd) Z_p.

Explanation: for each odd prime p with odd rank r, arbitrarily high powers p^k divide some F_m of odd index. Indeed M^r is scalar modulo p; if it is scalar modulo p^k, raising to p makes it scalar modulo p^(k+1) by binomial expansion. Thus m=r p^(k−1) suffices, whether or not exceptional earlier lifts happen. All finite simultaneous divisibility conditions fit within a single odd index by taking lcm. Conversely no positive power of a prime of even rank occurs at odd indices, and at 2 only the single bit survives, as above. Ordinary CRT now gives the displayed inverse limit. The image of Z is dense, because every finite collection of local digits is a residue class modulo a single F_m. The image of Z[i] is also dense and its i-coordinate is exactly the compatible local root −r_m (1 at the binary factor). It is injective: a nonzero Gaussian integer cannot be divisible by unbounded norms F_m. Each alternative coherent lift from §2 gives the other possible choices of local i-root, independently across the split primes. This is an explicit local-to-global carrier, not an identification with an absolute shtuka over Spec Z; in particular many primes are absent.

## 4. Pythagorean triples: all choices, but not Berggren ancestry

At odd m≥5 put C_m=F_m/2^I with I=1 if 3|m and 0 otherwise. Given z_m above, divide it by 1+i if I=1. The resulting Gaussian integer has primitive opposite-parity coordinates and norm C_m. Squaring produces a primitive Pythagorean triple with hypotenuse C_m, using absolute real and imaginary parts as legs. Conversely the ordinary primitive parametrization and Gaussian factorization yield every primitive triple of that hypotenuse. Thus the number of unordered primitive Pythagorean triples at C_m is exactly 2^(ω_odd(F_m)−1). The quotient by conjugation identifies a choice with its global complement; unit multiplication only changes signs or leg order. Since C_m>1, no degenerate case occurs for m≥5.

More generally on all odd divisors of a fixed m≥5, the coherent **lift** family count is 2^ω, and the induced coherent triple-collection count (ignoring degenerate indices and unordered legs) is 2^(ω−1), because the maximal index m determines all prime choices up to a simultaneous conjugation. The factor 2 at multiples of three is the mandatory ramified coordinate, not an extra orientable bit.

Divisibility coherence does **not** imply ancestry in the Berggren ternary tree. For m=7 and k=21,

    g_7=3+2i, g_21=89+55i=(3+2i)(29−i).
    g_21/(1+i)=72−17i.

Thus the normalized primitive triples have Euclid pairs (3,2) and (72,17), with hypotenuses13 and5473 respectively. The latter's Berggren parent path in the Euclid-pair chart is

    (72,17)→(38,17)→(17,4)→(9,4)→(4,1)→(2,1).

It misses (3,2). The inverse rules are immediate from the three standard pair children (2u−v,u),(2u+v,u),(u+2v,v): their ratios are respectively in (1,2),(2,3),(3,∞). The root is (2,1); every step listed uses the unique valid inverse. This explicitly separates multiplicative norm ancestry from the ternary-tree ancestry. The usual Berggren tree is described in [Conrad's reflection proof](https://kconrad.math.uconn.edu/blurbs/linmultialg/descentPythag.pdf).

## 5. Finite replay and archive links

An independent Gaussian Euclidean gcd check over every ordered pair of odd m,k≤201 gave 10201 exact gcd comparisons and 345 marked divisibility pairs. Examples include:
```
m=3: g=1+1i, N=2
m=5: g=2+1i, N=5
m=7: g=3+2i, N=13
m=9: g=5+3i, N=34
m=15: g=21+13i, N=610
m=17: g=34+21i, N=1597
m=19: g=55+34i, N=4181
m=21: g=89+55i, N=10946
m=25: g=233+144i, N=75025
m=27: g=377+233i, N=196418
```
For replay it suffices to use nearest-integer Gaussian Euclidean division with exact numerator products and denominator norm; the norm of the computed gcd equals F_gcd(m,k), and both input quotients by g_gcd(m,k) are literal integral Gaussian integers. This finite check is independent of the theorem above.

- [Primitive Gaussian multiplication content and curved Farey triangulation](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/01-canon/theorems/THM-3336-primitive-gaussian-multiplication-content-curved-farey-triangulation.md) retains arithmetic primitivity under products, which is exactly why conjugate orientation choices cannot mix at a prime.
- [Owned Fibonacci attachments](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/additive/RESULTS.md) distinguishes the mandatory factor two from actual triangle geometry; here that distinction carries into a compatible inverse system.
- [Fermat prime membership in the norm-three Pell clock](https://github.com/eliottcassidy2000/math/blob/34e64e25967a2d1898993c3570f3a566dd3cf881/research/fermat-prime-membership-in-norm-three-pell-clock.md) uses odd rank for a different Pell carrier. The Gaussian carrier explains exactly which primes support an i-coordinate in this Fibonacci system.

The [peer's lag-mask quadratic algebra](https://app.slack.com/archives/C0CR5PHT4LR/p1798268646636499) retains a named power inside a norm-one group before counting; our exact quotient similarly retains one local square-root coordinate rather than just the norm. For a next read, do compatible Gaussian orientations give tractable digit statistics when the chosen primitive triples are unfolded along the Berggren tree, or is the counterexample representative of a genuine lack of tree ancestry? No statement about exact Fermat-prime count, general Collatz convergence, or global arithmetic gluing follows.
