# Permutohedral cells, exact opposing blocker denominator and strict-source mass (Oracle S521o)

Source [S521o](https://github.com/eliottcassidy2000/math/commit/ed680d1cac49999ca588dbe16e7e71f30bbf87e3). The order skeleton and loneliness walls are distinct; the source's midpoint scans cannot settle actual cell feasibility. This gives a sharp finite metric observer.

Let n≥3, m=n−1 distinct positive speeds v_i, B=max v_i, fixed observer0. On each open affine braid chamber the fractional positions have fixed floors and cyclic order. Only its immediate successor i and predecessor j matter: x_min=v_i t−k, x_max=v_j t−l. The observer-safe subset in that chamber is the single interval cut by
 t≥(k+1/n)/v_i,   t≤(l+1−1/n)/v_j.
No other coordinates need be queried. In particular midpoint failure is irrelevant to whether the interval has a source.

## Exact pair-sum best-time compiler

Define L(t)=min_i ||v_i t|| and M=max_t L(t). It is positive for every finite bank (near zero all speeds have nonzero fractional position), continuous and piecewise linear. Every local maximum has an increasing and a decreasing active linear branch: if all active slopes had same strictly nonzero sign, sufficiently short motion in that sign direction would increase the minimum. The only additional case is a distance cusp at 1/2, where a single speed can supply both branches. Consequently for some i,j (possibly equal)
  v_i t = k+M,  v_j t = l−M
 at a global maximizer, hence t=(k+l)/(v_i+v_j). Thus every global value is found by checking rational times a/(v_i+v_j), 0≤a<v_i+v_j, for all unordered pairs allowing repetitions. This finite exact bank suffices for every threshold, not just 1/n, and every time denominator is at most 2B (for M<1/2, at most 2B−1 since speeds distinct). If q is the reduced denominator of a best time, then q divides v_i+v_j; M=A/q with integer A. This is a bound on the actual metric extremum, not on arbitrary braid-cell centers.

## Tight source arithmetic and a uniform positive gap price

If M=1/n and n≥3, the active opposite speeds are distinct, the denominator q must be ns for some positive s (because n|q), and q|v_i+v_j. At t=p/(ns), reduced, we have
 v_i p≡s mod ns, v_j p≡−s mod ns.
Therefore s|v_i,v_j and their quotients are units mod n, summing to 0 mod n. This is the exact necessary two-boundary receipt for a tight witness: the endpoints are named; the denominator cofactor is tied to their common divisibility. It is consistent with [the one-hole cofactor obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/b3c432b5adccc0ef3ec326771811debd86937449), which is instead about the **first safe denominator** and is not necessarily tight.

If M>1/n, rationality and q≤2B−1 give
 δ=M−1/n≥1/[n(2B−1)]
 except at M=1/2, where δ=(n−2)/(2n) already satisfies this bound. Each distance function is B-Lipschitz on the circle (and so is its minimum), so the entire circular interval of radius δ/B around a maximizing time is safe, strictly safe except maybe endpoints. Its normalized strict-safe measure is at least
 2/[n B(2B−1)].
This proves an explicit polynomial separation between a truly open witness and a tight/wall-only bank of bounded height. It does not assert all banks have M>1/n; the initial bank is tight. One can also use a common denominator grid with spacing less than twice this radius to hit every open bank of height B; checking tight times needs the separate rational pair-sum bank.

Three archive connections: [exact first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [marked endpoint charge](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [actual first-shell theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/91ecfec5968698d974f3e8e9b6b0be812a823421) and [two-hole interval compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/e5d781c4994620be830fa8c3ce57ff4b039986d1) make related named endpoint distinctions. The new statement describes finite metric witnesses and separation, not an unrestricted Lonely Runner bound M≥1/n.
