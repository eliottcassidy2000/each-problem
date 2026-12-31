# All-characteristic bordered Paley gauge rank, and the odd-prime enumerator obstruction

Archive [kind-pasteur June 11 S2](https://github.com/eliottcassidy2000/math/commit/de6328d6cab5768b587133ad2b703d55259cb29f), actual merged THM-481 and session notes. The archive correctly attributes the prime binary QR identity to Kim–Solé, Designs, Codes and Cryptography 49 (2008), Proposition 3; the previous transfer's additive prime-power argument included the rank-full binary alternate branch. The source asks whether the GF(p) Paley-tournament gauge could generate the corresponding Gleason–Pierce rings. We answer for the literal negative-entry gauge over every prime coefficient field: classify its rank and self-duality, and prove a grading obstruction to the proposed odd-prime generating family. We do not claim new classical QR code priority.

Let q=p^f≡3 mod4 and R,N be the nonzero square and nonsquare classes of F_q. The bordered Paley Hadamard has first row all +1 and its q remaining negative-entry binary rows are
  b_x=(1,1_N(y−x)_{y∈F_q}).
Now view these integer 0/1 rows over an arbitrary prime field F_ℓ and let C_ℓ(q) be their span (the first Hadamard row contributes zero).

**Theorem.**
* If ℓ divides (q+1)/4, C_ℓ(q) is self-dual of dimension (q+1)/2. For prime q its puncture is the cyclic quadratic-residue code over F_ℓ, with one square-class zero set; for prime powers the corresponding additive-group QR analogue.
* Otherwise C_ℓ(q) has dimension q, and is exactly the hyperplane
  Σ_{y∈F_q} z_y = ((q−1)/2) z_border.
Thus the selfdual criterion is exact. At ℓ=2 it reproduces the q≡7 mod8 Type II vs q≡3 mod8 even-weight dichotomy. At odd ℓ it is q≡−1 mod4ℓ since q≡3 mod4 already.

**Proof for ℓ≠p.** Extend scalars to the algebraic closure of F_ℓ and use additive characters χ_a(y) via a primitive pth root of unity and the finite-field trace. They diagonalize translations because the group order q is invertible. The punctured rows are translates of f_N=1_N. At frequency zero its transform is (q−1)/2. Other frequencies give two periods η_R,η_N obtained by summing χ_1 over R and N; the nontrivial-character sum gives η_R+η_N=−1.

For the product, count ordered pairs (x,y)∈R×N with x+y=z. At z=0 the count is |R|=(q−1)/2 since −1 is nonsquare. For nonzero z the count is constant: scaling by a square preserves the two sets, scaling by a nonsquare exchanges them, and swapping summand order leaves the sum condition invariant. Subtract the zero pairs from |R||N| and divide by q−1 to get the integer count (q−3)/4. Thus
  η_R η_N=(q−1)/2+((q−3)/4)Σ_{z≠0}χ_1(z)=(q+1)/4.
This integer combinatorial derivation works even in characteristic two; no division by four in that field is used.

If ℓ divides this integer product, exactly one period is zero (their sum −1 is nonzero), and the zero-frequency value is (q−1)/2=2((q+1)/4)−1≡−1, nonzero. Hence the punctured translation span has rank (q+1)/2. Its border is determined as the tail sum divided by the nonzero augmentation, so extended rank is the same. Each row has ordinary inner product with itself (q+1)/2 and with a distinct row (q+1)/4 from normalized Hadamard orthogonality; both vanish in F_ℓ. Half-dimension self-orthogonality gives self-duality. The square-class Fourier zero set supplies the QR identification in prime order.

If the period product is nonzero, all nonzero frequencies survive. If zero survives too, punctured rank q. If zero vanishes, the sum of all q extended rows has zero tail and border q≠0, so it restores the independent zero-frequency dimension lost by puncturing. Extended rank is q in either case. Every row satisfies the displayed hyperplane equation, and dimension q proves equality.

**Proof for ℓ=p.** The additive group of F_q is elementary abelian of order p^f. Its group algebra over F_p is F_p[T_1,...,T_f]/(T_1^p,...,T_f^p), where T_i=g_i−1 for group generators g_i. The augmentation ideal is nilpotent. The augmentation of f_N is (q−1)/2≠0 mod p, so f_N is a unit (finite geometric expansion after scaling the constant term to 1). Its translates therefore span the full punctured group algebra, giving rank q. The same hyperplane holds; this is always the nonselfdual branch since p∤(q+1)/4. QED.

## Negative answer to the odd-prime generating question in this exact gauge

For odd ℓ the selfdual branch has length q+1 divisible by 4ℓ. Every homogeneous ordinary (or complete) weight enumerator of a selfdual gauge in this family therefore has total degree a multiple of 4ℓ. Over the usual constant coefficient ring, the subring they generate contains only terms of those degrees (including degree zero).

But over every odd prime field there is a length-four selfdual code. Indeed the set of squares including zero and its translate/reflection −1−Squares each have size (ℓ+1)/2, hence intersect; choose a,b with a²+b²=−1. The rows of
  [I₂ | [[a,b],[-b,a]]]
are independent and orthogonal, spanning a selfdual [4,2] code. Its nonzero homogeneous degree-four weight enumerator belongs to the full selfdual enumerator ring but cannot belong to the subring generated by these Paley gauges. This is a genuine negative answer for this specific literal 0/1 tournament gauge, not an obstruction to other p-ary Hadamard constructions or allowing divisions or nonhomogeneous substitutions.

For ternary specifically the explicit tetracode generator rows (1,1,1,0),(0,1,−1,1) already give degree4, whereas the first selfdual Paley gauge is q=11, length12. Exact F3 row enumeration at q11 gives weights 0:1,6:264,9:440,12:24 (the familiar extended ternary QR/Golay enumerator), showing the higher generator example but not the tetracode. No assertion of an entirely new classification of the classical ternary code.

**Exact replay.** Finite-field square enumeration and row reduction for q=3,7,11,19,23,31,43,47,59,71 and q=27 (F3[x]/(x³−x−1)), for every coefficient prime ℓ=2,3,5,7,11,13. 66 independent rank cases all match the theorem, including defining characteristic. The rank table in that ℓ order:
3: 3,3,3,3,3,3
7: 4,7,7,7,7,7
11: 11,6,11,11,11,11
19: 19,19,10,19,19,19
23: 12,12,23,23,23,23
31: 16,31,31,31,31,31
43: 43,43,43,43,22,43
47: 24,24,47,47,47,47
59: 59,30,30,59,59,59
71: 36,36,71,71,71,71
27: 27,27,27,14,27,27.
Also all 3^6=729 q11 ternary codewords enumerated exactly. Independent review verified the period product, defining-characteristic group-algebra argument, and homogeneous grading obstruction. This transfer advances the explicit GF(p) question in the archive; no claim about general Chan–Pak, code existence at length72, or the full odd-prime weight enumerator classification.

Three archive lenses: [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [the two-temperature root system](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The rank issue is a local character-period product and a separate border mode; the ring obstruction is an exact grading, not a conjectural numerological analogy.

Transfer receipt pass2183 index1919/raw1920, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/c55ef135a277eb064a80e15077b484a69a847025. Atlas deferred.
