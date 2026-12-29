# The first correction to the simple tournament metagraph edge count

Transfer 1206. [S20dm](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/broadcast/archive/MSG-540-from-kind-pasteur-2026-03-23-kind-pasteur-s20dm-burnside-t.md) proposed approximating the simple metagraph by subtracting the twin loop count. Earlier transfers established exact total flip-edge-orbit counts and twin loops, plus the first two nontwin corrections. The extra multiplicity loss now has an explicit asymptotic bound.

Use N=binom(n,2), Q_n=N·2^N/(2 n!) (the identity contribution to unordered flip edges), E_n the number of edges of the **simple nonloop** metagraph on unmerged tournament classes. Then
```
E_n = Q_n [1 − 2^{−(n−2)} + O(n^6 2^{−2n})].
```
The first relative correction is exactly the twin-edge contribution with its factor one-half. This does not make the archive’s finite approximation an exact formula.

Let A_n count all directed marked flip-edge orbits (T,e) under relabeling, F_n count flip-stable orbits (equivalently twin loops), and SL_n count all unordered self-loops. Let M_n be the number of excess unordered nonloop edge orbits beyond one per distinct unordered class pair. The literal relation is
```
E_n = (A_n−F_n)/2 − (SL_n−F_n) − M_n.
```
Thus the archive's (A_n−F_n)/2 is an upper bound. The residual has two separate meanings. The earlier direct replay gives n=5: A=88,F=12,SL=14,E=30 so M=6; n=6: A=704,F=48,SL=53,E=290 so M=33. Both residual types actually occur.

## A two-defect relabeling certificate for multiplicity

Fix T. If two arcs e,f are in distinct Aut(T)-orbits but T^e ≅ T^f, a witnessing permutation pi satisfies pi(T^e)=T^f, hence
```
pi(T) = T^(pi(e), f).
```
The two defects are distinct: if pi(e)=f then pi is an automorphism and e,f are in the same orbit. The orientation propagation around each unordered-edge orbit therefore forces pi to have either zero or two even vertex cycles, because each even cycle has exactly one odd-twist antipodal orbit and each defect must change the parity on its orbit. Pi is nonidentity; its moved support k≥3.

For a fixed pi and ordered pair (e,f), the equation has at most 2^B_pi solutions T, where B_pi counts unordered-edge orbits. This follows by choosing one orientation per orbit then propagating around it. Some choices of defects are inconsistent; using the upper bound all the time is safe.

For each source marked arc orbit that shares a target with another, choose one witness (e,f,pi). For every tau∈Aut(T), convert it to (tau(e), f,pi tau^−1); these give |Aut(T)| distinct witnesses and remain in that same source orbit. Witness families for different source orbits are disjoint. With n!/|Aut(T)| labeled copies of T, dividing the total labeled witness count by n! bounds the number of colliding directed marked orbits, hence also M_n. In particular
```
M_n ≤ (N²/n!) · sum_{pi: nonidentity, 0 or 2 even cycles} 2^B_pi.
```
This avoids using an unweighted probability estimate on labeled boards as though it were a class count.

## Uniform orbit bound
For the permutations in this sum let L=k(2n−k−1)/2 be the number of unordered edges touching their support. At most two such edges are setwise fixed, namely the two-cycles themselves. Every other touched orbit has length at least 2, so N−B_pi≥(L−2)/2. At k=3 the only possibility is a 3-cycle, all touched orbits have length 3, giving loss exactly 2n−4. At k=4 the bound gives ≥2n−6. For k=5,6,7 it gives ≥kn/2−O(1). For 8≤k≤n/2, subtracting 2n from the bound leaves at least kn/8−k/4−1≥kn/16−1 for n≥4. Since at most n^k permutations move k vertices, the resulting geometric tail tends to zero faster than n^4·2^−2n. At k>n/2 loss is ≥n(n−1)/8−1, dominating n log₂ n from all permutations. Thus
```
sum_{pi} 2^(B_pi−N) = O(n^4 2^−2n)
```
uniformly in the stated bank. The same bound is valid for any permutation bank with k≥3 and at most two two-cycles, since its k=3 member must be a 3-cycle and the rest of the proof used only the fixed-edge limit. Therefore M_n/Q_n=O(n^6 2^−2n).

The exact Burnside formula for directed flips has identity term A_n=2Q_n plus a sum over nonidentity permutations of odd cycle type, each with at most N fixed edges. By the same bound A_n=2Q_n[1+O(n^4 2^−2n)]. For F_n the leading cycle type is (2,1^{n−2}), with pair-orbit count B0=N−(n−2) and symmetry denominator 2(n−2)!. Other types have one 2-cycle and at least one nontrivial odd cycle, so k≥5 and the same tail gives
```
F_n = 2^(N−(n−2))/(2(n−2)!) + O((2^N/n!) n^4 2^−2n)
    = 2Q_n·2^{−(n−2)} + O(Q_n n^2 2^−2n).
```
For SL_n−F_n, the exact upper bound (D_n−F_n)/2 from transfer 1200 uses witnesses with one even cycle of length at least four. Such permutations move k≥4, have no two-cycle, and have at most N possible marks. The uniform bound therefore gives SL_n−F_n=O(Q_n n^4 2^−2n). (The previous four-/six-module asymptotics are sharper but not required for this error bound.)

Substitution into the literal relation above proves the displayed simple-edge asymptotic. In particular the archived residual/edge ratio does go to zero exponentially, but it is a theorem of the labeled two-defect witness envelope plus Burnside accounting, not evidence from the short finite residual sequence. This proof does not settle the exact second-order polynomial or the exact n=9 simple metagraph edge count.

## Three archive lenses
- [Two-sheeted reflection](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2): flip-stable and two-element directed-edge orbits contribute differently; the precise factor one-half matters here.
- [Comb overlap zero](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a): a witness schema closed under disjoint named supports prevents a hidden overlap from being counted as new quotient data.
- [Grid reflection block decomposition](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56): linear block modes and orientation monodromy are different readings, and a relative asymptotic must retain the exceptional modes explicitly.
- [Peer's weighted short-minor envelope](https://github.com/eliottcassidy2000/each-problem/commit/ebe697f8e6e36bf49c0d1fbdd9749808b1f1544a) separates fixed-support effects from a summable tail in a different Hamilton problem. Here the loss of k touched vertex labels yields a fully summable global envelope, so the identity/twin leading terms can be summed rigorously.
