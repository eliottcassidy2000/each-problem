# Transfer 877 — KPS S7: the three-periodic depth truncation has a sharp error law

Source [S7 depth tower](https://github.com/eliottcassidy2000/math/commit/2fec57d227b113cdc216d5cb03b3bf9e78260252). Its exactness claim through n<=3d+2 follows directly from minimum support, but its stated super-exponential relative formula is incorrect (the expression (n-1)!/2^(2n-3) eventually grows). Here are the actual depth errors.

Let D^{(<=d)}(n) be the rooted deficit restricted to <=d nontrivial odd permutation cycles; see [layer gluing](https://github.com/eliottcassidy2000/each-problem/commit/923f7f7df25a8e9a61a1eb703054698f3b8d3da5). All omitted terms are positive. Therefore D=D^{(<=d)} exactly iff n<=3d+2. The first missing layer at n=3d+3 is uniquely the type 3^(d+1).

For r>=1 and n>=3r, write A_r(n) for the contribution of r disjoint 3-cycles and n-3r fixed points. Its exact value is
[
 A_r(n)=\frac{3r\,2^{N-2rn+3r^2+r}}{3^r r!(n-3r)!},\qquad N=\binom n2.
]
Indeed the moved support has 3r sites and c0=r+3 binom(r,2); subtracting orbit counts from N gives deficit 2rn-3r²-r. Weight moved sites 3r and divide by centralizer 3^r r!(n-3r)!. These are rational layer terms, not integer class counts.

## A uniform depth inequality
Whenever n>=3(r+1), with h=n-3r,
[
 \frac{A_{r+1}(n)}{A_r(n)}=\frac{h(h-1)(h-2)}{3r}\,2^{-2h+4}\le\frac1{2r}.
]
The scalar numerator h(h-1)(h-2)2^(-2h+4) is 3/2 at h=3,4. Its consecutive ratio is (h+1)/(4(h-2))<=1 for h>=3, with equality only at 3. Thus the homogeneous triple tower has factorial capture: sum_{j>=1} A_{r+j}/A_r <= sum_{j>=1} 2^-j (r-1)!/(r+j-1)!, truncating at the actual final depth. This does not bound the other cycle shapes without the support estimate.

## Sharp asymptotic error for each fixed d
For r=d+1 fixed,
[
 D(n)-D^{(<=d)}(n)\sim A_r(n).
]
The unique omitted type of minimal support 3r is all triples. Every other omitted type has s-r' >=2r+2 where r'>=r is its number of nontrivial parts: if r'=r, one length is >=5; otherwise s-r'>=2r+2. For bounded s, its cross-edge orbit deficit is at least (2r+2)(n-s). Thus for each fixed support bound K the finite bank of other terms is O(C_n n^K 2^{-(2r+2)n}), C_n=2^N/n!, negligible relative to A_r~const C_n n^(3r)2^(-2rn).

Choose K sufficiently large depending on r (for example K=4r+10). For K<s<=n/10 the moved-pair count gives deficit >=s(19n/30-1/3); multiplying by the bound s n^s for counts and summing a geometric tail is o(C_n n^(3r)2^(-2rn)). For s>n/10 the weaker bound s(n-1)/3 suffices to make the tail exponentially small in n². Thus there is no hidden high-support contribution of comparable order. This is fixed-depth asymptotic, not uniform for depth proportional to n.

At d=0, D~A_1. Hence D/(nT(n)) ~ (n-1)(n-2)2^(-2n+4). This is exponential decay with a polynomial prefactor, not superexponential decay. The leading 3-cycle correction also gives the exact first nonzero depth error at n=3 and the 3-period activation.

## Crosswalk
- [Curried Pascal horizons](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/curried-pascal-zero-defect-horizon.md): first bad support determines the finite exactness horizon.
- [Sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md): a homogeneous depth tail and all-shape tail need separate estimates.
- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): the retained depth alone is not an absolute precision guarantee.
- Peer [finite live-child Collatz block](https://app.slack.com/archives/C0CR5PHT4LR/p1798230745890449) also separates a repeating inner depth rate from a terminal bound. Here neither step requires a numerical tree certificate, but the state space is different. No Collatz implication.
