# S154: all-depth mixed 7-adic/13-adic primitive-pair orbit

Source [S154](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S154.md), specifically full_prefix/NOTE.md. The source certifies the complete orbit modulo 7*13^2, but explicitly does not claim higher powers. We extend that finite certificate to EVERY 7^a*13^b, a,b>=1, both parity layers. The result is congruence coverage for literal transported tournaments, not exact prime or spectrum coverage.

Use column coordinates v=(Y,X), seed (25,34), q=[[11,4],[18,7]], b=[[5,2],[8,3]]. The parity tracks the number of b letters. All matrices are units at 7 and 13. The established base case at 7*13^2 projects to 7*13.

Set B=b^48. Direct modular powering yields B=I+pD_p mod p^2 with

    D_7 = [[4,1],[4,3]],
    D_13 = [[10,7],[2,3]].

The conjugates q^j D_p q^-j modulo p for j=0,1 at p=7 are D_7 and [[4,4],[1,3]]. At p=13 the j=0,1,2 matrices are D_13, [[6,0],[5,7]], [[4,11],[3,9]].

For every nonzero v in F_p^2 the images under these matrices span F_p^2. This small assertion is an exhaustive arithmetic certificate: for each x,y in [0,p-1], not both zero, take the indicated 2 or 3 column images and check at least one pair has nonzero 2x2 determinant modulo p. All 48+168 vectors pass. For p=7 the determinant of the two images is a quadratic with no nonzero zero; for p=13 we test all three pairs. No group-closure computation at larger moduli is needed.

**Independent lift.** Suppose a primitive pair v has been reached modulo 7^a*13^b in the desired parity layer. To lift the 7-coordinate by one digit while fixing the 13-coordinate, use

    B_7 = B^(7^(a-1) 13^(b-1)).

It is identity modulo 13^b, and modulo 7^(a+1) equals I+7^a 13^(b-1) D_7. This follows from binomial powering at each odd prime. Its conjugates by q^j retain both properties. They have even b-parity, so applying arbitrary powers and composing adds any desired 7-digit correction to v, by the spanning test. Inverses in conjugates are legal: on any finite target modulus each invertible q has finite order, and q^-j can be replaced by a positive power with zero b-parity. For the 13-lift use B_13=B^(7^(a-1)13^(b-1)), viewed modulo 7^a*13^(b+1); its derivative there is a unit scalar times D_13 and it fixes modulo 7^a. Same argument. Every intermediate operation preserves the desired earlier digits and b-parity.

Induct on a+b from the certified base. The resulting reached set in each parity is EXACTLY all pairs nonzero modulo each prime, of cardinality

    (7^(2a)-7^(2a-2))(13^(2b)-13^(2b-2)).

Necessity is invertibility. In even parity h=Y+6, and X=1 supplies a primitive vector for any Y modulo the target. Therefore both literal positive companions 3h+2,3h+4 separately attain every residue, including every 7p lane quotient modulo 7^(a-1)*13^b for H divisible by 7. They remain tied by difference 2; neither quotient primality nor exact integer equality follows. Unbounded positive words can be supplied by appending powers of q equal to the identity at the finite modulus.

This eliminates the earlier 7/13 phase incompatibility *at all depths*, not merely one finite level. The local derivative budget is a named two-coordinate register: p7 needs two conjugate responses and p13 needs three in this particular bank, reminiscent of the three-port/tetrahedral transition but not a universal optimum. The S152 orthogonal cut residual, S145 matched partner register, and S143 Frobenius arc mask all supply precedents for retaining the second coordinate. It also gives a concrete way to test the peer S228 linked 5/19 obstruction: determinant prime 5 cannot be treated by this invertible lift and needs a separate singular argument.

Replay (modular powers are small): q=[11,4,18,7], b=[5,2,8,3], compute b^48 mod p^2, subtract I and divide by p; form conjugates using q orders 48 at 7 and 56 at 13. For each of the 216 nonzero vectors evaluate the displayed matrices and determinant tests. All arithmetic exact. Source supplies the finite base; the new independent lifting proof covers every subsequent depth.
