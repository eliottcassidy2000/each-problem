# S5986: all-order symmetry rarity in every fixed Hamilton-count fiber

Source [first-birth factor classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_birth_atlas_metagraph_20261117/factor/PROOF.md) proves the first-birth SCC recursion, converse palindromes, and bounded self-converse counts for squarefree h (prime fraction tends to zero). We extend to every fixed attained h>1, with exact generating series, sharp polynomial orders and prime-power constants. This is about the full later-order fiber, not distribution across integers or automorphism rigidity of strong cores.

Let ℓ(h) be the maximum number K of nontrivial SCCs in any tournament of H=h. Let W_h be the finite bank of ordered words of actual nontrivial strong isomorphism classes whose Hamilton counts multiply to h. Each word w has length k and total vertex order s. It is finite by the source's strong-order bound and h fixed. A word with k letters admits k+1 gaps for arbitrary singleton padding, so the ordinary class series is

    A_h(z)=Σ_{w∈W_h} z^s/(1−z)^(k+1).

If w is fixed by reversing and taking converse of each letter, the gap lengths must also be reflection-fixed. Thus the exact self-converse series is

    C_h(z)=Σ_{w fixed, k even} z^s/[(1−z)(1−z²)^(k/2)]
          +Σ_{w fixed, k odd} z^s/(1−z²)^((k+1)/2).

No factor of two is omitted: a gap is an ordered sequence of indistinguishable singletons, and each fixed sequence has exactly the displayed free variables. The coefficient of z^n in A_h is eventually a polynomial of degree K; the coefficient of z^n in C_h is eventually a quasipolynomial of period dividing two. If U_K is the number of length-K words then

    [z^n]A_h(z) = U_K n^K/K! + O_h(n^(K−1)).

For a fixed word with k=2m its self-converse coefficient is binom(floor((n−s)/2)+m,m), for n>=s; a central single gap absorbs the remainder. For k=2m+1 the coefficient is binom((n−s)/2+m,m) if n>=s and n≡s mod2, zero otherwise. Both have leading n^m/(2^m m!). Therefore, on each parity epsilon, define J_e=max floor(k/2) over fixed words w with k even or s≡epsilon mod2. If none, the entire self-converse fiber on that parity is empty. Otherwise let V_e count those compatible words attaining J_e. Then

    self-converse fraction at order n≡epsilon
      ~ (V_e K!)/(U_K 2^J_e J_e!) · n^(J_e−K).

In particular it is always O_h(n^(−ceil(K/2))), with sharper exponent whenever no compatible maximal palindrome exists. This is exact because all word contributions are nonnegative and each fixed word has a distinct ordered SCC decomposition. It strengthens the earlier prime observation to a universal quantitative law for fixed attained counts.

## Prime powers

Let h=p^r with p attained, and A=# all strong classes of H=p (no order restriction beyond finiteness). Then K=r, U_K=A^r, since every nontrivial factor carries at least one p and the length-r words use exactly the p-classes.

If r=2m>=2, maximal fixed words have exactly 2m letters and no central strong letter; even if k=2m−1 it contributes only degree m−1. Hence V=A^m on both parities and the fraction is asymptotic to (2m−1)!! A^(−m) n^(−m).

If r=2m+1, every fixed word has odd length (the product exponent is odd, so a central letter is required). Let C_e be the number of self-converse strong H=p classes of vertex-order parity epsilon. When C_e>0, J_e=m and V_e=A^m C_e, giving leading fraction

    (2m+1)! C_e / (2^m m! A^(m+1)) · n^(−m−1).

When C_e=0, no length-r compatible word survives and the fraction is O(n^(−m−2)) for m>=1, or identically zero for r=1. A strong center of count p³ or higher may recover the other parity, but cannot recover the lost exponent. This formula does not assume that every prime has a self-converse core.

At p=3, the only strong H=3 class is C3 (source strong-order bound <=3), so A=1, C_odd=1,C_even=0. For H=3^(2m), leading factor is (2m−1)!! n^(−m) on both parities; at H=3^(2m+1), odd n has (2m+1)!! n^(−m−1), while even order decays at least one further power or is absent. These asymptotics are unchanged by any new strong p^r cores, because they use fewer SCC letters.

Squarefree h is the opposite extreme: fixed words can only have one nontrivial central SCC, so J=0 on supported parities; if all primes dividing h are attained, K=Ω(h), and the symmetry fraction has exact order n^(−Ω(h)) on those parities. Here Ω(h) counts prime factors.

## Relation to birth and orbit data

The degree K counts the maximum arithmetic factorization length in the *physical strong catalog*, not the shortest birth factorization. If the archive's admissible monoid atoms are all witnessed for a given h, the S5980 length-set theorem supplies K; no first-birth calculation is needed. Cauchy's prime-fourth rigidity is a restriction on strong cores, whereas this theorem measures padding and ordered-core converse symmetry at arbitrary large total order. Three source hooks: 33 first born at six rather than seven; 63's two converse first cores require flip-then-delete rather than deletion to reach a prior birth; circular first births are self-converse yet asymptotically overwhelmingly black-incidence. No conjectural prime coverage is used.
