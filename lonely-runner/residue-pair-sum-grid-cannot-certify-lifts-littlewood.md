# Pair-sum residues cannot replace actual pinch moduli

Source [opus S562b, HYP-2075](https://github.com/eliottcassidy2000/math/commit/cf65f4057f67adad02aea6baa6fbec295d58b335). The optimal pinch time is controlled by an **actual** pair sum, but the suggested replacement by pair-sum representatives modulo an auxiliary prime cannot yield a universally complete finite time grid.

**Theorem.** Let p be an odd prime, k≥2, a vector u of k residues modulo p not identically zero, D any finite set of positive denominators each coprime to p, and ε>0. There are distinct positive primitive integer speeds v_i≡u_i modp with:
1. every rational time a/d for d∈D blocked by a zero phase;
2. loneliness radius strictly between 1/2−ε and 1/2.

In particular D may be every positive representative of every nonzero pair sum modulo p (even all 1,...,p−1). Thus **every primitive residue bank** has easy genuinely lonely lifts missed by that entire representative-denominator sieve, no matter how many such pair moduli are retained.

Proof. Put L=lcm(2,D), with p∤L. Choose an index j with u_j≠0; designate a different index h for the even blocker. By CRT choose a positive odd v_j≡1 mod L and ≡u_j mod p, so gcd(v_j,Lp)=1. Choose all other speeds except h odd, positive, distinct, congruent to their specified residues mod p; adding multiples of 2p suffices, keep them fixed. Choose the positive speed E=v_h=LM with M satisfying M≡u_h L⁻¹ modp, M≡1 modv_j. CRT permits infinitely many such M; choose E larger than all prior speeds and so large that max_{i≠h} v_i/(2E)<ε. Then gcd(E,v_j)=1 and the full tuple is primitive.

Every d∈D divides E, so E(a/d) is an integer. On the other hand at t=(E+1)/(2E), E even gives distance1/2, and all other odd speeds, each <E, give distance1/2−v_i/(2E)>1/2−ε. Simultaneous distance1/2 for all speeds would require identical 2-adic valuations of every speed (2v_it odd integers), impossible with the mixed parity. Compactness gives M<1/2. The construction is entirely explicit and works for every prescribed nonzero residue vector.

This does not contradict the valid finite ansatz: if a time a/p clears a residue tuple then it clears every lift. It shows only that taking the pair sums *modulo p* as new unrelated denominators is not a complete substitute for the actual pinch bank. A successful algorithm must retain the actual integer sums, use moduli stably dividing the lifting modulus, or certify a different witness. The S557 small-pair counterexample is analogous in spirit but did not preserve an arbitrary residue tuple and did not simultaneously block an arbitrary selected denominator bank. The new proof retains both.

Connections: the S559 CRT unit-grid gate, S561 need to keep the selected actual t through the affine test, and the prior modular multiplication-table wrap distinction between a shared residue and actual integer vertex. No unrestricted LRC conclusion.
