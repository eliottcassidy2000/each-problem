# S25f: exact all-degree tanh transform of signed Hamilton polynomials
Source [S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7). Archival open questions: all-degree W/OCF recursion, n7 constant term, Paley p=11, and whether the even Pfaffian is determined by triangle/pentagon counts. All four receive exact answers below (not a proof of a Paley Hamilton extremum).

Let S=A−A^T be the skew sign matrix of a tournament. Define W_T(r)=Σ_{permutations P} ∏_{consecutive edges ij of P}(r+S_ij). All powers below use this literal unnormalized definition.

## The universal transform
Work in the squarefree commutative rational algebra R=Q[x_i]/(x_i²); write x_B=∏_{i∈B}x_i, X=diag(x_i), and 1 for the all-ones vector. For a matrix C, G_C=1^T(I−XC)^(-1)X1 generates weighted vertex-distinct directed paths: expanding the geometric series automatically kills repeated sites. Thus for J=G_S,
 Σ_{B≠∅} W_(T[B])(r)x_B = G_(S+r11^T)=J/(1−rJ)
by the rank-one resolvent identity. The diagonal of C is immaterial in this ring. Alternatively partition the chosen signed edges of a permutation into consecutive runs; each run contributes its own J coefficient, while the unchosen inter-run edges contribute r, so the same geometric series follows combinatorially.

Write H(x)=1+Σ_{B≠∅}H(T[B])x_B. The determinant lemma gives
 H(x)=det(I−XA+X11^T)/det(I−XA)=det(I+X+XA^T)/det(I−XA).
In the log determinants, every closed walk with a repeated vertex dies; the only surviving loops from I are singletons. Transposing reverses all named simple cycles bijectively. Each directed odd cycle of length ≥3 therefore contributes twice to the logarithm; even cycles cancel. Consequently
 log H(x)=Σ_i x_i + 2 Σ_{C directed odd cycle, |C|≥3} x_(V(C)).
At r=1 each directed path contributes 2^(|B|−1), all other paths zero. Thus J/(1−J)=(H(2x)−1)/2, and J=(H(2x)−1)/(H(2x)+1)=tanh L, where
 L=Σ_i x_i + Σ_{C directed odd cycle, |C|≥3} 2^|C| x_(V(C)).
This proves the exact formula W_T(r)=[x_V] tanh(L)/(1−r tanh(L)).

Equivalently, for a packing P of disjoint directed odd cycles let s(P)=total covered size, k(P)=number of cycles, and q(P)=n−s(P)+k(P) (each uncovered site is a singleton component). Put h_r(z)=tanh z/(1−r tanh z). Then
 W_T(r)=Σ_P 2^s q! [z^q] h_r(z).
The empty packing is included. This follows because L^q counts every ordering of the q marked components exactly q! times. For r=1, h_1=(e^(2z)−1)/2, recovering H=Σ_P 2^k (odd-cycle formula). At r=0 the weights are signed tangent numbers. Even n has odd powers only; odd n even powers only (also direct reversal).

Crucial exact compression: let B_q(T)=Σ_{P:q(P)=q} 2^s. The polynomial q![z^q]h_r has degree q−1 with leading coefficient q!. Hence the B_q ledger can be recovered successively from W by triangular subtraction. W is equivalent to this WEIGHTED DEFECT profile, not to the whole two-variable cycle packing inventory. There are only floor((n+1)/2) possible q values of the required parity. Aggregate counts at different s,k but the same s−k are mixed at powers of two. This is the precise all-order recursion the source's informal Hopf description was seeking.

## n=5 and n=7 formulas
Write c_l for directed l-cycle counts, and d for unordered disjoint directed-triangle pairs. Direct coefficient expansion yields
 W5=120r^4+(-120+48c3)r²+16(1−c3+2c5).
The source's constant-term expression was missing the factor 16 under this literal normalization.
For seven vertices:
 W7=5040r^6+(-8400+960c3)r^4+
       (3696−960c3+192c5+384d)r²+
       (−272+128c3−64c5+128c7−128d).
