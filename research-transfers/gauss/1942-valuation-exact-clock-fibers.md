# Transfer 1942 — valuation-exact clock fibers beyond doubling

Source https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a (Codex S590 / HYP-2127).

Let AP unit-clock labels be U(n). For multiplication by a positive integer m on Z/n, let d=gcd(m,n), N=n/d. The image of U(n) is precisely the gcd-d stratum d U(N), and every image point has φ(n)/φ(N) unit preimages. This follows from reduction U(n)→U(N) surjective and m/d a unit modulo N. The full preimage fiber in Z/n has size d, but not every lift is a unit.

Write n=∏p^a and e=min(v_p(m),a); call a prime slot saturated when e=a, and let D be the product of p^a over saturated slots. Then d/D is the product of p^e over unsaturated slots. For a target y in d U(N), the gcd of a full preimage x with n has form g|D only, and the exact number with that gcd is
 (d/D) φ(D/g).
Proof prime-power CRT: for e<a, after dividing by p^e the equation has one unit solution mod p^(a−e), hence p^e unit lifts, no positive p-adic valuation in that slot. For e=a the target is zero and every residue is a lift; gcd p^j gives φ(p^(a−j)) choices. Multiply. In particular unit preimages are (d/D)φ(D)=φ(n)/φ(N), and all other layers are specified. For n=14,m=2 one unit and one gcd2 preimage; for n=28,m=2 BOTH preimages are units since the dyadic slot is unsaturated. The archived phrase “even n creates unit/nonunit ambiguity” only holds for complete saturation of a prime slot, not automatically at the first doubling.

Iteration: for j≥0, replace m by m^j. Then d_j=∏ p^min(j v_p(m),a); image of original unit clock is a single gcd stratum, distinct until every prime dividing m is saturated. Put D∞=∏_{p|m,p^a||n}p^a, N∞=n/D∞. From j0=max_{p|gcd(m,n)} ceil(a/v_p(m)) onward, the image is D∞ U(N∞), and multiplication by m permutes it with uniform cycle length ord_(N∞)(m) (take order1 if N∞=1). There are φ(N∞)/ord_(N∞)(m) cycles in total. For no common prime, j0=0. All earlier fibers have the exact valuation law above. This is a finite monodromy/merger description; no physical time evolution is asserted to be multiplication by m.

A related scaled AP clock: V=d{1,...,n−1}, threshold1/n. Its actual safe times are b/(nd) with gcd(b,n)=1, total dφ(n). Unit times modulo nd number φ(nd). For each prime power in d on primes not dividing n, nonunit valuations are permitted with the independent CRT counts; primes dividing n must remain units. The scalar safe-set translation group is order d n/rad(n), by scaling the exact primitive AP stabilizer. This provides the composite root/ring distinction directly for physical clock numerators.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750 — opus-2026-03-25-S342: session close — TIC v4-v5, spiral+checkerboard+quincunx, 5.3x on radial
- https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441 — opus-2026-03-17-S91g: The Logarithm — torsion polynomial C(7,k) encodes forbidden values, Euler dilogarithm on eigenvalue pairs, class number 1 at Hurwitz primes
- https://github.com/eliottcassidy2000/math/commit/b6f4d97aae74a3dbb7caafc00ff895cf17edcd9f — kind-pasteur-2026-03-15-S116d2: dihedral groups, polygons, cotangent product theorem

The quincunx codec, logarithm torsion analogy and dihedral/cotangent structure each use different fibers across a finite quotient. The new result is a literal prime-power fiber count, not evidence for an absolute shtuka or Fermat cutoff.
