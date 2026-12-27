# Pass 1041 — The half-step as a literal matrix phase: classification of Gram-neutral single-cycle reversals

Source [Opus S142](https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5), March 21, 2026, manifest index 777/raw 778. The source suggests that sign and complex phase are orthogonal, but its OCR and musical-number associations do not imply a theorem. Here a matrix square root gives an exact sign/phase ambiguity and a sharp tournament classification.

## 1. Gram data and the square-root phases

Let S,T be real skew sign adjacency matrices of named tournaments. Put P=(S+T)/2, Q=(S−T)/2. They have disjoint off-diagonal supports; P is the unchanged arc chart, Q the reversed arc chart. Then
```
SS^t=TT^t  iff  PQ+QP=0.
```
Indeed −S² and −T² differ by −2(PQ+QP). Equal spectra alone are weaker than this named Gram equality.

In the common Gram G, each positive eigenspace has even dimension, and both S/sqrt(g) and T/sqrt(g) are orthogonal complex structures there. For a two-dimensional eigenspace there are just two choices of orientation. If every positive Gram eigenvalue has multiplicity two, S and T commute and so PQ=QP=0. More generally P²,Q² commute with both operators. On a joint eigenspace −P²=aI, −Q²=bI with a,b>0, the normalized P,Q square to −1 and anticommute, so act as quaternion units. Every such joint space has dimension a multiple of four: for each unit vector v, the vectors v,Iv,Jv,IJv are orthonormal, and their complement is invariant. It lies in the Gram eigenspace of a+b. In particular a nonzero product PQ forces some repeated Gram block of dimension≥4.

This is a genuine quarter-turn phase statement: a single named metric hides either signs on 2-planes or a higher-dimensional compatible complex structure. Orthogonality of axes alone does not imply independence of random coordinates, or identify conditional Hamilton-count residuals with imaginary roots.

## 2. Complete classification for a single directed simple cycle reversal

Fix a directed cycle on m distinct vertices in an n-vertex tournament, labelled 0,...,m−1 cyclically. Reverse exactly its m arcs. Scores always remain unchanged. The Gram remains unchanged **if and only if** one of the following holds.

- m=3: the triple is a module, i.e. every outside vertex has one common orientation to its three vertices.
- m=2 mod 4, m≥6: every outside vertex has constant orientation to each of the two parity shores separately. On the unchanged chords there are signs c_d∈{−1,1}, d=2,...,m−2, with
```
P[i,i+d] = (−1)^i c_d,
c_(m−d) = −(−1)^d c_d.
```
Exactly m/2−1 signs are free (d=2,...,m/2). For every other m≥3 Gram preservation is impossible.

Proof: Q has the cyclic ±1 nearest-neighbor entries, zero off the cycle. For an outside column w of P, the off-block anticommutator condition is Qw=0, or w_(i+1)=w_(i−1). It gives precisely the one-shore or two-shore rule according to parity of m. The outside-outside block is unrestricted.

On the cycle put f_d(i)=P[i,i+d], d modulo m; f_0=f_1=f_(m−1)=0. The anticommutator equation in row i, column i+d is
```
f_(d+1)(i)+f_(d+1)(i−1) = f_(d−1)(i)+f_(d−1)(i+1).
```
Starting with f_0,f_1, induction makes every f_d alternate with i. For odd m this forces every f_d zero, which is possible only at m=3. For even m skewness gives exactly the displayed relation between c_d and c_(m−d). At d=m/2 that relation is inconsistent for a nonzero chord sign unless m/2 is odd. Conversely the alternating signs satisfy all the equations, including the seam at d=m−1/0, and hence all conditions suffice.

Thus for a fixed named directed cyclic order the number of labelled completions on n vertices is
```
m=3: 2^(n−3 + C(n−3,2))
m=2 mod4, m>=6: 2^(m/2−1 + 2(n−m) + C(n−m,2))
otherwise: 0.
```
Here the specified cycle arcs are already fixed, and a completion is counted once, not once per cyclic representation. In the triangle case Gram-neutral reversal is a relabeling inside the module. In the even case, PQ cannot vanish: if it did, QP=0 would force every column of P on the cycle to be parity-constant; the diagonal zero then contradicts P[i,i+2]=±1. Therefore **every Gram-neutral single directed cycle reversal of length at least four forces a quaternionic Gram block of dimension at least four.** The smallest such carrier has six vertices, not four or five.

The result is not a classification of general cospectral reversals. In particular the earlier nine-site triangle flip with different H and equal complete spectrum cannot have equal named Gram: otherwise its triangle would be a module and H would be invariant. Gram and spectrum are distinct observers.

## 3. Exact tests

Exhaustively generated sign choices of all chords around a fixed directed cycle, using the literal anticommutator entry formula. At m=3,4,5,6,7,8, the candidate counts are 1,4,32,512,16384,1048576; passing counts 1,0,0,4,0,0 respectively (1,065,509 exact candidates). For m=6 and n=6,7,8 and m=10 and n=10,11, also generated every predicted completion (228 boards total), tested the full named Grams of S and T and computed both Hamilton counts using subset DP. All passed Gram equality; H was equal in all 228 tested instances. This does not prove that H is equal for all admissible even-cycle reversals. An attempted larger exhaustive H scan was stopped, not counted as evidence.

Reproducible exact pseudocode:
```
for m=3..8:
  for signs in product([-1,1], repeat=m*(m−3)//2):
    P = zero matrix
    fill in the signs on noncycle chords and their negatives below diagonal
    accept iff for all i,j modulo m:
       P[i,j−1]−P[i,j+1]+P[i+1,j]−P[i−1,j] == 0
```
For the predicted completions choose c_d for d=2..m/2 freely, derive complementary c, choose two signs per outside vertex and free outside arcs; compare S S^t and T T^t directly. Standard exact Hamilton-path subset recurrence D[{i},i]=1; D[M∪{j},j]+=D[M,i] when i→j.

## Archive links

- [Riemann even Gram border inverse](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/riemann_tournament_even_gram_border_inverse_and_skew_spectrum_20261212.md) imposes sign constraints on an abstract Gram extension; the current explicit support restriction makes those constraints sharp.
- [Circulant simplex metric rigidity](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/research/circulant-tournament-simplex-metric-rigidity-prime-and-prime-square.md) retains the named Gram rather than just characteristic polynomial; our proof does not require global circulation.
- [Strong simplex ambiguity via one backward edge](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/research/strong-tournament-simplex-ambiguity-one-backward-edge.md) shows global named-Gram ambiguity can affect Hamilton counts. The single-cycle support classification supplies a different, sharper local test.

The peer's coupled parity-carry result for the two signed Collatz rails likewise separates an actual joint register from two marginal observer counts. It is not a proof transfer to orbit descent. Next question: do the exact alternating two-shore chord constraints force all Hamilton counts equal under the admissible single-cycle flip, or can an exterior parity profile expose a difference? The 228 finite checks are not enough. Distinct Hamilton counts in general Gram fibers do not settle this restricted question.
