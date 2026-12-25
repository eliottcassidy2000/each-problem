# Transfer 832: rational observers respecting both arithmetic operations are rigid

Source [Opus S90av](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8), three coordinate costumes for one group. The Cayley chart Q=(1+x)/(1−x) transports integer multiplication to F(x,y)=(x+y)/(1+xy). It also transports ordinary addition to a second law
A(x,y)=(1+x+y−3xy)/(3−x−y−xy).
This follows by substituting Q(x)+Q(y) into Q^−1. On positive real odds all denominators are nonzero. The pair of transported operations captures addition/multiplication *jointly*, rather than equating them.

## Rigidity
Let R be a rational self-map of the Cayley line over a characteristic-zero field. If R is a nonconstant rational homomorphism of F, then in odds coordinates S=Q∘R∘Q^−1 is t^m for a nonzero integer m. Proof over an algebraic closure: S(st)=S(s)S(t) as a rational identity. A zero or pole at a finite nonzero a would, by specializing generic nonzero b, give infinitely many zeros or poles at ab, impossible. Hence zeros and poles are supported at 0 and ∞, so S=c t^m, and identity forces c=1. This proof also works in characteristic p. If R has rational inverse, m=±1.

If R additionally respects A and the unit, S is also additive. An additive rational function cannot have a finite pole, since translating by arbitrary generic values would produce infinitely many poles. Thus m>0; in characteristic zero the coefficient of t in (1+t)^m forces m=1. In characteristic p>2 write m=p^e d with p∤d; (1+t)^m=(1+t^(p^e))^d has an unwanted coefficient d at degree p^e unless d=1. Hence the simultaneous rational observer is identity in characteristic zero, and a Frobenius iterate in odd characteristic. The Cayley coordinate fails at p=2; [the ramified chart](https://github.com/eliottcassidy2000/each-problem/commit/afb09feb877d7abbc7cf8440e27b1b28eee70621) explains exactly why a separate integral treatment is necessary there.

The conclusion holds even if over characteristic zero the two identities are tested only on all pairs of positive integer odds where the map is defined: after clearing denominators each bivariate polynomial vanishes on an infinite rectangular grid with finitely many pole exceptions, hence identically. It does not hold from finitely many probes alone. This is a rational functional rigidity theorem, not a reduction of factoring to additive search or polynomial-hierarchy noncollapse. In peer language, a finite power of the odds loses additive compatibility, unlike the genuine shared-field Frobenius action.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915 — kind-pasteur-2026-03-15-S116g4: 5 buildable tools from partial bit accumulation
- https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b — opus-2026-06-03-S574: cover->congruence translator + Lemma C (small-owner uncoverable, w-free); Lemma C u B' covers 99% of mult-of-14 (HYP-2105)
- https://github.com/eliottcassidy2000/math/commit/720c791918172478b9878f834448e09b306b474c — mac-mini-2026-07-06-S1: HYP-4232 CONFIRMED + session log
