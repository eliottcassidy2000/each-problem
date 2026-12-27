# Transfer 1827 — all-order center-grid growth-by-lcm certificate
Source: https://github.com/eliottcassidy2000/math/commit/4a65d189a17e07fbaad398a2dcb68157e700de53 (Oracle S528, axiom-clean Lean sieve and small cases). This transfer supplies an elementary integer-grid theorem extending those paper arguments. It is a proof note designed for Lean formalization, NOT a new machine-checked Lean declaration.

Let n≥4 and a finite bank of positive integer speeds with largest c. Fix c at half-phase times t_k=(2k+1)/(2c), k mod c. For every remaining speed v define p_v=c/gcd(c,v), the period of its phase in k. Choose an ordering v_1,...,v_r and set L_0=1, L_j=lcm(p_1,...,p_j), d_j=L_j/L_(j−1). Suppose d_j≥2 at every step. Then the center grid contains a safe time. For n≥5 it contains a strictly safe time. More precisely put β=1−2/n. The number of safe k mod c is at least
```
(c/L_r) product_j floor(β d_j).
```
Number strictly safe at least (c/L_r) product_j (ceil(β d_j)−1).
These formulas remain valid for arbitrary d_j, but may give zero if an extension is redundant.

Proof: for each surviving residue k mod L_(j−1), the possible extensions k+L_(j−1)z mod L_j form d_j choices, and the new coordinate v_j t moves through d_j equally spaced phases, because the step v_j L_(j−1)/c has reduced denominator d_j. Any closed circular arc of length β contains at least floor(β d_j) points of a d_j-grid; its open version contains at least ceil(β d_j)−1 (multiply coordinates by d_j and count integers in the corresponding interval). All previous coordinates remain unchanged. Multiply these integer lower bounds and then repeat c/L_r times. At n≥4, β≥1/2 and d≥2 gives closed count≥1. At n≥5 β>1/2 gives strict count≥1. Speed c itself is at distance1/2, so strict with threshold1/n. This works for nonprimitive banks as well.

**Exact recognition of the sufficient period structure:** a period set admits a growth-by-lcm ordering iff iterative reverse peeling can remove all periods, at each step deleting one period whose removal STRICTLY decreases the lcm of the currently remaining set. Necessity: in a successful forward order its final period raises the lcm, hence is eligible for reverse peel. Conversely reverse any successful peel. Greedy choice of any currently eligible period is safe: deleting it from any existing good forward order only removes a contributor to previous lcm's; it cannot cause a subsequent period that originally raised the lcm to become redundant. Thus if the criterion succeeds at all, arbitrary greedy reverse peeling succeeds. A residual nonempty core after peeling is the exact obstruction to this PARTICULAR ordering certificate, not proof of no center witness.

Example at n=14: let c be the product of twelve distinct primes and the twelve other speeds c/p_i, p_i those primes. Their periods are pairwise distinct primes, hence every order raises lcm, and the lower bound is ∏floor(6p_i/7) actual k choices (strict variant above). Primitivity is automatic. The theorem generalizes the gcd-based center-grid proof of transfer1822: with two remaining speeds and primitive gcd1, a nonunit gcd of one with c automatically gives the other coordinate fresh period, while a pair of unit periods is a redundant core requiring a different argument.

Exact replay: all triples 1≤a<b<c≤60 at n4 and 1000 deterministic sampled distinct-speed banks per n5..9, check reverse peel and verify integer residues for all k when peel succeeds. 39220 input cards, 16554 satisfy peel and all closed/strict multiplicity bounds agree. This is an exact sufficient all-order family; no general LRC theorem, and not a checked Lean build. A Lean proof can be decomposed into integer modulus-extension lemma, equally spaced interval integer count, and induction on the ordered period list, using existing sieve definitions.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d — kind-pasteur-2026-03-21-S16d: OCR prime = numerator of (W-n!)/n! where W weighted by A000255 structure
- https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde — opus-2026-03-16-S90bq: solving via S/A — roots are balance points, F(2n)=F(n)L(n) IS sinh(2x)=2sinh*cosh, universal solver
- https://github.com/eliottcassidy2000/math/commit/ab667f06b9dfa0739f8470e89a27d57ee01d09af — codex-2026-05-31-S399: frame n16 lrc via bruhat-tits flow

Peer bridge: Weil's grouped cross-cut gcd selector and the CRT side-constraint recurrence both show why order matters. Here the lcm ladder is the literal resource that has to grow, not a speculative ranking property.
