# Erdős–Straus: rational CRT banks have only square-divisor rays

**Scope.** This classifies short Type II multiplicities in progressions specified by one fixed signed rational residue across the entire short window. It neither bounds all progressions nor proves [Erdős #242](https://grandchallenge.ai/MATH-PROGRAMME/erdos/problems/0242/).

Start with [Jiang, §6](https://arxiv.org/html/2609.09204v1#S6), the [continued-fraction and three-bank refinement](https://github.com/eliottcassidy2000/math/blob/1980bf7a5efc812c131e4b10d79b9bc8f62392d5/research/ramanujan_erdos_straus_short_type_ii_continued_fractions_prime_banks_20261213.md), and the atlas's [divisor and unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/df16e354ad5a544700f49a059df488c3d820f248/concepts/divisor-symmetry-unit-quotient/README.md). The key marks are the two primitive factors and the integer quotient: a single congruence on the product loses both.

Fix integers m≥4 and coprime s,t≥1, and a sign ε∈{−1,+1}. Set L= lcm(mY−1:1≤Y≤K). Take prime p>mK² with tp≡εs (mod L), assuming gcd(st,L)=1. The smaller scaled denominator Y of a Type II solution gives one pair a,c>0 with gcd(a,c)=1, Y=ach (h≥1), and
```
ta + εsc = j(mach−1).
```
Conversely these data recover the solution uniquely: let b=(a+pc)/(mY−1), x=bY/c, Z=bY/a, so the three denominators are x,pY,pZ. The bound p>mK² implies b≥a; p does not divide b because 0<a≤K<p. Thus we count unordered last two denominators once.

## The whole list of infinite families

For the **positive** sign there are no infinite families. For the **negative** sign:
- j=0 means (a,c)=(s,t) and h arbitrary; it contributes exactly floor(K/(st)).
- j<0 can be unbounded only when t=1 and m divides s. Put Q=s/m. For each a with a²|Q there is one family h=Q/a², c arbitrary coprime to a, Y=(Q/a)c.
- j>0 is the same family with (s,t) and (a,c) swapped; it requires s=1 and m|t.
- Everything else belongs to a finite list independent of K; the list is exactly computable.

**Proof and effective cutoff.** Put M=max(s,t), H=floor(2M/(m−1)) and J=floor((s+t)/(m−1)). For j≠0,
```
|j|(m−1/Y) ≤ t/(ch) + s/(ah)
```
so |j|≤J and at least one of ah,ch is ≤H. When ah≤H, rewrite as c(jmah−εs)=ta+j. If its coefficient is nonzero, c≤MH+J and Y≤H(MH+J). If both sides vanish, j=−ta and εs=−mt a²h, giving exactly the stated negative-sign family. For ch≤H instead use a(t−jmch)=−εsc−j; both sides vanish exactly when j=sc and εt=−ms c²h. This proves a global cutoff for every exceptional row, rather than just stabilization along a sampled sequence.

For either active square-divisor family, its contribution per K is
```
sum_{d²|Q} φ(d)/Q = u/Q,
u = product over primes q of q^floor(v_q(Q)/2).
```
The first equality counts coprime positions on each ray; the second uses the identity sum_{d|u} φ(d)=u. Thus **−m and −1/m jointly maximize the limiting slope**, exactly 1+1/m. If Q≥2 then u/Q≤1/√Q; without a square-divisor family the slope is at most 1. The positive sign always has slope zero. The actual prime progressions exist for arbitrarily large K exactly when every prime factor of st divides m: any other factor eventually divides some mY−1. For admissible rationals, Dirichlet supplies arbitrarily large primes for every K. The slope is with respect to K along those progressions, not a distribution assertion over all primes.

## Exact test at m=4, residue −16

The finite exception list consists of just Y=1, (a,c,h)=(1,1,1). Indeed the negative-sign branch j<0 can be written with r=−j as c(16−4rah)=a−r. Here r≤5 and ah≤floor((16+r)/(4r)). For r=1 the only nonzero-coefficient solutions would have c=(a−1)/(16−4ah), with numerator 0–3 and denominator at least four, impossible. For r=2 one has ah≤2, and ah=1 gives a negative c while ah=2 gives the known ray only. For r=3,4,5 one has ah≤1, and r=5 gives c=1 while r=3,4 gives no positive solution. The j>0 branch has a(1−4jch)=16c−j>0 for 1≤j≤5, impossible. Thus
```
S(K) = floor(K/16) + floor(K/4) + floor((K+2)/4) + 1     (K≥1).
```
This splits the earlier −m effect into genuinely different support rays at −16, with the coprimality mark removing alternate positions on one ray. A direct divisor scan checked 459,520 windows over signed reduced fractions with s,t≤24, m=4,...,8 and Y≤128, including 45,732 beyond the analytic exception cutoff. These checks supplement, not replace, the proof. The next open question here is what slope can arise when the CRT residues cannot be written as a single rational of fixed height; the zero/positive bank alone cannot force any Type II witness for a general prime.

**Beyond fixed rational banks.** [Universal short ceiling](https://github.com/eliottcassidy2000/math/blob/e1501f012abd1b258115955d2acef891b35a8944/research/erdos_straus_sharp_universal_short_type_ii_pell_descent_20261214.md) and [complete Pell ladder](https://github.com/eliottcassidy2000/math/blob/c5cd1f11f61976690ffe96e958d16a29a2f56cbd/research/erdos_straus_all_double_rows_pell_ladder_erdos_20261214.md) classify doubled residues for arbitrary prime classes at short length. [Extension to m≥2 and a second-term count](https://github.com/eliottcassidy2000/math/blob/38e47b80bf9fd91f55c528358c7a241341f5f6b9/research/erdos_straus_pell_ladder_low_numerators_and_second_term_20261214.md) preserves the same sharp ceiling. Erdős #242 remains open.

[Exact all-level collision count](https://github.com/eliottcassidy2000/math/blob/0b8ec0142054b14182c1c50f8e465a688ca4b0e3/research/erdos_straus_pell_uniform_one_parameter_boundary_20261214.md): each inverse Pell level reduces to an ordinary divisor sum and at most one exact boundary evaluation. This refines the count of double classes, not the first-witness question.

**Extremal-height update.** For fixed m, saturation K+floor(K/m) needs p≥exp(exp(log K/(40 log log K))) for sufficiently large K. Below it, the deficit is at least order K/log K. Prime-index rows have only the base Pell rung, reduce to two exact tagged congruences, and are charged by their distinct large prime factors. [Proof](https://github.com/eliottcassidy2000/math/blob/2dda9f63049840fc1ea4c73cf63fe77eb4edf7a4/research/erdos_straus_extremal_short_bank_requires_large_prime_20261214.md). This is separate from first-witness existence and from average or distributional Type II laws.

**Sharper height:** Nath–Jha's large-factor theorem on the actual polynomial m²ℓ−1 gives log p ≥ cₘK^0.6265 for saturation, with deficit at least order K/log K below that. [Stable transfer](https://github.com/eliottcassidy2000/math/blob/ce412ae24ae2a0178ec572646d4949d38a18adca/research/erdos_straus_extremal_short_bank_requires_large_prime_20261214.md#unconditional-exponent-06265-from-linear-polynomials-at-prime-arguments).
