# Mixed difference subgroup and exact fixed-block automorphism kernel

This extends the [two-Fermat-prime composite seam](https://github.com/eliottcassidy2000/each-problem/commit/de472ae37fd1f7c3cf2ba54db40e9344ff103b37) to an arbitrary odd outer cyclic carrier, but only for the **named block partition**. Let p be a Fermat prime, m be an odd integer coprime to p, and form any circulant tournament on Z_p×Z_m. Mark the m blocks Z_p×{b}. For each nonzero d∈Z_m let f_d:Z_p→{0,1} indicate the connection bits at outer difference d. Call d mixed if f_d is nonconstant, and set H=⟨d:f_d mixed⟩≤Z_m, h=|H|.

The subgroup of all automorphisms fixing every marked block setwise is exactly
K≅(C_p)^(m/h).
Its shifts t_b are independent on distinct H-cosets and constant within each H-coset.

Proof: on a given block the induced tournament is a prime circulant at Fermat order, so its full automorphism group consists of translations by the archived rigidity theorem. Thus any marked-block kernel element is a shift vector t∈Z_p^m. Its arc constraints are f_d(a+t_(b+d)−t_b)=f_d(a). Constant f_d imposes nothing; mixed f_d has no nonzero period since p is prime, and forces equality along edges b↔b+d. Connected components of those edges are precisely H-cosets. Conversely every coset-constant shift preserves all arcs. This requires no solvability assumption about the global induced block action, and the marked partition is not assumed invariant under every unmarked automorphism.

## Exact distribution of the kernel

Let A(h) be the number of labeled connection sets for which all mixed differences lie in the unique subgroup of size h, h|m. There are (p−1)/2 inner bits; each antipodal nonzero outer pair inside H may choose any of 2^p binary profiles; outside H there are only two constant profiles. Since outer m is odd the antipodal pairs are distinct, so
A(h)=2^((p−1)h/2+(m−1)/2).
The number with exactly mixed-generated subgroup of size h is therefore
B(h)=∑_(d|h) μ(h/d) A(d).
The kernel is diagonal C_p exactly when h=m. When h=1, all cross profiles are constant, and the kernel is the full direct product of m independent translations. For a composite outer m, intermediate h gives genuine partial symmetry with an exact marked decomposition. This counts literal connection sets, not isomorphism classes. In particular for m=qr, q,r distinct odd primes, counts are A(1), A(q)−A(1), A(r)−A(1), A(qr)−A(q)−A(r)+A(1), with ranks qr,r,q,1 respectively.

Example p=3,m=5: A(1)=8, A(5)=128, so 8 marked block-heavy and 120 diagonal-kernel counts. The other block choice has a separate set of eight nonrigid boards, leaving the 112 rigid boards of the previous theorem. Example p=3,m=15: A(1)=2^8, A(3)=2^10, A(5)=2^12, A(15)=2^22. Counts B(1)=256, B(3)=768, B(5)=3840, B(15)=4189440. These are obtained without enumerating 4,194,304 tournaments. The contributions sum to 4,194,304.

## Transport dictionary
Carrier: literal outer cyclic block labels. Move: independent inner translations. Invariant: whole cross-orientation function for each outer difference. Forgetting the mark and retaining only a profile count can lose the condition that difference generators lie on the same orbit; the generated subgroup is the precise repair. This resembles the team's [doubling-orbit defect-cover split](https://github.com/eliottcassidy2000/each-problem/commit/dea71384272da17ce82a339dec231dad2a673684), where only named connections join rails; there the operation concerns blocker covers, not tournament automorphisms. [Prime Fermat rigidity](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md) supplies the inner constraint, and the [two-Fermat seam](https://github.com/eliottcassidy2000/each-problem/commit/de472ae37fd1f7c3cf2ba54db40e9344ff103b37) shows it can become a full-automorphism classification in degree pq.

Next test: prove a canonical block partition for arbitrary products of Fermat primes and classify the unmarked quotient automorphisms. The fixed-partition formula is unconditional and does not claim that all automorphisms preserve the chosen blocks. No Fermat prime finiteness or Chan–Pak result.
