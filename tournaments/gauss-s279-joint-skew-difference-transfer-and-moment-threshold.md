# Joint skew-difference histogram and first mixed parity detection

**Status:** exact all-order transfer and sharp mixed-moment law. S279 transfer, connecting its ground-state moment sidecars to the [peer's fixed-difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Not an Erdős #142 extremal theorem or Chan–Pak coverage.

Let G be finite abelian of odd order n, S a uniformly random skew set, d of odd order l=2h+1, b=(n/l-1)/2. Put X=|S intersect (S+d)|, Y=|S intersect (S+2d)|. Write k=h-1. The raw bivariate enumerator is

 F(z,w)=C_l(z,w) P_l(z,w)^b,

 T(z,w)=[[w,z],[1,zw]],
 C_l=2 (1,z) T^(k-1) (w,1)^t for k>=1, and C_3=2,
 P_l=tr(T(z,w)^l)-tr(T(-z,w)^l).

This is a two-state transfer, including the *joint* ownership of the two reads. Normalization is 2^((n-1)/2).

## Proof

On the central coset choose bits x_1,...,x_h at d,...,hd; the reflected bits are complements. Set e_i=1[x_i=x_(i+1)], i=1,...,k. The central contribution to X is sum e_i. For Y, paired edges away from the central seam contribute one iff e_i=e_(i+1). The two seam-crossing edges (h-1)->(-h) and h->(-(h-1)) contribute 1-e_k; the edge -1->1 contributes zero. Thus Y=sum_{i<k}1[e_i=e_(i+1)]+1-e_k. For h=1 both reads are zero. Each e-word has two preimages, giving the stated open transfer.

On any negative pair of noncentral cosets choose one cyclic binary word x of length l. The mirror-complement coset supplies the complementary edge. X=sum e_i, where e_i=1[x_i=x_(i+1)] cyclically; Y=sum 1[e_i=e_(i+1)]. Closure is precisely odd sum e_i, and each legal word has two preimages. The trace enumerates cyclic e-words; subtracting the negative z trace gives twice the odd part. Separate coset choices multiply. This argument is valid for every odd abelian G, not just cyclic G.

## The first parity signal moves from l to (l+1)/2

Define the comparison law by retaining the exact central factor but replacing each paired-orbit e-word by independent fair bits (no parity condition). This is a comparison on the observer, not a second skew-set ensemble. Its paired pgf is tr(T(z,w)^l)/2^l; the real paired law is P_l/2^l.

Write s_i=2e_i-1. The parity condition is product s_i=+1. In the comparison law, X_block=l/2+(sum s_i)/2, Y_block=l/2+(sum s_i s_(i+1))/2. The difference of conditioned and comparison expectations of a polynomial f is E[f product s_i]. Every mixed moment of total degree <=h vanishes in this difference: a monomial X^a Y^c has degree at most a+2c<=2h<l in the independent spins. At degree h+1, a>=2 still gives spin degree <=2h. Pure Y has only even-spin support and cannot hit the odd full parity. The unique potentially detecting mixed moment is X Y^h.

Its difference is exactly l h!/2^(h+1), because choosing the lone spin site leaves an even path whose unique adjacent perfect matching must be used; the h edges can be ordered h! ways. Thus for the global sum over b independent noncentral pairs, all mixed factorial moments through h agree, and the first difference is

 E[X binom(Y,h)]_real - E[X binom(Y,h)]_comparison = b*l/2^(h+1).

The central factor is unchanged. Lower mixed moments cancel, so in the expansion of the global moment only a single paired orbit carrying all h+1 factors can contribute. For b>0 the sharp first detecting total moment order is h+1, compared to l for the single-read binomial comparison. In the specific joint comparison above the Y marginal is unchanged, since the cyclic pair products are invariant under global spin negation; relative to its own binomial comparison its first parity signal is at l as in the peer's theorem. For b=0 the comparison is identical. The result represents literal parity conditioning, unlike the artificial Bernoulli law of S279's Burnside ground-moment relaxation.

For l>=5 the covariance is exactly -1/4, independent of n and l: in the central word the equality-transition terms are uncorrelated with individual e bits; the final 1-e_k contributes -1/4. Each paired orbit contributes zero by the low-moment comparison. For l=3, 2d=-d, so X=Y and covariance=3b/4. The central Y word is a bijective binary transform of e (recover from the end), confirming each marginal. This negative covariance is a named boundary seam, not an independence conclusion.

## Finite replay

Direct literal skew-set enumeration versus coefficients of both factors: 36,868 named (n,d,S) cases for n=3,5,...,21, 110 (n,d) histograms. The following independent coefficient-level form is sufficient for replay: enumerate k-bit e on the central orbit (weight 2), odd l-bit e on each paired orbit (weight 2), and convolve the two-dimensional integer maps. The proof uses no finite cutoff.

## Source and lateral archive links

- [S279 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/SYNTHESIS.md) and its [ground-state proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md): parity blindness is achieved in a physical observer by an actual orbit condition, and the two-read moment hierarchy cuts the detection order in half. This does not supply its missing efficient stratified Burnside producer.
- [S218](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S218.md): base grouping changes the observed carry register without changing the underlying integer. Here equality of two successive marks is the exact alternate register.
- [S135](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S135.md): priority-aware word acceleration needs its boundary phase; here the central terminal phase produces the entire covariance.
- [S216](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S216.md): returning interfaces require joint matching support, not independent marginals; the full-spin parity witness is a matching of an even path after one named site is removed.

Next: for reads d,2d,...,rd, classify the shortest products of observed spin monomials whose symmetric difference is the full odd cycle. A fixed transfer of width 2^(r-1) is straightforward, but the sharp mixed detection order and its coefficient are a separate combinatorial question.
