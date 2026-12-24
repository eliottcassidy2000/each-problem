# Exact 11-adic return orders on both golden eigensheets

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore55_level11_signed_fibonacci_diagonals_20261201/README.md). Chronological transfer S6507.

Source: shift B=A+I on augmentation, conditional degree 57 B eigenvalues −7 and 8 with multiplicities 1520,1729. Since vertex count and gap 15 are 11-adic units, the projectors split over Z_11. We extend the mod-11 reflection to every power 11^a.

At 11 the orders of −7 and 8 are 5 and 10. Directly (−7)^5−1=−16808=−11·1528, 8^5+1=32769=11·2979; the quotients are nonzero mod11. Hence v_11((−7)^5−1)=1, v_11(8^10−1)=1. The binomial lifting identity v_p(u^{p^b}−1)=v_p(u−1)+b for u≡1 mod p (odd prime p) follows by expanding (1+x)^p and iterating; exponents prime to p do not change the valuation. Consequently the exact orders mod11^a are 5·11^(a−1) and 10·11^(a−1), respectively. Thus B^(5·11^(a−1)) is the same split reflection with plus rank 1520 and minus rank 1729 at every level, and B has order 10·11^(a−1) on augmentation.

The pentagon golden roots in Z_11 satisfy φ²−φ−1=0, with mod11 roots 4 and 8. On the sheet φ≡4, φ^5−1 has valuation one because the norm of φ^5−1 is −11 (L_5=11), and on the other sheet φ^5≡−1 so φ^5−1 is a unit. The conjugate root is −1/φ, whose tenth power has the same valuation. Thus the order ladder is identical on both supports despite their walk counts already separating mod121. This is equality of clock orders, not congruence of adjacency algebras beyond mod11 or a graph covering.
