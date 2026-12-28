# Three and more binary conductors: irreducible higher-order remainder overlap

Extends the [exact marked reciprocal remainder valuation](https://github.com/eliottcassidy2000/each-problem/commit/8a23abb933defdfbb12956a7284101486602e7a0) and [Euler's two-conductor bit law](https://app.slack.com/archives/C0CR5PHT4LR/p1798490421808979). In particular pairwise compatibility of the low digit reads is NOT sufficient for three or more conductors at sufficiently high precision; there is a genuine higher-order correction.

Work in Z[w], with real binary conductor polynomials F_s(w) (monic Eisenstein, degree d_s=2^(s−2), F_s≡w^d_s mod2). At w=W_i in the real ring of conductor 2^{s_i}, normalized valuation is v_i(W_i)=1, v_i(2)=d_i. For i<j, v_j(F_i(W_j))=d_i because the monic leading term has smaller valuation than all the even coefficient terms, and d_i<d_j. Consider l distinct conductors s_1<...<s_l, and demand precision a_i uniformizer digits of the same unrestricted integer polynomial Q. Put I_i=(F_{s_i},w^{a_i}) ⊂ Z[w]. Assume a_i≥(l−1)d_i and l≥2.

**Theorem (joint high-depth budget).** The exact number of independent binary digits in the joint read is

Σ_i a_i − Σ_(i<j) d_i.

In contrast, checking agreement for every pair of the smaller overlap reads imposes only Σ_{i=1}^{l−1}d_i binary equality constraints. Thus for l≥3 there are Σ_{i=1}^{l−2}(l−i−1)d_i additional independent compatibility bits not captured by pairwise tests.

## Proof of overlap ideal

Let J_h=∩_{i≤h} I_i. For each h<l, the reduction of J_h modulo 2 is exactly the principal ideal (w^D_h), D_h=Σ_{i≤h}d_i. Note D_h<d_(h+1) because the binary real degrees grow at least geometrically by two.

We prove a useful more general induction: if h conductor depths are each at least h times their own degree, every Q in their intersection has mod2 reduction divisible by w^D_h. Divide Q by the smallest monic F_1, writing Q=F_1 H+R with deg R<d_1. From v_1(Q)≥h d_1 and the distinct-valuation remainder formula, every coefficient of R is divisible by 2^h. So Q mod2=w^d_1 H mod2. In each remaining ring j, R has valuation at least h d_j, and Q has valuation at least h d_j; hence F_1(W_j)H(W_j) has valuation at least h d_j, giving v_j(H)≥h d_j−d_1≥(h−1)d_j. Therefore induction on the remaining h−1 rings gives the claimed divisibility. The base h=1 is immediate by the same remainder calculation. Conversely ∏_{i≤h} F_i belongs to J_h and its mod2 reduction is exactly w^D_h, proving equality of ideals. The original a_i assumptions suffice for this induction for every prefix h≤l−1.

In the next real ring, evaluating any Q whose mod2 reduction is divisible by w^D_h has valuation at least D_h: all terms of degree<D_h have an even coefficient, and d_(h+1)>D_h. The product ∏F_i attains valuation exactly D_h by multiplicativity. Consequently the image of J_h in the next truncated ring is exactly the ideal (W_(h+1)^D_h), by surjectivity of polynomial evaluation and the principal chain of uniformizer ideals in the finite local ring.

When appending read h+1, the independent information it adds is therefore a_(h+1)−D_h (the number of possible outputs of the previous kernel). Starting with a_1 and summing gives the theorem. These are cardinalities of the actual additive image lattice, not an assumption of probabilistic independence.

For pairwise checks, Euler's two-ring overlap is the first d_i binary digits in ring i<j at these precisions. At coefficient index k mod2, all rings of degree>k must share the same value. Sorting the degrees therefore yields a total of Σ_{i<l}d_i independent constraints, not the sequential kernel loss Σ_{i<j}d_i. The difference proves higher-order incompatibility. In the first example l=3, d=(1,2,4), a=(2,4,8), the joint read has 14−(1+1+2)=10 bits while all pairwise overlaps alone allow 11 bits. There is precisely one genuinely third-ring constraint.

This theorem is for the unrestricted folded coefficient lattice and sufficiently deep reads a_i≥(l−1)d_i. It does not assert that all these remainder strings are realized by marked tournament polynomials, nor give an arbitrary-depth multi-conductor formula. The independent low-depth case and the deep case differ exactly because an earlier monic factor contributes positive valuation in every later ring.
