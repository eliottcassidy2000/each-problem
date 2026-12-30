# Transfer 3275 (Opus S54): wide covering banks with non-Eisenstein exact maximizers

Source archive: [S54 hard-case resonance exploration](https://github.com/eliottcassidy2000/math/commit/3eef6e8e70105283092f703a7316564360f31568), in particular 04-computation/decomp_hardcase_resonance_opus_20260703_S54.py. It asks whether covering 13-families with a slow runner and a wide, non-near-equal far part are forced to be a 13-spaced resonant comb at an Eisenstein denominator. Covering alone cannot do this, even if we require the nonresonant denominator to be the unique maximizing denominator. This is a structural counterfamily, not a counterexample to LRC.

Let L be any positive multiple of lcm(2,...,14), q=L+1, t0=L/(7q). Put
  S={1,2,3,4,5,6,L,1+k_1 q,...,1+k_6 q},
where k_i are distinct positive integers. The speeds are distinct and L alone covers every modulus 2,...,14. By the [consecutive-core exact maximum](https://github.com/eliottcassidy2000/each-problem/commit/b8010fbcf2c24da474b8d2883c21f7e75b166fde) applied to n=7, V=L, the seven-element core has maximum t0. Every new speed has phase t0 at t0, since qt0=L/7 is an integer. Thus S has precisely the same maximum t0, larger than 1/14.

For completeness, the unique maximizers on the circle are t0 and 1−t0. The Farey core lemma in the cited proof gives t=a/7+δ with (a,7)=1 and |δ|≤1/7−t0. The tail requires ||Lδ||≥t0, forcing equality in |δ|≤1/7−t0. For δ<0, the unique core b with ab=1 mod7 forces b|δ|≤1/7−t0, hence b=1,a=1. For δ>0 the unique core c with ac=−1 mod7 forces c=1,a=6. There is no wrap in these local evaluations because δ is at most 1/(7q). Therefore both maximizing times have reduced denominator q (gcd(L/7,q)=1).

The six arbitrary k_i can be chosen with arbitrary prescribed residues mod13, because q=1 mod13, and so the added far speeds have arbitrary prescribed residues mod13. Their neighboring ratios can be made as large as desired by successively choosing k_i in the desired congruence class. In particular the seven far speeds can be separated by any given factor and can occupy seven distinct residues mod13. No global 13-spacing or near-equal cluster is forced.

Choose L=1081080=3·lcm(2,...,14). q=1081081 is divisible by 17. No Φ6(n)=n²−n+1 is divisible by 17, since its discriminant −3 is a nonsquare mod17 (equivalently a root would have order6, impossible in F17*). Consequently q cannot be equal to or divide any Φ6(n). It is also not a multiple of any Φ6(n) in the archive's explicit range 2≤n<60, by the following literal check:
```python
from math import lcm
L=3*lcm(*range(2,15)); q=L+1
assert (L,q)==(1081080,1081081) and q%17==0
for n in range(2,60):
    p=n*n-n+1
    assert q%p and p%q
```
For avoidance of any finite list of Φ6 values, let L be a multiple of their lcm and lcm(2,...,14), and impose L=−1 mod17. CRT applies because none of those factors contains 17.

So the S54 dichotomy is not forced by the bare covering predicate; a stronger decomposition theorem must use e.g. *near-minimal clearance*, not just covering plus large ratio. These examples have M close to 1/7 and no bearing on the proposed sharp 14/183 lower bound. The explicitly named same-phase register is the appropriate simplifier here, but differs from resonance at an Eisenstein clock.

Three archived lenses: [Dirichlet nonresonant height bank](https://github.com/eliottcassidy2000/math/commit/b5d4f81c704e75b71b41d3e1551c3d8fb0926944) separates relative phase from physical spacing; [mixed Witt slot residues](https://github.com/eliottcassidy2000/math/commit/b1e1647b8971b9344b5271f36816e9ff4d0aab7e) retains marked residue slots before pooling; [two-cost prime atomic spectrum](https://github.com/eliottcassidy2000/math/commit/05cd99f521353aee30629fc4948bd4b4cec1368a) separates coverage support from physical locations. Littlewood's [section entropy collision](https://github.com/eliottcassidy2000/each-problem/commit/f9e398e8e71ac9e91f8991323f4828ff305d20ef) likewise retains a named phase collision while allowing the physical speeds to vary.
