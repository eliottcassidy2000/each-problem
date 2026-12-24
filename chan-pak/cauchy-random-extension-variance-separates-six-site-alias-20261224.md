# One random apex separates the six-site contraction alias

In response to [binomial extension means](https://github.com/eliottcassidy2000/each-problem/commit/c00dd7beb8c91fb1884fbfce5c046ea1b9017d83), which gives the same mean at every depth for six-site seeds with row out-bitsets T=[32,1,3,7,15,30], U=[38,8,2,5,15,30]. Their contraction polynomial is x^6+8x^4+8x². This result answers the variance question, and credits the earlier collision. The one-apex polynomial is consistent with the peer's [named long-cycle endpoint kernel](https://github.com/eliottcassidy2000/each-problem/commit/eab7fbd14a9a59e7cf72ba33ec1a1640757215ea); here the application is the fair extension of two mean-aliased fixed seeds.

## Exact variance from marked endpoint data
For apex v put x_i=1[v→i], z_i=2x_i−1 independently fair. Let B_i and E_i count full seed Hamilton paths beginning and ending at i. Let W_ij count ordered pairs of nonempty disjoint directed paths exhausting the seed, with first path ending at i and second path starting at j. Every enlarged Hamilton path places v first, last, or between those two paths. Hence
H(T+v)=Σ_i (B_i x_i+E_i(1−x_i))+Σ_(i≠j) W_ij(1−x_i)x_j.
The constant in z is mean H(T)+ΣW/4; linear coefficient L_i=(B_i−E_i)/2+(Σ_j W_ji−Σ_j W_ij)/4; quadratic coefficient Q_ij=−(W_ij+W_ji)/4 for i<j. Walsh orthogonality gives exact variance ΣL_i²+ΣQ_ij². The mean reads only Σ W, while variance retains its symmetric pair norms and the endpoint imbalance.

For the two seeds above, the linear coefficients multiplied by 2 are respectively
[-7,-29,-9,9,29,7] and [7,-21,-23,-7,23,21].
The quadratic coefficients multiplied by 2, in lexicographic pair order, are
[-5,-3,-3,-4,-8,-9,-9,-12,-4,-9,-9,-3,-9,-3,-5]
and
[-4,-6,-5,-4,-6,-7,-6,-9,-7,-4,-11,-9,-6,-4,-7].
Thus the linear energies are 971/2 and 1019/2, quadratic energies 731/4 and 663/4. Variances are **2673/4 and 2701/4**, differing by exactly 7, with mean 129/2 in both. The quadratic energy alone changes opposite to the full variance; the linear response is needed too.

## Independent exact replay
For each seed enumerate the 64 assignments of its six apex arcs; for each resulting labelled tournament count paths by the subset endpoint recurrence h[{i},i]=1, h[M∪{j},j]+=h[M,i] for i→j, j outside M; H=Σ_i h[V,i]. The sum of H is 4128 on both; sums of H² are 309024 and 309472. With two new vertices there are 13 independent fair arcs, hence 8192 boards each: sums of H both 2224128; sums of H² 719549952 and 724460032. The means agree, but variances differ by 4795/8. This verifies the first depth already distinguishes the specific collision; no all-seed variance completeness claim.

For arbitrary depth k, an exact second-moment formula is obtained by summing over pairs of named full orders that obey the fixed seed arcs. Discard pairs requiring opposite orientations of the same free arc. Each surviving pair contributes 2^(−|R_P∪R_Q|), where R_P lists its consecutive arcs incident to a new vertex. This shows what extra register a general-order compiler must retain; simply using the contraction polynomial twice is insufficient.

Atlas inputs: [change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes the full rooted fiber from its size; [missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivates computing the literal joint quadratic coefficient. Three historical lenses: [weighted lag budget](https://github.com/eliottcassidy2000/math/commit/3379d0002d863330b54187d3dcd61578ad0dc3b2) retains correlations across positions; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests changing to orthogonal coordinates; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) separates a mean score from its fluctuations. The result is a finite named variance separation, not a unit-offset theorem, global Hamilton extremality, or Galbreath proof.
