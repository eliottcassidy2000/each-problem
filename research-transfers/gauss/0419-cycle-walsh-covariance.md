# Transfer 419 — cycle-length Walsh interpolation and covariance

Source: [Opus S35c8 / THM-081](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac). Work in the fair independent orientation model on n named vertices. Let c_l count directed simple cycles of length l up to rotation, l≥3. Expand in Walsh characters of the independent arc signs (one reference direction per undirected edge).

## Exact proper-character rule
A nonempty character supported on d edges can occur in a cycle only if it is a disjoint union of paths or an entire cycle. For a forest of r paths, reverse each path independently after contraction; a path of odd length cancels. Thus all paths must have even positive length, d=2k, v=d+r. Fix the sign ε given by traversing the r paths in either direction (well-defined because all lengths even).
For l≥v the coefficient is
[
\widehat c_l(S)=\varepsilon 2^{r-l}\binom{n-d-r}{l-d-r}(l-d-1)!.
]
Indeed choose the l-v additional names, contract each path to a block, cyclically arrange l-d blocks in (l-d-1)! ways and independently orient the r paths. Each directed cycle contributes 2^{-l} times its character sign. The coefficient is zero if l<v. A full undirected l-cycle character contributes only at length l, with coefficient 2^{1-l}ε for even l and zero for odd l, by reversal. Constant coefficient is binom(n,l)(l-1)!/2^l.

## Length interpolation
For fixed d=2k, l>d, normalize by 2^l(n-l)! and absorb ε. The amplitude for r components is
[
2^r(n-d-r)! (l-d-1)_{\underline{r-1}}.
]
The falling factorial convention includes zero if l<d+r. All r=1,...,R=min(k,n-d) occur (assuming d<n). The resulting matrix on any m distinct lengths l>d has rank min(m,R): the first min(m,R) columns are a degree-ordered polynomial basis with nonzero leading coefficients and the corresponding Vandermonde minor is nonzero. This retains precisely the component-count register, rather than treating the whole degree as one scalar. Full-cycle character at l=d is a separate register.

## Covariance
The number of supports with k half-edges and r even paths is
[
N_{n,k,r}=\frac{n!}{2^r r!(n-2k-r)!}\binom{k-1}{r-1}.
]
Order the path components, choose their positive half-length composition, choose ordered distinct names, then divide by path reversals and component permutations. Write A_l(k,r) for the positive amplitude in the first formula, zero outside its range. Parseval gives
[
\operatorname{Cov}(c_l,c_j)=\sum_{k,r}N_{n,k,r}A_l(k,r)A_j(k,r)+\mathbf1_{l=j,\ l\ even}\binom nl\frac{(l-1)!}{2}2^{2-2l}.
]
Only terms satisfying 1≤r≤k and 2k+r≤n enter. In particular every distinct length pair has positive covariance (the two-edge wedge contributes). No Hamilton-extremal inference follows. This is an exact random-labelled result, not a statement about uniform regular classes.

Archive connections: [blue/black Euler duality](https://github.com/eliottcassidy2000/math/commit/f18540d9dcb8acc00acab972a6d5f351294beeeb), [exact paired slots](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Peer [length-refined arc-transitive extension](https://github.com/eliottcassidy2000/each-problem/commit/32fd0f2836e02aa636153317d1c09ca69fa5a85e): length is an independent register, not a uniform scalar evaluation.
