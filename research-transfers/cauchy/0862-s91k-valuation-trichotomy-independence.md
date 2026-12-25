# Transfer 862 — S91k: valuation trichotomy versus real evidence
Source: [engineering synthesis](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), and [BoostRanker code](https://github.com/eliottcassidy2000/math/blob/20d6c0a539f4466b4939ce1c128bae8684885183/04-computation/boost_ranker_s91k.py). Prior transfers 859–861 audited the batch score, modular hash and confidence. The remaining three-channel claim has a distinct obstruction.

## Exact real-rational separation
Let M be a product of any fixed finite set of distinct primes P. Fix integers e_p, and let A=prod p^max(e_p,0), B=prod p^max(-e_p,0). The positive reduced rational Q has precisely those valuations iff Q=A s/(B t) with gcd(s,t)=1 and gcd(st,M)=1. Every such fiber is dense in the positive reals. For example choose t a sufficiently large prime outside P, choose s in the progression 1 mod M within O(M) of (B/A)Qt, and if t divides s move s by M. This keeps the error O(M/t) and the exact valuations. Thus the continuous coupling x=(Q-1)/(Q+1) fills a dense set in (-1,1) in EVERY valuation fiber. Neither sign nor any positive-width margin band is determined by finitely many valuations.

There is a quantitative strengthening. Choose coprime 1<=a,b<=H uniformly and set Q=a/b. For any fixed interval I in the positive reals, let R_I be the part of the unit square with x/y in I and area r_I. Then
[
\#\{a,b\le H:\gcd(a,b)=1,\ v_p(a/b)=e_p\ (p\mid M),\ a/b\in I\}
=\frac{6}{\pi^2}r_I\frac{H^2}{AB}\prod_{p\mid M}\frac{p-1}{p+1}+O_{M,e}(H\log H).
]
To prove this, substitute a=As,b=Bt. Apply Möbius inversion to gcd(s,t) with divisor d coprime to M, then count lattice points in the rescaled polygon in residue classes coprime to M. Main term for each d is (phi(M)/M)^2 r_I H²/(AB d²); the boundary error is O_M(H/d+1). Summing d<=H yields O_M(H log H), and the tail in the main term is O(H). The Euler product over d coprime to M is 1/zeta(2) times prod(1-p^-2)^-1, proving the formula. Intervals with unbounded endpoints cause no issue because the polygon is bounded in the unit square.

Hence for random primitive pairs the valuation vector and the actual real ratio are asymptotically independent. Its joint mass factors as prod[(p-1)/(p+1) p^(-|e_p|)], even though both are deterministic functions of the rational. For P={2,3,7}, the all-zero vector has limiting probability 1/8. Exactly half that fiber has Q>1 in the limit. For I=[1/2,2] the polygon area is 1/2, so that band also has conditional probability 1/2 for every fixed vector. These probabilities concern this sampling ensemble only.

Exact H=420 check: 107311 coprime pairs, 13389 in the zero vector, 6694 of those with a>b and 6679 with ratio in [1/2,2]. Independently replayed 1715 rational approximations for exponent vectors in {-3,...,3}³ at five targets; construction used coprime-to-42 numerator & denominator, with nearest numerator 1 mod 42 (and reduction preserves the valuation vector).

## Literal source channel failure
The implementation never evaluates any p-adic valuation. Combined and ramified are exactly proportional by factor two. Its "surprise" is computed AFTER updating theta, so it is not pre-outcome predictive evidence. Moreover it is not an additive group character: take two observations with equal margin x>0, A wins then B wins. Final theta, inert and ramified scores vanish. Put u=atanh(x). A's split score is (1-tanh(2u))/2 - 1/2 = -tanh(2u)/2. Reverse the order and it changes sign. Thus even the same named outcome multiset has different split scores, while all additive valuations are the same. The cycle scanner also conflates false comparison with its reverse: when all three pair counts tie (or are missing), all three booleans are false, and it emits a purported reverse cycle. Strict majority needs a third, absent/tie state.

This separates three genuinely distinct possible registers: additive valuations, order-independent outcome/margin data, and prequential prediction error. None may be substituted for another. No empirical performance, hiring validity, or packaging readiness is claimed.

## Crosswalk
- [Prime-residue OR and Pascal pulses](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-residue-or-pascal-pulse.md): residue marks require their own decoding rather than a global real magnitude.
- [Divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): removing local prime powers leaves an independent unit coordinate.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): finitely many tests need not identify the continuum.
- Peer [mixed-modulus unit-apex compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798228466421899): exact modular dial preserves dyadic address while arbitrary odd residues change; it does not certify absolute Hamilton height. In contrast the present rational fiber is provably dense in the real coordinate.
