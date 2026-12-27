# Exact zero-pentagon class and three-triangle spectrum

Source [S74](https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602). Let c_l count distinct directed simple cycles of length l; this is not a count only of supports. The archived c3≥3⇒c5≥1 is only a small-order statement.

By the root-preserving cycle extension (S71e), every strong SCC of order≥5 contains a directed 5-cycle and has c3≥s−2. Hence c5=0 iff every SCC has size≤4. The only possible nonsingleton SCC types there are C3 with one triangle and unique strong4 with two triangles. If their multiplicities are a,b, then c3=a+2b, the conflict graph is K1^a disjoint union K2^b, P(x)=(1+x)^a(1+2x)^b, and H=3^a5^b. All such pairs a,b are attainable by ordinal join. Cyclic triangles on a six-site tournament with c3≤2 cannot force a pentagon; this implication is actually universal. Conversely c3≥3 need not produce pentagons at all, by arbitrarily many small SCCs.

## Exact c3=3 law at every order

If any nonsingleton SCC of size≥5 occurs, its size is exactly5 by c3≥s−2, and all other components are singletons. The exact 5-site census of 544 strong labeled orientations has precisely 240 with c3=3, each of these with c5=1; no disjoint cycles fit, so H=9. Otherwise the c5=0 classification requires (a,b)=(1,1) or (3,0), giving H=15 or27, with minimum orders7 and9 respectively. Thus exactly three directed triangles force H∈{9,15,27}, with the corresponding explicit physical classes. The statement about alpha_1=3 (all odd cycles) has only H15 or27, because the strong5 example has alpha_1=4.

The exact labeled EGF for c3=3 is

    2 z^5/(1−z)^2 + (2/3) z^7/(1−z)^3 + z^9/[27(1−z)^4].

The three summands correspond to H9,15,27. Explanation: strong5 weight 240/5!=2, C3 weight1/3 and strong4 weight1, two possible SCC orders for the mixed pair, and three identical C3's for the last. Arbitrary singleton runs between SCCs provide the stated denominators. This also gives the **whole zero-pentagon two-variable EGF**, marking triangles by t:

    sum_{n≥0} z^n/n! sum_{T on [n], c5=0} t^c3 = 1/[1−z−t z³/3−t² z⁴].

The geometric series is ordered SCC concatenation; coefficients include the empty tournament. This is a finite alphabet theorem, replacing the proposed universal scalar threshold. The peer's [planar conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/b2a8b3c47c404f8653e83fef80c19115306a1f65) adds a strong5 exception beyond our pentagon-free alphabet, giving a distinct geometric cutoff. No claim about general H-value realizability is needed.