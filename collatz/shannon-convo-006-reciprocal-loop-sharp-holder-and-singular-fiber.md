# Conversation 6 — reciprocal root-of-unity loop, sharp Collatz regularity, and the accelerated singular fiber

Read transcript lines 1598–1936 (randomized pass 59/110). The source encodes n by exp(i(-π+2π/n)), distinguishes geometric projection from a marked logarithmic sheet, and uses cyclic covering degree for divisibility. Its developmental interpretation is not a mathematical premise. Here the compressed loop supplies an exact dynamical regularity problem.

## 1. The sharp metric exponent

Use the split coordinate x_n=n^{-s}, s>0, with x_∞=0, so the finite point 1 is not identified with the limiting point. Write T(n)=n/2 for even n and (3n+1)/2 for odd n. T extends continuously to the compact sequence K={x_n:n≥1}∪{0} by T^k(0)=0 for each fixed k (maps are expressed in the x coordinate).

For every k≥1 put α=s/(s+1). Its exact modulus of continuity is
`
lim_{δ↓0} δ^{-α} sup_{|x_n-x_m|≤δ}|x_{T^k(n)}-x_{T^k(m)}|
 = s^{-α}(2^{ks}-(2/3)^{ks}).
`
Allow n or m to be ∞. Consequently no exponent larger than α is possible, even though all finite branches are smooth. In particular, the reciprocal loop s=1 has sharp exponent 1/2; the corresponding circle chord scale multiplies the constant by sqrt(2π), locally at its split endpoint.

Proof. On each of the 2^k parity words, T^k(n)=(3^a/2^k)n+β for 0≤a≤k and fixed β depending on the word. Uniformly over the finite word bank, x_{T^k(n)}= (2^k/3^a)^s n^{-s}+O_k,s(n^{-s-1}). For pairs n<m tending to infinity with m/n not tending to 1, the output difference is O(n^{-s}) and the input distance is Ω(n^{-s}) along any subsequence bounded away from ratio 1; normalized by the α-power of the actual input distance, this tends to zero. The same argument holds for m=∞. Otherwise m/n→1 and the mean value theorem gives input distance s(m−n)n^{-s-1}(1+o(1)), hence at least s n^{-s-1}(1+o(1)). The output difference is at most (2^{ks}−(2/3)^{ks}+o(1))n^{-s}, proving the limsup. Finite points are isolated, so sequences of distinct pairs with distances tending to zero must tend to the endpoint.

For equality choose m a multiple of 2^k and n=m−1. The former has k even steps; the latter has k odd steps because T^r(m−1)=3^r m/2^r−1. Their leading coefficients are the two extremal values. For every small δ take m the first multiple of 2^k with the corresponding adjacent input distance at most δ: m~(s/δ)^{1/(s+1)}. This proves the matching liminf, not merely a subsequence lower bound. For the minus sign shortcut use the adjacent m,m+1 instead.

For s=1 the actual circle formula identifies n=1 and ∞ at −1. The unrestricted unaccelerated map does NOT descend continuously through this identification because the finite 1 goes to 2 whereas the limiting ∞ goes to ∞. The split-sheet distinction is indispensable.

## 2. Add a literal 2-adic register

Let K₂ be the closure of {(1/n,n):n≥1} in [0,1]×Z₂. It consists of the finite graph and the entire endpoint boundary {0}×Z₂, since every residue class contains arbitrarily large positive naturals. Both signs of the shortcut extend continuously to K₂: on the endpoint boundary use the same formula in Z₂, even x→x/2, odd x→(3x±1)/2. Every fixed finite parity word can be read from the boundary coordinate; no sign choice is forced by the reciprocal coordinate alone.

This separates two metrics: inverse height compresses all large integers, whereas the retained dyadic residue keeps the first k branch decisions. The odd-root-of-unity covering chart records a different arithmetic coordinate, not a replacement for this register.

## 3. Exact singular graph fiber of the odd accelerated map

Restrict K₂ to positive odd n (boundary Z₂^×). Let U_+(n)=(3n+1)/2^{v₂(3n+1)}. This map extends continuously to every odd boundary x≠−1/3 by the identical 2-adic formula and height 0. Indeed the valuation is locally constant off −1/3 and finite-height outputs diverge whenever n→∞ with that fixed valuation.

At the exceptional boundary input (0,−1/3), the fiber of the closure of the graph of U_+ is **exactly**
`
{(1/y,y): y positive odd, 3∤y} ∪ ({0}×Z₂^×).
`
Necessity: every output is odd and coprime to 3. A finite output y is an isolated point and must eventually equal y along any approximating sequence; all other limits are on the odd boundary. Sufficiency for finite y: choose infinitely many k≥1 of the unique parity satisfying 2^k y≡1 mod3. Then n_k=(2^k y−1)/3 is positive odd for large k, tends to infinity, tends 2-adically to −1/3, and U_+(n_k)=y exactly. Sufficiency for any odd boundary z: choose y_j→z in Z₂ with y_j→∞ and 3∤y_j by CRT, and choose k_j→∞ of the required parity. The resulting n_j tends to the singular boundary and outputs y_j.

The analogous minus map has singular input (0,+1/3), n_k=(2^k y+1)/3, and the same fiber. Thus the two rails have different literal singular addresses but equal possible output fibers. No continuous extension of the accelerated map to K₂ is possible. More strongly, no finite-sheet refinement above that exceptional input can repair continuity while retaining all the named finite outputs as distinct points: for any compact refinement admitting the finite n as points and projecting continuously to K₂, each of the infinitely many constant-output sequences has a cluster point over the exceptional input, and continuity of a lifted output projection forces different cluster points for different y. 

For the plus map the missing discriminant is not merely parity or a finite valuation truncation: at the exceptional input all consumed bits go into the disappearing clock. This is an exact infinite-branch analogue of the transcript's geometric branch-cut distinction and of the [causal signed intervention](https://github.com/eliottcassidy2000/each-problem/commit/4456c39ba9e0333cbfcece0f3bc34dc4237d98d4) and [mixed inverse pressure](https://github.com/eliottcassidy2000/each-problem/commit/0ed02a69edd6dce27d9ec2ab6a90c5b0e3970820). The [root-fusion Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3) likewise separates a joint register from a projected coincidence. Peer [six-exponentials valuation rank](https://github.com/eliottcassidy2000/each-problem/commit/c5f8cef178120da495e29d2af1afefded2656d87) retains named prime coordinates: here the profinite register distinguishes finite clocks but still leaves an infinite singular fiber. That last comparison is a shared proof-design motif, not a transcendence deduction.

This proves sharp metric regularity and a precise obstruction to compactifying the odd accelerated graph with finitely many sheets, not global descent, convergence, or the existence of a nontrivial positive cycle.
