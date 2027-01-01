# Paley prime powers: the marked-puncture overlap parity law

Source: [kind-pasteur S2, merged THM-481](https://github.com/eliottcassidy2000/math/commit/de6328d6cab5768b587133ad2b703d55259cb29f), whose prime-order extended QR identity explicitly credits Kim–Solé (2008), Prop. 3. Here retain the named translate intersection, and work over every finite field of order q ≡ 7 (mod 8), including nonprime q. This is an elementary code/difference-set refinement, not a claim of priority over the QR square-root bound or an Erdős–Moser solution.

## Exact register

Let G be the additive group of F_q, χ its quadratic character (χ(0)=0), and b the indicator of the nonzero nonsquares. Write J for the all-one element of F₂[G], δ for the identity and f* for reflection f*(x)=f(−x). The usual Paley difference-set count is

  b b* = ((q+1)/4) δ + ((q−3)/4) J

in the integral group ring. To see the off-zero coefficient directly, use b(x)=(1−χ(x)−1_{x=0})/2 and Σ_x χ(x)χ(x+t)=−1 for t≠0 (x/(x+t) runs over all field elements except 1; the omitted x=−t term is zero). Since χ(−t)=−χ(t), the two marked corrections cancel their character contributions. The intersection is (q−3)/4; the zero coefficient is (q−1)/2.

Thus b b* = J in F₂[G]. Let C₀=b F₂[G], the punctured Paley row code. If f=bg, h=bk, then exactly

  f h* = (Σ f)(Σ h) J.

Indeed Jg=(Σg)J, and Σb=1. This gives the whole named parity bank, not merely aggregate energy:
for every a∈G, |supp(f)∩(supp(h)+a)| ≡ |supp(f)|·|supp(h)| (mod 2).
In particular every odd-weight punctured word S has all its autocorrelation multiplicities odd. For each nonzero a, at least one pair of distinct support sites realizes that named difference. Consequently |S|(|S|−1)≥q−1 and the surplus is a multiple of four, as nonzero differences occur in opposite pairs and each multiplicity is odd. For even weight every translated self-intersection is even.

The same group-ring proof applies to an arbitrary skew Hadamard difference set in an odd abelian group of order 7 mod 8, without asserting a transitive extended code there.

## Move any mark to the parity coordinate in the Paley case

Index the bordered skew Hadamard H by ∞ and G, with H(∞,x)=1, H(x,∞)=−1, diagonal 1, core off-diagonal χ(y−x). Its binary row bank B=(J−H)/2 has zero ∞ row, and row x is the parity extension of b translated by x. The full extended code C therefore consists exactly of parity extensions of C₀. Its Gram matrix mod 2 is zero by the difference count above; B+Bᵀ=J+I is invertible in even order q+1, so rank is (q+1)/2. All generator weights (q+1)/2 are divisible by four and self-orthogonality makes every word doubly even. The sum of all finite rows is the all-one word.

Translations preserve H. The projective inversion π(x)=−1/x, π(0)=∞, π(∞)=0, satisfies H(πx,πy)=d_x d_y H(x,y), where d_∞=−1, d_0=1, and d_x=χ(x) elsewhere. This follows from π(y)−π(x)=(y−x)/(xy), and the named border pairs check directly. In binary this adds v1ᵀ+1vᵀ to the row bank, where v is the sign vector's negative support, exactly the row B(0,·). Both v and 1 belong to C; hence inversion maps C into itself and, being a permutation, onto itself. Translations and inversion are transitive on q+1 positions. This supplies an explicit marked coordinate relocation, without invoking a classification or assuming an arbitrary translation group is transitive on the border.

For any nonzero extended codeword of weight d, move a support coordinate to ∞ and puncture that coordinate. Its remaining weight d−1 is odd. The named parity law then gives

  q ≤ (d−1)(d−2)+1,    d≡0 (mod 4).

If equality holds, each nonzero field difference occurs exactly once in the punctured support; the support is itself a planar difference set. More generally (d−1)(d−2)−(q−1) is four times a nonnegative integer, the sum of excess half-multiplicities over opposite pairs. For two extended words, after moving a common support coordinate to ∞, their two odd punctures meet every additive translate and every intersection has odd size. This is an exact joint observation, rather than a spectral or weight-enumerator equality.

## Literal checks

Finite-field arithmetic and binary elimination independently replayed the difference count, every inversion-signed matrix entry and extended rank at q=7,23,31,47,71,343 (the latter F₇[t]/(t³+t+1)). The counts (q, checks, rank) were (7,71,4), (23,599,12), (31,1055,16), (47,2351,24), (71,5255,36), (343,118679,172). The polynomial has no root modulo 7; the replay verified every nonzero element has an inverse. The proof is all-order, not extrapolated from these checks.

Structural links: marked-binary-matrix-halves (one full rank relation), rooted-cycle-observations (the actual mark moves), and golay-affine-centroids in the abstract-structures atlas. The relevant distinction for Gilbreath and joint prime registers is that an exact named intersection law is strictly stronger than a total overlap or spectrum. It does not supply a general prime-sum representation or decide the order-32 Reed–Muller gauge question.
