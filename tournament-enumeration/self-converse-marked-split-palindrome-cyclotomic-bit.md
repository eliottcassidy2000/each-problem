# S25c repaired: exact marked split-palindrome theorem and first cyclotomic bit

Chronological transfer 342/5413 from [historical S25c](https://github.com/eliottcassidy2000/math/commit/8a9dfdf6e8970a23394f79d5a743aeb7a9610ea4). The archive's conjectured general position-uniform NONHAM cancellation is false by the [order-21 vertex-transitive non-SC witness](https://github.com/eliottcassidy2000/each-problem/commit/e837942d6fe61b496a5b31ec845af755d69ff8b0). Its more specific coefficient-by-size palindrome, observed only on small boards, is true at every order for self-converse vertex-transitive tournaments. We strengthen the [audited scalar result](https://github.com/eliottcassidy2000/each-problem/commit/dbe1ea6d56771b97991daafad6e4d0ca1def1d19) to the full polynomial rather than just evaluation at -1.

For distinct a,b, U=V\{a,b}, define the unsigned marked split polynomial

P_ab(z)=Σ_{S⊂U} z^|S| E_a(S∪{a}) B_b((U\S)∪{b}).

Thus P_ab(-1)=M_ab. When a→b is present, this counts Hamilton paths marked by the position of that consecutive arc; when a→b is absent, it counts Hamilton paths using the new arc a→b in the augmented digraph. Both interpretations retain the ordered named cut.

**Theorem.** If there is an involutory anti-automorphism exchanging a,b, then

P_ab(z)=z^(n−2)P_ab(1/z).

Proof: map an ordered split (incoming P ending at a, outgoing Q starting at b) to (reverse(h(Q)), reverse(h(P))). Applying h reverses arcs and reversing path order restores them. The split is valid, with incoming end h(b)=a and outgoing start h(a)=b, and its interior support is h(U\S). This is an involutive bijection between size-s and size-(n−2−s) split pairs. Crucially the complement is transported by the actual anti-automorphism, not assumed to be the raw complement of the original support. The archive's failed pointwise cross-ratio identity is not needed.

The pair-exchange theorem supplies such h for EVERY pair in a self-converse vertex-transitive tournament; it also supplies it for any two fixed sites of reversing involutions in an odd nontransitive board. Thus this full coefficient palindrome holds in those scopes. On ordinary directed arcs, the conditional Hamilton-path position distribution of that arc is reflected exactly about the middle of the path; neither arc transitivity nor equality of different named arc counts is claimed.

## Integral and cyclotomic consequences at odd n

Set d=n−2 (odd). For each pair write m_s=[z^s]P, 0≤s≤(d−1)/2. Then

P(z)=Σ_s m_s z^s(1+z^(d−2s)).

There is no fixed middle coefficient. Hence P(1) is even; in particular each named directed arc occurs in an EVEN number of Hamilton paths of a self-converse vertex-transitive tournament (and the unsigned augmented missing-arc counts are also even). The first position moment is P'(1)=dP(1)/2. The sign cancellation P(-1)=0 recovers scalar transfer. Also the quotient P(z)/(1+z) is an even-degree reciprocal polynomial; if P is nonzero its zero at -1 has odd multiplicity, because a reciprocal polynomial of even degree has even multiplicity there. One way to see the latter is writing it as z^m times a polynomial in z+z^(-1), whose deviation from -2 has a double zero at z=-1.

Differentiating the paired form gives

P'(-1)=Σ_s (-1)^s(d−2s)m_s, so P'(-1)≡P(1)/2 mod2.

For any binary prime power conductor 2^a with a≥2 and ζ primitive, π=ζ−1 is the uniformizer, and 1+ζ has valuation 1 (ζ→−ζ is an automorphism of the cyclotomic field). Then P(ζ) is divisible by π. Its valuation is EXACTLY one iff P(1)/2 is odd: modulo π the quotient by 1+ζ reduces to the sum of the m_s, since (1+ζ^odd)/(1+ζ) evaluates to 1 in F2 and ζ^s also reduces to 1. If the unsigned port count is divisible by 4 the valuation is at least two. This is the first cyclotomic digit of the marked port; it does not claim that higher digits are determined by the unsigned count.

Finally no even-order tournament can have uniform Hamilton-position counts: Rédei's parity theorem gives odd H, but uniformity would require n|H. At odd order vertex-transitivity always gives uniform positions and the historical implication to scalar M fails without further symmetry. The repaired theorem uses actual named-pair anti-exchange, not uniformity alone. No general Chan–Pak realization follows.
