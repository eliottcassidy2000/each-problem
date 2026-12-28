# Mod-four Gilbreath apex: exact active sign count and ternary triality maximum

For a nonnegative integer row x, let D x_i=|x_i−x_(i+1)|, p_i=x_i mod2, h_i=floor(x_i/2) mod2. Let S shift left along a valid row. Then p'=(I+S)p and

    h'_i = h_i+h_(i+1)+(1−p_i)p_(i+1)+p'_i·1[x_i<x_(i+1)] mod2.

The borrow term follows by subtracting the two low bits; taking absolute value changes the high bit precisely when the difference is odd and negative. Thus the second binary digit at an apex is a linear Pascal propagation with a known borrow forcing and sign forcing only at odd output cells.

At depth t=2^k the active sign opportunities in this propagation are
W_k(p)=Σ_{j=1}^t Σ_{i subset (t−j)} ((I+S)^j p)_i,
where the inner sum is over bit submasks i. The selection is Lucas's mod-2 binomial rule. These are opportunities, not independent physical sign bits: no arbitrary sign-realizability claim is made.

**Theorem.** For k≥1, max W_k=2·3^(k−1). Exactly 3·2^k of the 2^(2^k+1) initial binary rows attain this maximum. The attaining first binary difference words constitute 2^(k−1) disjoint punctured two-dimensional linear spaces, with the sum of two distinct attaining words again attaining iff they belong to the same punctured space.

Proof. Replace p by d=(I+S)p (two p preimages for every length-t word d). For k=1 the three marks are d_0,d_1,d_0+d_1, whose integer sum is 0 for zero word and 2 for each of the three nonzero two-bit words. Define G_k the set of first-difference words attaining the maximum. Splitting d into halves a,b of length t/2, Pascal's identity (I+S)^(t/2)=I+S^(t/2) gives exactly
W_k(d)=W_(k−1)(a)+W_(k−1)(b)+W_(k−1)(a+b)
for k≥2. This is also the decomposition into two lower and one upper backward Pascal cone. Hence the bound and equality criterion: a,b,a+b must all lie in G_(k−1).

Inductively G_(k−1) is a union of punctured two-spaces with no interspace sums in the union. To attain equality, a and b must be distinct points on one such line. Identify that line with F4; then b=ωa or ω²a. Each selection gives a punctured two-space in the doubled register. Two distinct members of one such space sum within it. Members from different old lines cannot sum to an attaining word because their first halves do not sum to G_(k−1). For the two new lines over the same old line, let the inputs be (a,ωa),(c,ω²c). If c=a the first component vanishes; if c=ωa or ω²a then their second component is either zero or identical to their summed first component. Either way the result is not attaining. Thus the no-interspace-sum property persists, and every old line yields exactly two new lines. G1 has one, proving |G_k|=3·2^(k−1) and the count of p preimages 3·2^k. This also proves attainability.

Finite independent census for k=1,2,3,4 yields respectively maxima 2,6,18,54 and multiplicities 6,12,24,48; it tests all 131,072 initial rows at k=4.

This is an exact crossover from binary parity to a ternary family of maximal sign registers. It explains why the two-step mod-four cone needs comparison data even though the parity cone splits into two rails. It says nothing by itself about the comparison signs of consecutive primes; in particular it is not a proof of Gilbreath or Rule 30.