Thus the full W7 is equivalent to (c3,c5+2d,c7). The complete 456-class census was obtained by vertex extension and full orbit marking, then direct enumeration of all 5040 permutations per class and rooted simple odd cycles. Every one passed all four coefficients, and there are 156 distinct weighted defect profiles. A concrete strong collision:
 A=[64,97,3,71,15,29,52], B=[64,33,67,71,15,29,50] (row masks, bits are outgoing neighbors).
 They have (c3,c5,c7,d)=(10,18,6,5) and (10,20,6,4). Both H=89 and W=5040r^6+1200r^4−528r²−16. Directed spanning cycles respectively [0,6,2,1,5,4,3] and [0,6,1,5,4,3,2]. Hence even the whole W does not recover the full odd-cycle packing ledger. This is exact and independent of spectral heuristics.

## Paley and Pfaffian corrections
The forward-edge histogram DP (extend a subset path by one vertex, increasing f iff that arc is directed) independently gives:
- Paley p=3: W=6r²+6.
- Paley p=7: W=5040r^6+5040r^4+1008r²+1008. Thus W/7! has coefficients 1,1,1/5,1/5 descending. The archive's stated normalized vector is inconsistent with W(1)=64·189.
- Paley p=11: W=39916800r^10+39916800r^8+13305600r^6+3168000r^4+591360r²+478720 (W(1)=1024·95095).
The nontrivial adjacency spectrum of Paley at p≡3 mod4 is (-1±i sqrt(p))/2, not real. Neither reciprocity nor spectral degeneracy implies Hamilton maximality by itself.

For even size6 the statement that |Pf|≤n−1 fails: [52,17,2,7,12,30] has |Pf(S)|=9. Exhaustive 32768 labeled boards give absolute values 1,3,5,7,9. Triangle and pentagon counts do not determine Pf even among strong boards: [40,1,3,6,15,30] and [34,8,3,5,15,30] both (c3,c5)=(5,4), but |Pf|=3 and 5. Verified strong by reachability in both orientations. Pf recursively expanding first row independently confirms these numbers. In particular determinant is 9 vs25. The separate Pfaffian read is more than triangle/pentagon counts.

## Reproducible small-certificate replay
For each board enumerate permutations p, multiply factors (r+S[p_i,p_(i+1)]) by elementary coefficient convolution, and add the polynomials. Enumerate directed odd cycles by selecting smallest vertex as root and recursively extending a simple directed path using only vertices larger than the root until its last vertex returns to the root. Keep each odd cycle's support mask, then enumerate unordered disjoint triple pairs. At n7 the displayed collision and W coefficients verify directly. At n6 use Pf(empty)=1 and Pf(V)=Σ_{j=2}^n (-1)^j S_(1,j) Pf(V\{1,j}) with vertices in ascending order. For Paley p=11, the histogram DP gives counts f=0..10 equal
[95095,635360,2241195,4849680,7762590,8748960,7762590,4849680,2241195,635360,95095];
convert each bin to (r+1)^f(r−1)^(10−f).

Three sampled roots: [S44 relative surplus audit](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) distinguishes actual boundary constraints from an aggregate rank (no claim of unrevised homology results); [S256 Gauss-sum index vs floor](https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac) cautions against using a spectral symmetry as an extremal proof; [S5 Pascal boundary and leaf sections](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) separates a scalar mixture from the physical address register. Peer bridge: [Klein's forest rank/Segre boundary](https://github.com/eliottcassidy2000/each-problem/commit/901cb68a8901b2467e2f3298786ff1887a297f36) retains named support; the rational tanh transform explicitly identifies what the full one-variable specialization forgets. No Chan–Pak proof.

## Normalization clarification from S25g (next chronological session)
The archive's S25g [explicit half-sign convention](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) defines W_half(r)=2^{-(n-1)}W_full(2r), with s_e=±1/2. Thus its n=5 constant expression and p=7 normalized vector are CORRECT in that convention. Our literal full-sign computations are unchanged; the apparent discrepancy was a change of normalization, not a mathematical error in those archived coefficients. The imaginary unit in the Paley adjacency eigenvalues is an independent correction. See transfer 365 for the exact general position-pattern formulas and dyadic signed-path leading bit.
