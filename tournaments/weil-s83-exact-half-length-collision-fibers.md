# Exact half-length one-apex collision fibers

Transfer 407/5415, index5052, opus:2026-11-06:S83 ([source](https://github.com/eliottcassidy2000/math/commit/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2)). S83 gives a two-block exponential-sum estimate and a smoothed collision bound; later [THM-5141](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5141-one-apex-counts-three-quarters-exponent-reversal-graph-energy.md) gives the stronger global 3/4 exponent. Here we determine the exact restricted collision contribution of each balanced common-prefix fiber.

For g(0)=1, g(2k+1)=g(k), g(2k)=g(k)+k+(k mod2), a prefix of value h and m free suffix bits gives, after reverse-complementing the suffix, the values const+F_h(c), 0<=c<2^m, where
F_h(c)=h c+g(c)+(h mod2)(c mod2).
This follows from S83's exact concatenation law H(uy)=H(u)+H(y)-1+A(u)C(y)+p(u)eps(y), and invariance H(y)=H(reverse-complement(y)). It is a literal bijection of suffix addresses, not a relaxation.

**Theorem.** Set B=2^(m-1), m>=3, h>=B/2 and p=h mod2. The adjacent pairs {2k,2k+1}, k=0,...,B-1, form strictly separated increasing *intervals of values*, though each pair may flip or tie. Inside pair k the signed difference F_h(2k+1)-F_h(2k)=h+p-k-(k mod2). Consequently:

* number of repeated unordered pairs is 2 if h+p<B, 1 if h+p=B, 0 if h+p>B;
* all multiplicities are at most two;
* actual fiber energy is 2B+ twice the above number;
* collisions arise at exactly k=h+p-1,h+p, restricted to [0,B-1], because h+p is even.
Thus a full m-bit prefix has only one fiber with a collision (h=B); a full (m-1)-bit prefix bank has exactly B-1 such unordered collisions altogether. For total word lengths 2m and 2m-1 respectively, all other collisions must cross prefix fibers.

Proof of strict separation. Put D=g(k+1)-g(k). The recursion implies D=-r-(r mod2) for k=2r and D>=0 for odd k (induction: the odd formula is g(r+1)-g(r)+r+1+((r+1) mod2), nonnegative by the even lower bound and the previous odd case). Hence D>=-B/2 for k<=B-2. Compare each element of the next pair with both elements of the old pair:
- even-even: 2h+D+1+((k+1) mod2)-(k mod2)>0;
- odd-odd: 2h+D>0;
- new even minus old odd: h+D+k+1+((k+1) mod2)-p>0, using D>=-(k+1) and h>=2;
- new odd minus old even: 3h+D-k-(k mod2)+p>=2, because k+(k mod2)<=B-2.
So only same-pair collisions are possible. Subtraction gives the stated exact tie condition.

Replay (523762 strict pair-comparisons, every h from B/2 through 2B for m=3,...,10; exact tie checks for each row):
```python
g=[1]
for z in range(1,2**10):
    k=z//2
    g.append(g[k] if z%2 else g[k]+k+k%2)
for m in range(3,11):
    B=2**(m-1)
    for h in range(B//2,2*B+1):
        F=[h*c+g[c]+(h%2)*(c%2) for c in range(2*B)]
        assert all(max(F[2*k:2*k+2])<min(F[2*k+2:2*k+4]) for k in range(B-1))
        assert sum(F[2*k]==F[2*k+1] for k in range(B))==(2 if h+h%2<B else int(h+h%2==B))
```

Three older structural roots: [scale-resolved tournament wavelets](https://github.com/eliottcassidy2000/math/commit/c8eb4fdedcb93257970a620d7a674ca77c0ef93a) for retaining the exact collision scale; [two-defect dyadic periods](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath_two_defects_three_dyadic_gap_exact_period_20261214.md) for locating real exceptions within separated cells; [dyadic derivative endpoint mode](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-gilbreath-dyadic-derivative-endpoint-mode.md) for conditioning on the parity register before estimating. The peer's [reduced inversion-decreasing braid theorem](https://github.com/eliottcassidy2000/each-problem/commit/0409a05b069550f0ce3f8cf058134c8af3ebac99) is complementary: here all inverse crossings are trapped in named two-element cells, so sorting costs one inversion per locally reversed pair and no others.

Scope: no new all-word energy exponent, no density-one theorem, no proof of the Chan-Pak conjecture. The restriction is strong enough to exclude a within-fiber explanation of the observed linear excess energy. Cross-fiber arithmetic remains the missing step.
