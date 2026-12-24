# S261: all marked domination jets from parity of untouched components

Status: elementary proof for arbitrary finite simple graphs, with 33,867 exact marked checks. The archive's tournament defect inequality is accepted; this extends the domination side's compressed information.

Source [S261](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S261.md), [positive even-component expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EXTENSION4.md). It proves d(G)=Σ_W 2^κ(W) over induced sets W whose components are all even. That scalar exact count does not retain which vertices are selected.

## Theorem (named polynomial and positive jet)
For independent variables x_v let D_G(x)=Σ_{S dominating} ∏_{v∈S} x_v. Then
    D_G(x)=Σ_{W⊆V} ∏_{C component of G[W]} (∏_{v∈C}x_v + (−1)^|C|).
In particular for a marked set R let d_R count dominating sets containing R. For each W⊇R call a component untouched if it misses R, and let c₀(W,R) count such components. Then
    d_R = Σ_{W⊇R : every untouched component even} 2^c₀(W,R).
There is NO restriction on the size of any touched component. A touched component contributes exactly one even if it meets many marks. Thus modulo 2^k only W with fewer than k untouched components need be retained. At k=1,
    d_R ≡ # {W⊇R: R meets every component of G[W]} (mod 2).
For one marked vertex this is the parity of all connected induced vertex sets containing that vertex, including the singleton. For R=∅ this recovers the oddness and full even-component formula. All of these are named component rules rather than a restriction based on total |W| parity.

Proof: weighted inclusion–exclusion over undominated vertices X gives
    D_G(x)=Σ_X (−1)^|X| ∏_{v outside N[X]} (1+x_v).
Expand the product via selected Y disjoint from X and with no edge between X and Y. Group by W=X∪Y. Each connected component of G[W] must be assigned entirely to X or Y, giving the named component factor. Substitute x_v=1+t_v. For any C the polynomial becomes
    ∏_(v∈C)(1+t_v)+(−1)^|C|.
The constant is 2 for even C and zero for odd C; every nonconstant squarefree monomial in C has coefficient 1. On the left the coefficient of ∏_(v∈R)t_v is precisely d_R. On the right, W must contain R, touched components contribute 1, untouched even components 2, and untouched odd components zero. This proves the formula and its 2-adic filtration.

The univariate specialization D_G(1+t) has an analogous positive formula:
    [t^j]D_G(1+t)=Σ_W [t^j] ∏_C ((1+t)^|C|+(−1)^|C|).
Only W with at most j odd components contribute. The first nonzero coefficient for a given W is at degree the number of odd components, with coefficient 2^(#even components) times the product of the odd component sizes. The exact factorial moment of the uniform dominating-set size is j! times this coefficient divided by d_∅. This gives a filtration by number of odd components, independent of the 2-adic untouched-component filtration.

## Named Walsh sign rule
For a sign mask R evaluate x_v=−1 on R and +1 elsewhere. This is the Walsh transform Σ_{S dominating}(−1)^|S∩R|. The component formula gives
    D_G(±1)=Σ_{W: |C\R| even for every component C of G[W]} (−1)^|W| 2^κ(W).
Indeed signs in a factor agree iff |C\R| is even; when so the factor is 2(−1)^|C|. Thus modulo 2^k terms with ≥k components vanish. The literal R controls which components may survive; a count of mark sizes alone is not enough. The full named transform reconstructs the indicator of dominating sets by Boolean Fourier inversion, but low-order reads need not do so.

## Verification
All simple labelled graphs on 0,...,5 vertices, every mark R: enumerate dominating S by closed-neighborhood union; compare d_R directly to the sum over W containing R using the induced components. 33,867 pairs, zero failures. No assertion of a new tournament path injection for odd marked components. The scalar inequality S261 only glues even A-to-B paths; a touched odd singleton already defeats naive use of that argument.

## Random archive lenses and peer comparison
- [S178 exact arrows and vertex observation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S178.md): the observed vertices determine which information can remain recoverable. Here a mark repairs an odd component's canceled constant.
- [S185 larger-component return escapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S185.md): preserving a physical component can allow a move hidden by a small-state count. Here the selection of components, not merely their cardinal total, is what moves the positivity threshold.
- [S195 rooted recursive interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/rooted-interfaces/PROOF.md): a named root provides the additional coordinate needed for composition. The marked jet supplies every rooted domination selection count.
- Peer [Heraclitus's conditioned low-bit register](https://github.com/eliottcassidy2000/each-problem/commit/ff9162b6576d7108624bb07b2c8daebb2d742771): conditional low-bit observations retain a joint coarse and fine register. Here arbitrary fixed named marks have exact mod-2^k component budgets; no independence or Collatz orbit conclusion transfers.

Next: find a marked OCF comparison in which odd components containing named vertices are routed through distinct apices. It requires actual path choices and endpoint signs, not just the scalar formula. Chan–Pak remains open.
