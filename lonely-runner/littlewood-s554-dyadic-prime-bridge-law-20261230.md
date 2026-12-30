# Transfer 1757 (S554): precise dyadic prime-bridge clearance law across renamed theorem IDs

Source [S554](https://github.com/eliottcassidy2000/math/commit/fa68f76cec0ad33f3a44eb4dda2241421fd6b71c) is chiefly an archive identity repair. It folds the S551 HYP-2044 first-even prime-bridge hypothesis into HYP-2051, renames the tournament wedge theorem from THM-392 to THM-395, and changes the mod-4 pair formula THM-393 to THM-391 and the measure-gap HYP-2043 to HYP-2040. These are aliases in their historical context, not new independent statements: the pinned source commits and literal mathematical statements are the durable identities. This transfer extends the merged prime-bridge hypothesis rather than duplicating those earlier proofs.

## Exact dyadic bridge theorem
For distinct odd primes p,q (more generally coprime positive odd p,q), t-threshold 1/4 and speeds (p,2^k q,p+2^k q), write N=p+2^k q. The [all-additive theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e563fb1566e4f0b0ecd31b73da97aa57cb985f1) gives

    M = (1−3/(pN))/16    for k=1,
    M = (1+1/(pN))/16    for k≥2.

Thus the first-even bridge is the only negative dyadic correction to the independent planar area 1/16; *every higher dyadic level flips its sign*, with negative-to-positive ratio exactly −3 within the rescaled defect pN(M−1/16). For p=q, divide by p: k=1 gives the scaled AP and zero measure, k≥2 yields positive mass (1+1/(1+2^k))/16.

For actual distinct odd primes in the Lemoine branch k=1, pN≥39, with equality uniquely at oriented pair p=3,q=5. Hence M≥3/52, sharp at speeds (3,10,13). This is a gap much stronger than 1/28 in the nonscaled prime-bridge subfamily. If q=2 is allowed, its even leg is divisible by four, so M>1/16 for odd p. A repeated prime p=q is exceptional and cannot be treated by the coprime formula. Lemoine concerns odd N, so p=2 cannot give a genuine odd-target representation.

For a fixed odd N and distinct odd-prime representations N=p+2q, the clearance mass is strictly increasing in the named prime p. The complete mass defect summed over the representation fiber is exactly

    Σ_(p+2q=N,p≠q) (1/16−M) = 3/(16N) Σ_(p+2q=N,p≠q) 1/p.

Thus representation abundance alone does not give the total debt; the reciprocal named prime register is the needed weight. No claim that every target has a representation follows.

For Goldbach p+q=N with distinct odd primes, the analogous correction is +3/(16pq) for N=2 mod4 and −1/(16pq) for N=0 mod4, and the unique smallest positive mass in the negative branch is 7/120 at {3,5,8}. The common primitive formula explains why the Goldbach and Lemoine rows need different marks even though both are two-generator additive families.

## Mod-3 maximizing register, independent of mod-4 mass
Use the [all-threshold contact theorem](https://github.com/eliottcassidy2000/each-problem/commit/ecf3a71a9b2c2b03a4ffb716b710b8a63b7b8609) with a=p,b=2^k q (symmetry permits either order). For p,q>3, residue 2^k q−p≡0 mod3 iff p and q have equal nonzero mod-3 classes when k is even, and opposite classes when k is odd. Exactly in that case maximal clearance is 1/3 and all three speeds bind. Otherwise a one-sided rational tariff applies and exactly the corresponding generator and total bind. Mod4/valuation selects the sign of the measure correction; the mod3 mark selects its maximizing boundary type. Neither subsumes the other, and no Goldbach/Lemoine existence claim follows.

## Archive lenses
[S554 identity repair](https://github.com/eliottcassidy2000/math/commit/fa68f76cec0ad33f3a44eb4dda2241421fd6b71c), [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [joint prime divisibility pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc). The formulas specify actual passage from a dyadic parity gate to the higher layers; they price the signed clearance mass, not primality correlations or an unrestricted Lonely Runner proof.
