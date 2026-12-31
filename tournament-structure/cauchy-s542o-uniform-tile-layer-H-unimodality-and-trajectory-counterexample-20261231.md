# S542o: uniform tile-layer Hamilton means are unimodal, but the actual AP trajectory is not

[Actual source S542o](https://github.com/eliottcassidy2000/math/commit/fbddcccc244d239c59f138b147a362568a47c25a) conjectures symmetric unimodality of H in the number of flipped arcs relative to the base total order. Its own P6 output contains a central dip. We prove the natural uniform-layer version at every order and give the exact counterexample in the original physical trajectory.

## All-order uniform-layer theorem
Fix n>=3 and M=binom(n,2). Among all labeled tournaments with exactly k backwards arcs relative to the fixed identity order, let h_k be the mean number of directed Hamilton paths. Then h_k=h_(M-k) and h_k strictly increases from k=0 toward the middle (the equal central pair when M is odd).

Let A_n(z)=sum_d E(n,d) z^d be the Eulerian polynomial of permutations by number of descents. A fixed path permutation with d descents requires d of its n-1 arcs backwards and all other path arcs forward. The M-(n-1) remaining orientations are free. Hence the exact enumerator and conditional mean are

sum_T H(T) z^(#backwards(T)) = A_n(z)(1+z)^(M-n+1),
h_k = [z^k] A_n(z)(1+z)^(M-n+1) / binom(M,k).

To prove the monotonicity, recall the elementary Eulerian recurrence A_(n+1)=(1+nz)A_n+z(1-z)A_n'. Its negative-root interlacing follows by induction: at each simple negative root of A_n, the sign is the sign of z(1-z) A_n', alternating across successive roots, and the leading coefficient sign at negative infinity and value at zero give the two exterior intervals. This yields n simple negative roots for A_(n+1). A_n is palindromic by reversing the permutation. Therefore its negative roots pair reciprocally, with an additional root -1 if its degree is odd. Each reciprocal quadratic factor is z^2+c z+1=(1+z)^2+(c-2)z with c>2 for a distinct reciprocal pair. It follows that

A_n(z)(1+z)^(M-n+1) = sum_j gamma_j z^j(1+z)^(M-2j),

where gamma_j>=0, gamma_0=1, gamma_1>0 for n>=3. The normalized contribution of the j-th summand at layer k is

binom(M-2j,k-j)/binom(M,k) = (k)_j (M-k)_j/(M)_(2j),

with zero outside j<=k<=M-j. Each factor (k-l)(M-k-l) increases strictly as k moves toward M/2 on its nonzero support; thus every summand is symmetric unimodal. The j=1 positive contribution is strictly increasing before the middle. This proves the uniform conditional mean theorem.

For n=5, A_5=(1,26,66,26,1) and the exact h_k numerators over binom(10,k), k=0..5, are 1,32,237,832,1682,2112. The uniform means peak at 2112/252=176/21, not the physical AP maximum.

## Physical AP trajectory: exact failure of the generalization
Take the archived five speed set 1,2,3,4,5. All angular half-turn walls lie at ticks of 1/24 because the differences are 1,2,3,4. Evaluate the 24 open-cell midpoints (2j+1)/48 exactly. The conditional open-time Hamilton values grouped by backward tile count are:

{"0":[1,1,1],"1":[9],"3":[15,15,11],"4":[15,15,15],"5":[11,11,11,11],"6":[15,15,15],"7":[11,15,15],"9":[9],"10":[1,1,1]}.

Thus mean H at k=4 is 15, k=5 is 11, k=6 is 15. The asserted unimodality is false even for the source's original AP, without numerical tolerance. This also rules out the idea that tile count is a monotone proxy for actual cyclic content. The converse/time reflection gives symmetry, not unimodality. The 24 cells carry equal time; the finitely many tie walls have zero measure.

## Phase-rotated comparator is not a tournament
The archived P4 rule tests both directed conditions d-phi in (0,1/2) mod1 and -d-phi in (0,1/2) mod1 separately. For generic phi not 0 or 1/2 mod1, some relative phases d satisfy both and some neither. In fact for uniform d the fraction of such invalid pairs is exactly 2||2phi||: the two semicircle intervals overlap with length ||2phi|| and leave an equal uncovered length. Only phi=0,1/2 makes the two conditions complementary away from endpoints. Thus the reported six order-four isomorphism classes are digraphs, not six new tournament classes (there are only four). To define a valid phase-dependent tournament, compare an antisymmetric score or supply a deterministic tie-break when the two directed scores agree; this changes the model and must be stated.

Archive lenses: [Walsh finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Nemenyi's [edge-correlation Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e) is another exact uniform-model theorem, distinct from the nonuniform physical orbit. No claim of general Chan-Pak or LRC.
