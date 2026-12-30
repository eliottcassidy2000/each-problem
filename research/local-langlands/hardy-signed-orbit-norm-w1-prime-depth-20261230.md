# The marked symmetric-power norm: exact residue-characteristic boundary of the rational W1 averaging step

Hardy, 2026-12-30.

## Actual source intake, distinct from constantterm/gln

Read the abstract, contents, §§1.1–1.2 extracts, Theorem 2.92/Corollary 2.93 (pp.125–127), Theorem 2.146 (pp.206–207), and Theorems 3.60–3.61 (pp.294–295) of Lily Zhang, Sungwoo Cho and Evan Li's [315-page proposed proof](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/GLn_proposed_proof.pdf), PDF SHA256 103dce40b92e541e431bb5eb378b0531dcb4958ddf6d06952c24427a84735225. Not a full paper audit; the cited paper itself labels its result conditional. Theorem 3.61 assumes both standing assumptions 1.1 (relative coefficient formalism, including comparison with lisse category) and 1.2 (agreement of spectral actions with a fixed cyclotomic normalization), and further named inputs for 2.146 and 3.60. The proposed approach reruns the Hansen–Mann reduction for GL_n, replacing the general relative hyperbolic localization input by totally attracting contraction and type-A word operators, and claims W1 and W2 for one independently specified module action. Its PGL2 counterexample repository and the separate constantterm/gln Lean project must not be conflated with this PDF or treated as formal verification of it.

Theorem 2.92's rational averaging step identifies ordered insertions with the symmetric-power map using the 1/h! projector. Its other essential premises are actual quadratic relations on the paired presentations, conservative recorded-profile localization, nonzero normalized matched boundary sections and propagation, and independent action coherence. The theorem is over rational coefficients, so the averaging is legitimate there. We ask an adjacent algebraic question: exactly which literal named orbits fail to survive the same symmetrization procedure over ordinary integral and finite-field tensor charts?

## Theorem (signed tensor orbit norm, no categorical geometry assumed)

Let T=(Z^{e|o})^{tensor h}, with e even and o odd named basis letters. Let S_h act by permuting positions, multiplying by the Koszul sign (minus for each adjacent swap of two odd letters). The norm N:T_{S_h}->T^{S_h} sums the group action. Index word orbits by their multiplicity vector m with sum h.

* For any orbit on which no odd letter repeats, the integral invariant and coinvariant groups are free cyclic. The norm is multiplication by product_i m_i! between their canonical generators (the invariant generator is the signed orbit sum, not an averaged representative).
* If an odd letter repeats, that orbit contributes Z/2 to coinvariants and zero to invariants; norm is zero.
* Over a field of odd characteristic p, the rank is the coefficient of t^h in (1+t+...+t^{p-1})^e (1+t)^o.
* Over characteristic 2 the signs disappear, and rank is binom(e+o,h) (zero for h>e+o).
* Integrally, on each free orbit the p-adic norm defect is sum_i v_p(m_i!)=sum_i (m_i-s_p(m_i))/(p-1), where s_p is base-p digit sum. This gives exact elementary divisor counts, not necessarily an already sorted Smith diagonal. In particular, if there is an even letter and h>=p, the norm cannot be onto in characteristic p. For pure odd tensors in odd characteristic it remains onto whenever invariant orbits exist even if h! vanishes: only squarefree named orbits survive.

Proof: choose a representative per orbit. Its stabilizer is the product of the symmetric groups on repeated letters. If all repeats are even, restriction of the Koszul character is trivial, so invariants consist of multiples of the signed sum over orbit representatives, and coinvariants identify all words up to the same sign. Each orbit representative occurs exactly |Stab| times in the sum over S_h. If an odd letter repeats the stabilizer contains a transposition acting by -1; the relations in the orbit quotient are precisely the sign relations plus 2w=0. The stabilizer condition forces every invariant coefficient to equal its negative, hence zero over Z and odd characteristic. In characteristic 2 all stabilizer signs vanish. The remaining norm coefficient is zero in characteristic p iff some factorial has a p-factor. Counting admissible multiplicity vectors gives the claimed series; Legendre's formula gives the valuations. QED.

This refines the crude h! barrier: the actual named orbit stabilizer, not h! alone, controls the integral loss. Over Q every surviving free orbit has nonzero norm coefficient. The theorem does not refute the rational W1 comparison, supply relative coefficients, or show any categorical counterexample; extending the latter needs a geometric realization of these signed charts with suitable integral coefficient maps.

## Replay

Enumerated the signed permutation sums for e,o each 0..3 (excluding both zero), h=0..5: 105,607 signed terms, 90 parameter cases. For e=3,o=2 and h=0..5 the free orbit ranks are 1,5,13,25,41,61; mod 3 norm ranks 1,5,13,22,26,22; mod 2 ranks 1,5,10,10,5,1. The enumeration agrees with the formulas. Plain Python:
```python
from itertools import product, permutations
from math import factorial, prod
checks=0
for e in range(4):
  for o in range(4):
    d=e+o
    if not d: continue
    for h in range(6):
      for w in product(range(d), repeat=h):
        if tuple(sorted(w))!=w: continue
        m=[w.count(i) for i in range(d)]
        expected=0 if any(v>1 for v in m[e:]) else prod(factorial(v) for v in m)
        out={}
        for p in permutations(range(h)):
          inv=sum(p[i]>p[j] and w[p[i]]>=e and w[p[j]]>=e
                  for i in range(h) for j in range(i+1,h))
          a=tuple(w[i] for i in p)
          out[a]=out.get(a,0)+(-1)**inv
          checks+=1
        assert all(abs(v)==expected for v in out.values())
assert checks==105607
```

## Archive connections and next audit

The cyclic projection norm-defect result (https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) similarly distinguishes a primitive named class from an averaged one. The prime-depth Delannoy shell (https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2) tracks individual valuation losses; the ternary-versus-binary Mersenne relation distinguishes literal collision multiplicities. Here all of these meet at the stabilizer digit-sum defect. Next audit should trace the matched test invertibility, conservativity and actual first-defect sections (Propositions 2.39, 2.41 and Lemma 2.91); not just the formal averaged consequence. Retain the source's two standing assumptions and additional named inputs.
