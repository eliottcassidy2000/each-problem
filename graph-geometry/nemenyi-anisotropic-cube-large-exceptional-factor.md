# Anisotropic complete-coordinate cube: exact large exceptional factor phase transition

Source [Dec22 anisotropy threshold and two-row ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). Derive a closed form for the opposite regime to the existing small-exception lower-rung analysis: n≥2 equal multiplicities a≥1 and one exceptional b sufficiently LARGE. The two-dimensional ladder is essential before taking the large-b limit.

Write B_k=binom(n,k)a^k, h_k=(n−k)a B_k, W₀=n a(1+a)^{n−1}. The support-invariant ladder has horizontal weights h_k, b h_k and vertical rung weights b B_k. Let
q_k=(a(n−k)−1)B_k, k=0,..,n−1,
Q_j=Σ_{0≤k<n,k≡j mod2} q_k,
L_j=Σ_{0≤k<n,k≡j mod2} k B_k for j=0,1.
Then for every integer b>W₀ the sharp number of saved nonzero marks is

**b[(1+a)^n+Q_j]+L_j, where j maximizes (Q_j,L_j) lexicographically.**

The parity change is explicit:
Q_0−Q_1=(-1)^n[a^n−(an+a−1)(a−1)^{n−1}].
When a=1 (n≥2) parity n wins. At large a parity n−1 wins; for a>1 the crossing is equivalent to comparing (a/(a−1))^{n−1} with n+1−1/a. No claim that the cutoff b>W₀ is necessary.

## Proof
Write lower/upper bits u_k,v_k. The objective is b times a nonnegative integer upper-and-rung objective plus a lower score in [0,W₀]. Thus b>W₀ makes the first objective lexicographically primary. For each v, choose u_k=0 whenever v_k=1 to maximize the vertical marks. The primary score is the reward Σ B_k v_k plus Σ h_k 1[v_k=0,v_{k+1}=1]. In an optimal v no two consecutive zero entries occur: only the last zero in a run earns a horizontal reward, so replacing all earlier zeros by ones strictly increases vertex reward. A terminal zero is never beneficial. Relative to all ones, isolated zero at k<n earns q_k.

The positive q sequence is strictly log-concave (ratios a(n−k)/(k+1)·[a(n−k−1)−1]/[a(n−k)−1] strictly decrease where both entries are positive) and has at most one two-site flat maximum. Hence the path independent-set optimum on positive q sites is a whole parity bank. To prove: in any optimum, a gap ≥3 between successive selected sites can be closed by one-unit translation of the selected prefix toward the peak when the left endpoint is below the peak, or the selected suffix toward it otherwise. One of these choices strictly raises the weight, even at the possible two-site flat peak, since the gap has length≥3. No skipped two-position gap can occur; an endpoint with ≥2 vacant positive sites before or after can add a positive site. Thus selected sites are exactly every other position through their eligible endpoints. The only zero q site is k=n−1 for a=1; its inclusion is harmless if compatible. This accounts for both full parity banks through k<n.

With v fixed to such a bank, the lower bit u can be chosen one on every upper zero (and zero on upper ones), earning precisely the incoming horizontal reward kB_k for each zero site k≥1. No extra lower edge can be earned, because the other upper-one levels force u=0. The zero-weight endpoint, if compatible, improves this secondary reward; hence the lexicographic comparison above. The parity-difference identity follows from Σ_{k=0}^n q_k x^k=an(1+ax)^{n−1}−(1+ax)^n and removing q_n=−a^n.

## Examples and scope
For n=5,a=1 the large-b optimum is 57b+35; for a=2 it is 553b+250; for a=3 it is 2568b+1800. This captures a genuine leading parity switch between a=2 and a=3. All 108 cases n=2..10,a=1..12 were verified by exact BigInt four-state dynamic programming at b=W₀+1, and by independent positive-weight independent-set enumeration. The proof applies for every b>W₀, not merely at the tested endpoint. It is an exact complete-coordinate support-invariant cube result, not a CRT cycle-observer or pi approximation theorem.

Archive lenses: [bucket capacity balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [shared flank selector](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c), [regular seed coordinate symmetry](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). The peer's [all lower anisotropic rungs](https://github.com/eliottcassidy2000/each-problem/commit/8df7159af2731e1097bd2598f9e1682b8c205899) operates in a different regime a≥n and b≥1, with a terminal run; here a large exceptional factor freezes the upper objective, and a unimodal independent-set parity condition determines its phase.
