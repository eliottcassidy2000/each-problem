# Marked physical source shells from the uniform inverse-tree bank

Extends the [two-price prefix-free stopping construction](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686), the [43/50 uniform ancestor certificate](https://github.com/eliottcassidy2000/each-problem/commit/12e66e8c84e68049fe3a030f24e72d6cd38216ad) and the [sharp terminal-mark novel-root gain bank](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4). This adds a literal relative-height shell AND arbitrary terminal ternary marks to the many-source theorem, rather than merely counting sources somewhere below R u.

Write s=43/50. Fix b≥1, L=2·3^b and a nonempty subset S of units mod3^b. For every positive odd unit u, and every R with R/2^(L+2) sufficiently large, the interval

    [R u / 2^(L+1), R u)

contains at least

    c |S| (R / 2^(L+2))^s

distinct positive odd unit ancestors of u whose residues lie in S. Each has a path of O(log R) shortcut steps to u, with absolute implied constant; both the number of odd steps and the total shortcut length are controlled. The power-of-two mark price here is explicit, not claimed optimal.

## 1. The stopped leaves are disjoint inverse subtrees

Use the uniform certificate with budget R0'=R/2^(L+2). The construction begins with a nonperiodic unit predecessor of u; its stopped leaves are a prefix-free family of paths, all ending at w<R0' u. There are at least c (R0')^s leaves. All finite-delay edges in the bank are ≤18, and the initial off-cycle predecessor has delay≤6. The uniform depth bound is O(log R0'). Because the accelerated forward map is deterministic and the root of this bank is nonperiodic, extensions of two different stopped paths cannot meet at an actual integer: equal endpoints at differing lengths would force a repeated target, while equal lengths force identical paths. Prefix-freeness also prevents one stopped path being an initial segment of another.

## 2. Steering one final inverse delay into a specified marked shell

Set Y=R u. For any chosen z∈S and any stopped leaf w, solve

    2^a w ≡ 1+3z (mod 3^(b+1)).

Both sides are units, and 2 generates the units modulo every power of 3. Hence there is exactly one residue a modulo L=2·3^b solving this congruence. Choose a in [1,L]. The source f_a(w)=(2^a w−1)/3 is an actual positive odd unit in the prescribed residue z mod3^b; it is below Y/12 by the initial budget. Every delay a+jL, j≥0, preserves that same mark. Choose the greatest j with w'=f_(a+jL)(w)<Y. Then

    f_(a+(j+1)L)(w) = 2^L w' + (2^L−1)/3 ≥ Y,

so w' ≥ Y/2^L−1/3 ≥ Y/2^(L+1) in the stated range. Thus each stopped leaf produces exactly one selected source in the required shell for every requested z. Distinct marks are disjoint, and distinct stopped paths remain disjoint after one edge by the previous paragraph. This proves the count with a linear |S| factor.

The total shortcut length is also logarithmic in R. In the finite-delay bank every legal positive odd predecessor (2^a v−1)/3 is ≥v/3, so the stopped leaf is ≥u·3^(-O(log R)). Its chosen final exponent satisfies 2^(a+jL)w<3Y+1, giving a+jL=O(log R) as well. This is not merely a bound in accelerated odd steps.

## 3. Consequences and limits

One may take b growing slowly: if 2·3^b≤c_0 log_2 R for any fixed c_0<1, the estimate is a positive power of R even after paying for the terminal mark; the bound is uniform in R,b,S under its stated budget. For fixed b, every unit residue appears with the same polynomial lower order in every multiplicative shell of the specified width.

For the marked fresh-merger population x=6m+3 in [X,2X], the smaller unit source u may be chosen from the compact-carry bank with gains in [16t,32t]. In the physical range t≤X^(γ0−η), u is comparable to x/t: the inverse endpoint is its affine multiplier of the side-entry root minus a uniformly bounded compact carry. Take Y=x and R=x/u. The theorem gives ≫ |S| (t/2^(L+2))^s smaller odd visitors to y=T(x), in the marked shell [x/2^(L+1),x), each avoiding x by novelty and taking O(log t) shortcut steps. The number of such x remains ≫ X/t². They are distinct source labels, not additional immediate incoming edges at y. This does not prove global convergence, nor that every root has this marked merger property.
