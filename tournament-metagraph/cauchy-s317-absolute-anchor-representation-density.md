# S317 extension: exact asymptotic mass of fixed-terminal absolute anchors

Source: [S317 exact anchor atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/TERMINAL_ATLAS.md), with [exact inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/EXACT_INVERSE.md). Related archive roots: S244 two-index representation mass; S231 canonical address collisions; S273 prefix orbit tilt. Weil's S28–30 fixed-template renewal prefactor is a contrasting instance where the retained shape affects the mass rather than just the scale.

## Theorem
Fix any physical terminal (h,E,s,c) with E>0, h>0, and write A=E+h. Let F(B)=c+AB−hK(B)−s(B mod 2), B≥1, with K(2B)=K(B), K(2B+1)=K(B)+B+(B mod 2), K(0)=0. Then
```
# { B≥1 : F(B)≤N } = (N/h) log(1+h/E) + O_terminal(sqrt(N+1)).
```
This counts prefixes with multiplicity. If the terminal passes the original reachability guard, every such positive prefix gives a strong tournament. The scalar upper density of distinct odd targets in any finite atlas is at most min(1, 2 sum_t log(1+h_t/E_t)/h_t); if that sum is below 1/2, NO finite atlas of those terminals can cover all odd integers. Repeated outputs only strengthen this bound.

## Proof
Write the binary digits b_j of B from the least significant end, extending by zeros. Iterating the recurrence gives
```
K(B) = sum_{j>=0} b_j floor(B/2^(j+1)) + sum_{j>=0} b_j b_(j+1).
```
Let v(B)=sum_{j>=0} b_j/2^(j+1) be the base-2 radical inverse. Since each floor differs from its argument by less than 1, K(B)=B v(B)+O(log(B+2)). This is the precise marked bit-reversal deformation; unlike an unmarked digit count it preserves the reversed slope.

Both exact and approximate threshold searches may be restricted to B=O_terminal(N+1): K(B)≤B by the source induction and c≥s; A−h v(B)≥E. Fix M=2^m comparable to sqrt(N+1) and use Y=B mod M. Its reversed fraction r_Y=reverse_m(Y)/M is one of 0,1/M,...,(M−1)/M, each exactly once. Then |v(B)−r_Y|<1/M, so uniformly on the search range,
```
|F(B)−B(A−h r_Y)| ≤ O_terminal(N/M+log(N+2)).
```
Within each residue class Y the surrogate is strictly increasing with slope at least E. Replacing its inequality by F(B)≤N can change only O_terminal(1+(N/M+log(N+2))/M) integers of that residue class (bound a thin band of width O((N/M+log N)/E) on the B-axis and count the progression). Summing all M residues gives O_terminal(M+N/M+log(N+2))=O_terminal(sqrt(N+1)). No monotonicity of the true F within a class is needed.

The surrogate prefix count equals
```
(N/M) sum_{j=0}^{M-1} 1/(A−h j/M) + O(M).
```
This finite Riemann sum, since the integrand is smooth with bounded derivative for E>0, differs from N times its integral by O_terminal(N/M). Integrating gives (1/h) log(A/E). The union bound over atlas terminals gives the odd-target density statement because there are N/2+O(1) odds.

## Exact triple corridor consequence
S317 exhibits three strong terminal suffixes with identical h=9,E=245,s=0 and c=91,93,95. Consequently their **entire** three-terminal atlas has upper odd-target density
```
(2/3) log(254/245) ≈ 0.0240507043159.
```
This rules out covering more than about 2.41% of the positive odds with the corridor, regardless of how its prefixes are searched. The result quantifies the absolute-anchor shortage even though every prefix produces a consecutive odd triple. It does not assert that this upper density is attained.

For c=91, exact counts through N=10^4,10^5,10^6,10^7 were respectively 39,400,4008,40084, by literal recurrence over all B≤floor(N/245). The asymptotic main terms are 40.0845,400.8451,4008.4507,40084.5072. Reproduce with K array: K[0]=0; for B≥1 put x=B//2; K[B]=K[x]+(B%2)*(x+x%2); count the threshold F(B)≤N.

**Scope:** fixed terminal atlas, not the changing-reservoir construction or unrestricted Chan–Pak. The next question is whether structurally distinct terminals with large h/E can reach aggregate representation capacity ≥1/2 while controlling cross-terminal collisions.
