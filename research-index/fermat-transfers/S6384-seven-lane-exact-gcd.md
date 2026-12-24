# S6384: Exact gcd and first common-factor gap on the seven-prime lane

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/crossed_paley_fibre_lift_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

For the physical repaired sequence in the source p_j=(87·8^j−73)/7, j≥1, write Δ=d≥1. Then p_(j+d)=8^d p_j+73(8^d−1)/7. Since 73∤p_j (reduce the numerator mod73), the exact identity is
gcd(p_j,p_(j+d))=gcd(p_j,(8^d−1)/7).
The first three gaps are always coprime: d=1 gives 1, d=2 gives9 and p_j≡2 mod3, d=3 gives73. At gap4, (8^4−1)/7=585=3²·5·13. The prime13 never divides p_j, as 8 has orbit {1,8,12,5} mod13 while 73/87≡11. The prime5 divides precisely when 3^j≡4 mod5, i.e. j≡2 mod4. Thus gap4 gcd is 5 on that rail and 1 otherwise. Every block of four consecutive quotients is pairwise coprime; the first common-factor gap is four. For any prime ℓ≠2,3,7,29,73 dividing a quotient, the repeat period is exactly ord_ℓ(8) by the same numerator congruence. These are exact lane arithmetic constraints on the existing physical three-edit witnesses. They neither guarantee infinitely many prime quotients nor solve Chan–Pak.
