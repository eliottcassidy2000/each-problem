# Transfer 1897 — sharp nonshield cover number in the first pinch-denominator band

Source: [Codex S558](https://github.com/eliottcassidy2000/math/commit/253ee079750a7ddaa6b104e711c8c395b9596531), THM-396 universal blocker. The archival counterexample for (3,12) used five nonshield speeds to cover all safe pinches. The whole first denominator band admits a sharp classification.

**Theorem.** Fix n≥3 and a pair a,b, put D=a+b and s=D/gcd(a,b)≤n. Consider pinches m/D (modulo 1) with the pair itself safe at 1/n. If n<D≤2n, the minimum number of additional nonshield blockers (c not divisible by D) whose strict dangers cover all such pinches is
```
φ(D)/2 + ω(D) − [s is prime].
```
Each minimum cover consists of one unit blocker for each antipodal unit pair modulo D, and one pure prime-divisor blocker for each prime p|D with p≠s. For D≤n no nonshield cover is possible. This is a local statement with arbitrarily chosen blocker speeds; other global constraints may prevent the construction.

Proof: the reduced pair numerator a/g is a unit mod s, so the pair is safe exactly when m is not divisible by s. At n<D≤2n, strict danger ||cm/D||<1/n is equivalent to cm≡0,±1 mod D (at D=2n the ±2 boundary is safe). If m is a unit and c nonshield, only ±1 are possible; therefore c is a unit and it blocks exactly one antipodal unit pair, c^{-1} and −c^{-1}. All units are pair-safe, so φ(D)/2 distinct unit blockers are necessary and sufficient for the unit layer. No such c can block a nonzero nonunit m (its product is nonzero nonunit). Conversely for nonunit c, its dangerous product with a nonunit is necessarily zero, equivalently Q|m where Q=D/gcd(c,D)>1. For each prime p|D with p≠s, m=p is pair-safe and nonunit (D composite from s≤n<D). It can only be covered by a nonunit blocker with Q=p. Distinct primes require distinct blockers. They suffice because every pair-safe nonunit m has some prime divisor p of D with p≠s: if s is prime, s∤m excludes that p; otherwise s is not any prime. Choosing c=D/p provides the appropriate block. Distinct physical speeds can be chosen by adding multiples of D to residues. If D≤n, dangerous products are zero only, and no nonshield blocks any unit. This proves sharpness and the local minimum structure.

For the archived pair (3,12) at n=14, D=15,s=5. Minimum=8/2+2−1=5. Four unit blockers are necessary for the 8 unit marks; one Q=3 blocker is necessary for the four pair-safe nonunits divisible by 3. The five example speeds in the archive indeed have exactly these roles. For n=14, D=16,s=2, the minimum is just four unit blockers, since all pair-safe m are odd units.

General D beyond the first band still has an exact individual coverage count. Write h=gcd(c,D), Q=D/h, g=D/s, h'=gcd(c,g), Q'=g/h'. Then
```
# pair-safe pinches killed by c =
h(2 floor((Q−1)/n)+1)−h'(2 floor((Q'−1)/n)+1).
```
This counts bad phases over all m mod D and subtracts the m divisible by s. For D>2n multiple antipodal units can lie in a danger interval; the first-band classification does not automatically extend.

Replay: for n=4..18 and n<D≤2n with all proper divisors 2≤s≤n, 349 exact residue-card constructions cover all pair-safe marks with the stated number. The proof supplies the lower bound for every band, independently of the replay. This refines the [prime-power departure antichain](https://github.com/eliottcassidy2000/each-problem/commit/d44874197bcdca1a26fe34dfff4c18ed91888fb2) by requiring separate private unit and prime witnesses. It does not prove compatibility of covers for all pairs of a fixed bank or settle LRC.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d — kind-pasteur-2026-07-18-S128c60: THM-1061 + THM-1051 completeness annotation + HYP-7510 + session log
- https://github.com/eliottcassidy2000/math/commit/2be8cdf498176fd92fb30d71903cd75786f8f3a8 — kind-pasteur-2026-03-22-S20bt: Tilings*|Aut|=H theorem proved for all iso classes
- https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6 — kind-pasteur-2026-03-22-S20aj: meta-graph sequences n=3..6, hypothesis testing
