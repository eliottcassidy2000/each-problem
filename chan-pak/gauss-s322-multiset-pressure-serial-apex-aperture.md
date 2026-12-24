# S322: multiset rather than word pressure in the serial one-apex aperture

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md) gives an O(X^(199/200)) upper bound for the absolute output set of a two-module selective grammar whose inputs are arbitrary ordinal words of one-apex SCCs. The fixed quotient sees only products of slot values, so the ordered-word estimate can be replaced by an Euler product over multisets, giving an exponent essentially the same as a single one-apex input.

## Native count and letter cost

The physical selective quotients have output
T(U,V)=A(U)Q_V(2)−H(U)H(V),
A(U)=−3H(U)+6Q_U(2)+cQ_U(3), c∈{2,6}.
The source proves T(U,V)≥2Q_U(3)Q_V(2). Both input modules may be arbitrary nonempty ordinal concatenations of singleton letters and active one-apex cores. An active core over r≥2 chain sites is specified by a binary cut word beginning 1 and ending 0. There are at most 2^(r−2) candidate letters, and its extreme inversion forces
Q_C(t)≥t(t+1)^(r−2) for t≥2.
In particular Q_C(2)≥(2/9)3^r and Q_C(3)≥(3/16)4^r. This is the archived positive odd-cycle packing term; no arbitrary polynomial letter is declared physically realizable.

The crucial observation is that although the ordinary constructed tournament has an ordered SCC chain, the particular output scalar sees the U chain only through the coordinatewise products (H,Q2,Q3), and the V chain only through (H,Q2). Therefore every ordering of the SAME multiset of actual candidate letters yields exactly the same output, even though the graphs/marked continuations may be distinct. It suffices to count multisets, not words.

## Euler-product bound

Let L_t(s)=Σ_C Q_C(t)^(-s) over singleton and the candidate active words (duplicates permitted, as an upper bound). Put α=log_3 2. The source's extreme inversion lower bound gives, for s>α,
L_2(s)≤2^(-s)+(9/2)^s/4 Σ_(r≥2)(2/3^s)^r.
Likewise L_3(s)≤3^(-s)+(16/3)^s/4 Σ_(r≥2)(2/4^s)^r.
Thus on α<s≤1, L_2(s)=O(1/(s−α)) while L_3(s)=O(1) uniformly, since 2/4^α<1.

Define the unrestricted multiset sums
Z_t(s)=∏_C (1−Q_C(t)^(-s))^(-1).
They converge for each s>α. This uses only summability of individual letter weights, NOT the much stronger ordered-geometric condition L_t(s)<1. In fact on that interval, every factor weight is ≤2^(−α)<1, so −log(1−x)≤x/(1−2^(−α)). Hence log Z_2(s)=O(1/(s−α)) and log Z_3(s)=O(1).

For each pair of multisets with T(U,V)≤X, its product cost Q_U(3)Q_V(2)≤X/2. Bounding its indicator by (X/(2Q_U(3)Q_V(2)))^s and summing gives the number of distinct scalar outputs
A(X) ≤ (X/2)^s Z_3(s)Z_2(s) ≤ X^s exp(O(1/(s−α))).
Choose s=α+1/sqrt(log X) for sufficiently large X. We obtain
**A(X)≤X^α exp(O(sqrt(log X)))=X^(log_3 2+o(1)).**
This strictly improves the archived exponent 199/200, even with arbitrarily many serial one-apex cores. The exponent is an upper bound, not a claimed asymptotic or matching lower bound. In particular the allowed family remains far too sparse to cover all odd or prime targets despite its independent modular coverage results.

## General order-forgetting criterion

The same proof applies to any count grammar whose physical serial words project to commutative products of a finite tuple of positive responses. If output exceeds a fixed positive multiple of the product of a chosen cost in each input bank, and the cost Dirichlet sums have finite abscissa β, replacement by multiset Euler products gives output count O_ε(X^(β+ε)) (taking the maximum abscissa across the banks). If log Euler product near β grows as O((s−β)^−u), optimizing gives exp(O((log X)^(u/(u+1)))) above X^β. This says nothing when the physical scalar or port state retains the order of the letters. It provides a reason to seek genuinely interleaved contexts rather than unlimited ordinal reuse.

## Cross-index
- [S128 field-module versus word-order quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S128.md): compress only where the target functional really is commutative.
- [S154 sparse adaptive closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S154.md): repeated native moves may still have a small absolute image.
- [S234 fixed-total component grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S234.md): distinguish numbers of ordered graphs from their distinct products.
- [Shannon's cut-switching orbit](https://github.com/eliottcassidy2000/each-problem/commit/5ab2f0e1cb566b6398e88b3817048946f35a7b2b) uses a smaller exact scalar averaging carrier; here order can be discarded for the specific product functional but never for the actual marked graph. No claim of global Chan–Pak completeness or obstruction outside these commutative serial contexts.
