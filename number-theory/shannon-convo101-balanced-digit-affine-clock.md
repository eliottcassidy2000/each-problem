# Convo segment 101: which cyclic clocks remain affine in balanced digit coordinates?

Provenance: supplied conversation, lines 44228–44634. The nine-position arithmetic clock uses balanced ternary a+3b, and multiplication by 2,4,7 as linear determinant-one maps. This note classifies when that finite-field picture extends; it also extends the aliquot reflection relation. These are models of the stated discrete relationships, not empirical claims about development or time.

## Exact classification

Let p be an odd prime, k>=2. Identify Z/p^k with F_p^k as sets using balanced digits x_i in [-(p-1)/2,(p-1)/2], x=sum x_i p^i. For a unit u and b in Z/p^k, the cyclic affine map x -> u x+b induces an affine map of this F_p-vector coordinate space **if and only if**
u=epsilon+c p^(k-1), b=d p^(k-1), epsilon in {1,-1}, c,d in F_p.
In that case the low digits are epsilon x_i, and the top digit is epsilon x_(k-1)+c x_0+d. Its determinant is epsilon^k. There are exactly 2p² such cyclic maps, independent of k>=2.

Proof for k=2: reduce u=U+pC, b=B+pD with U,B balanced. The top digit is U x_1+C x_0+D+carry(U x_0+B), where carry subtracts the uniquely balanced residue and divides by p. Along consecutive balanced x_0, the carry increments are 0 or sign U. Affineness modulo p requires every increment identical, since these two increments are distinct modulo p. They cannot all be nonzero: their cumulative magnitude p-1 would exceed the maximum carry variation, at most ceil(|U|(p-1)/p)<= (p-1)/2. Thus carry is constant throughout. The unwrapped range must fit within one balanced residue interval, implying |U|=1. For U=±1, only B=0 allows constant carry (the center maps to B, its balanced representative, so that carry is zero). Sufficiency follows immediately.

Induct for k>=3: affineness projects to the lower k-1 digits. By induction u=epsilon+c p^(k-2)+e p^(k-1), b=d p^(k-2)+f p^(k-1). With the lower k-2 input digits fixed, vary y=x_(k-2) across the balanced interval. The penultimate digit reduces epsilon y+c x_0+d. The final digit is a linear expression (including c x_1, even if x_1=y at k=3) plus the carry of that expression. If c or d is nonzero modulo p, choose x_0 to make c x_0+d nonzero modulo p. Then the carry increments cannot be constant (the k=2 argument with slope epsilon), violating affineness. Thus c=d=0. Sufficiency and determinant follow from the explicit triangular matrix.

For p=3,k=2 all six units yield determinant +1 and top translations are allowed: 18 of 54 cyclic affine maps admit vector-affine coordinates. At k=3 only 18 of 486 survive, and the negative rail has determinant -1. In general the fraction is 2 p²/(p^(2k-1)(p-1)). Thus neither a linear area-preserving action nor the entire nine-clock unit action extends unchanged to higher ternary rungs. The proof keeps the actual carry, rather than replacing Z/p^k by its associated vector space.

## Aliquot reflection and exceptional prime coordinates

For integer a>=1 and prime l not dividing a, use s(n)=sigma(n)-n. Exact identities:
s(al)=(sigma(a)-a)l+sigma(a), sigma(al)=sigma(a)(l+1).
With c=-sigma(a) and modulus m=2sigma(a)-a, the two translated readings are negatives: s(al)+c=(sigma(a)-a)l, sigma(al)+c=sigma(a)l. Their sum is m l. This is the largest positive modulus working for all integer multiplier labels in these formal linear identities. When a=q is an odd prime, m=q+2, c=−(q+1) ≡1 mod m and the two phases reduce to l and −l. The odd prime multiplier is a nonunit exactly when it is a prime divisor of q+2. Thus the number of exceptional prime labels is omega(q+2); there is exactly one iff q+2 is a prime power. The case q=7 gives m=9 and the unique nonunit label 3. Under H=ql and N=(H-5)/2, the phase map l -> N modulo m is bijective (q≡-2 mod m). The unit boundary l=1 and nonunit prime label are distinct types of missing address. This explains the modular distinction of 7 and 21 but does not prove that other Hamilton counts occur, or that this family classifies all exclusions.

## Cross-topic links

The [peer's all-rung 63 CRT mixed signs](https://github.com/eliottcassidy2000/each-problem/commit/9b24756798ee251f48975fbdb82d3fdfe8c5d4e3) shows an actual multiplicative reflection persisting under growing prime-power moduli; the balanced vector-affine property here is more restrictive. [Affine carry incidence](https://github.com/eliottcassidy2000/math/commit/601fefd2b60f556e39080094b2b37409e93b5566) retains the nonlinearity that prevents larger linear clocks. [Corrected skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) distinguishes a residue coordinate from a group law. [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) similarly distinguish physical carry and a projected linear register. This is an exact finite-field/cyclic classification, no global Collatz, Pollock or Chan–Pak proof.
