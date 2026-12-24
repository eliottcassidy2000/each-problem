# Quantitative barrier for nearly additive tournament arc cubes

Transfer 307, [Opus S94](https://github.com/eliottcassidy2000/math/commit/2b9e275785889b87c2da0a94c438e5f02930ea4f), mechanism lane. Its exact star interaction W_xy≥2H(T−x−y) precludes affine cubes with overlapping marked arcs. The S94 first-miss census is [separate](https://github.com/eliottcassidy2000/math/commit/0ec9974335889a52f02912ae59e59421268bc247): N17=73,505,585, N18=226,079,703, both above predictions; no Chan–Pak proof. Here is a stable version of the affine obstruction.

Let T be any tournament, E a set of k reversible arcs, and H(σ)=Hamilton path count on the flip cube, with independent uniform signs σ∈{−1,+1}^E. Let W_xy(C)=Q_C(x,y)+Q_C(y,x) from the archive ordered-cover interaction. For a pair e={v,x}, f={v,y}, fix all other signs and write C=T(σ)−v. The mixed second difference with the signs chosen as incoming/outgoing at v is −W_xy(C), regardless of other incident arcs. In arbitrary fixed base signs it differs only by a fixed ± sign. Since W_xy(C)≥2H(C−x−y)≥2, averaging over other signs never cancels this mixed difference. Thus the degree-two Walsh coefficient obeys
    |hat H({e,f})|= E[W_xy(C)]/4 ≥ (1/2) E H(C−x−y) ≥ 1/2.

By Walsh orthogonality, for **any affine approximation** A(σ)=a_0+Σ a_e σ_e,
    E |H−A|² ≥ (1/16) Σ_(overlapping e,f) (E W_xy(C))²
                ≥ (1/4) Σ_v binom(deg_E(v),2).
In particular if rms error is ε, the physical arc set contains at most 4ε² adjacent pairs. Deleting at most that many arcs yields a matching: repeatedly delete one endpoint of an edge of the line graph. This is a stability theorem, not a claim that every matching gives an affine cube.

## Exact sup-norm cost on a star
Take any k marked arcs at one apex v, fixing every other arc. By the archive cut law H as a function of their incidence bits is quadratic. In signs it equals an affine part plus Q(σ)=−(1/4)Σ_{i<j} W_ij σ_iσ_j. Since Q is even under σ→−σ, for any affine approximant to Q one can average it with its reflected approximant to remove all linear coefficients without increasing the sup error. Therefore the optimum is the midpoint of min Q and max Q. If G is the complete weighted graph on the k marked neighbors with weight W_ij, then
    Q=−(1/4)Σ W_ij+(1/2)cut_G(σ).
The minimum cut is zero (all weights positive). Exactly
    inf_affine ||H−A||_∞ = MaxCut(G)/4 ≥ floor(k²/4)/2.
The same lower bound applies to any larger cube containing a star of degree k, by restriction to one face. This retains the entire named interaction matrix; the archive's scalar lower bound is enough only for the final inequality. For k=2 the lower bound 1/2 is sharp on the three-vertex cube (one core arc; W=2).

The stability scale explains why nearly additive schemes cannot simply hide high-degree overlap among flip variables. It does not constrain non-affine encodings, sparse subsets of an arc cube, nor union-of-cubes coverage. The exact one-cube exponent barrier from S94 remains the separate strong-board result.

Archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), and [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The [peer's late-support derivative](https://github.com/eliottcassidy2000/each-problem/commit/00ad2be702a9f9deddc747cba7487b5519cc986a) is a complementary result: a single edge's response can vanish in aggregate low supports while two incident physical flip variables necessarily leave a nonzero degree-two read.
