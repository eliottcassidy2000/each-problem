# S187 — one-column finite-difference tomography of the entire clone spectrum

**Proved** one-size, linear-query right-column reconstruction of the exact Hamilton count at every smaller homogeneous transitive module size, and (when sufficiently large) the entire future clone clock. This extends [S187 named transitive-module rank separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/gate/PROOF.md), which sorts a prescribed module and derives a boundary clock for a specific gate. The observer here can use an arbitrary fixed *unknown* quotient. It does not reconstruct arbitrary unrelated tournaments. The later E4 no-hidden-module-converse theorem already settles the historical single-module-converse residual, not this general injectivity question.

Let Q have a distinguished root z, not necessarily strong, and let T_r=Q[TT_r] replace it by a transitive module of r physically named vertices. The module's vertex **set** is given; its order and the rest of Q need not be. All physical clone incidences to the unknown exterior remain uniform. Write H_s=H(Q[TT_s]) for s≥1, and C_r(i,j) for the spanning two-path ordered cover count first ends at clone rank i, second starts at rank j. Ranks are one-based and increasing along directed arcs. All smaller contractions have the same quotient with the indicated rank order, not an arbitrary isomorphic ambient replacement.

## 1. A triangular contraction receiver

The inherited C2 twin identity on adjacent ranks i→i+1 gives

    C_r(i+1,r)−C_r(i,r)=C_(r−1)(i,r−1),   1≤i≤r−2.

Here the terminal clone is NOT part of the contracted pair, and its new rank is r−1. The adjacent-twin cover itself satisfies

    C_r(r−1,r)=C_r(r,r−1)=H_(r−1).

Indeed join the two path slots at the specified boundary, in either direction, ignoring the mutual arc; contract the two adjacent physical vertices to a single root of the smaller transitive module. Since the twins have identical external incidences, expansion and splitting at that boundary are inverse. The uniform module in the contracted graph is TT_(r−1), irrespective of which physical twin name labels the contracted slot.

Consequently, if b_i=C_r(i,r), i=1,...,r−1, and Δ is the forward difference operator, then by induction

    (Δ^d b)_i = C_(r−d)(i,r−d)
      for 0≤d≤r−2, 1≤i≤r−1−d.

Read off the whole old clock from the last entries of these difference rows:

    H_s = (Δ^(r−s−1)b)_s,  1≤s≤r−1.           (A)

For example the last three entries give H_(r−1)=b_(r−1), H_(r−2)=b_(r−1)−b_(r−2), H_(r−3)=b_(r−1)−2b_(r−2)+b_(r−3). The count H_r is one additional ordinary Hamilton read. No contraction is physically performed, and there are no smaller-graph queries. All these values are extracted from the same observed column of a single inflated graph.

Equivalently the terminal-column values are an invertible binomial transform of the finite clone-size count sequence; they are not merely isolated endpoint marginals. The row/column difference recursion follows the inherited named swap-and-contract bijection, which applies to all quotients, including strongly connected ones. This is different from attempting to cancel a strong quotient in the response comparison.

## 2. Actual named query budget, independent of exterior size

Use the inherited [Session27 zero-mask calibrated exact tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session27_repunits_lattices_20261022/session27-response/proof.md), §7. F(a,c) is the count after adjoining x→y, with v→x iff a_v=1 and v→y iff c_v=1. The zero mask may be used outside the module too. Let e_i be a named singleton mask (not the endpoint count). First measure F(0,0)=H_r and F(e_i,0), F(0,e_i) for every module name i. These 1+2r queries include the S187 strictly increasing rank-score calibration, so sorting F(e_i,0) fixes the actual order and identifies the terminal name v_r.

Set L_i=F(0,e_i)−H_r and P_i=F(e_i,0)−F(0,e_i) (the zero-mask potential, not the path-cover polynomial). Then, for every other module rank i, use exactly three further queries:
    
    F(0,e_i+e_r), F(e_i,e_r), F(e_r,e_i).

All other old attachments are zero. The formulas from Session27 give

    B_ir=H_r+L_i+L_r−F(0,e_i+e_r),
    D_ir=F(e_i,e_r)−F(e_r,e_i),
    J_ir=P_i−P_r−D_ir,
    C_r(i,r)=(B_ir+J_ir)/2.

These formulas for each pair do not require reading even one pair of exterior labels. The single observed column therefore needs at most

    1+2r+3(r−1) = 5r−2

literal extended-tournament count queries, in two adaptive rounds (ranking, then terminal-column selection), regardless of exterior size. The bound is constructive, not a claimed optimal query lower bound. It applies without knowing Q. If only the ordinary full count is already supplied, subtract one from the total.

The same initial bank supplies the true starting endpoint counts S_i(T_r)=(P_i−L_i)/2, from the inherited endpoint tomography. Applying C2's S_i−S_(i+1)=S_i(T_(r−1)) repeatedly gives starting endpoint values for all ranks at all smaller sizes. No extra queries are needed for this sidecar (it is not asserted that the full endpoint response on the exterior can likewise be reconstructed).

## 3. Future count law from the same physical graph

The rooted module gap expansion gives constants c_k≥0 for Q alone:

    H_s=Σ_(k≥1) c_k k! S(s,k).

Each ordered k-run skeleton of the module has k−1 mutually disjoint nonempty old paths between runs. A middle path starts at an old outneighbor of z and ends at an old inneighbor; these sets are disjoint so each middle path uses at least two exterior names. If the exterior has e=|Q|−1 vertices, then k≤K=floor(e/2)+1. The sharper known bound 1+min(d^+(z),d^−(z)) can be used if those degrees are supplied. Thus given only total order and the marked module names, r≥K suffices for the complete profile: (A) and H_r give H_1,...,H_K, and the Stirling system is triangular with diagonal k!. Explicit inverse recursion:

    c_k = (H_k−Σ_(j<k)c_j j! S(k,j))/k!,     1≤k≤K.

All c_k beyond K vanish. This returns the entire exact clone-count sequence at ALL sizes s (including future growth), not just the first r values. Integer nonnegativity and divisibility of c_k are independently checkable consistency conditions on the supplied readings. This does not recover the quotient arcs, the complete future two-port polynomial, or the run profile after a nonuniform port attachment.

For the S185/S187 gate Q0 at r=3 the count is H3=177; its two terminal-column entries are (42,69). Their difference gives H1=27, their last entry gives H2=69. Inverting yields c1=27, c2=21, c3=4, hence H_s=4·3^s+9·2^s−3 for every s≥1, as in the original gate proof. This is a single-size physical receiver for that same infinite clock. The theorem works for any quotient, not merely the three known gate seeds.

## 4. Independent controls

Labeled rooted quotients through order4 (75 quotients with root0) inflated to module sizes1..6: 1,125 difference-row checks of (A) against direct smaller-size endpoint Hamilton subset DP. For five explicit quotients and r=2..5, actual named one- and two-port extended counts were evaluated independently, including the calibrated H/L/P/J/B formulas, then 50 reconstructed smaller count checks were compared against literal smaller-graph Hamilton DP. These finite controls are independent of the contraction proof and use no asymptotic fitting.

The exact receiver recurrence itself has the following simple reference implementation:

```python
from math import factorial
def inverse_clock(Hr,terminal_column,K):
    r=len(terminal_column)+1
    H=[None]*(r+1);H[r]=Hr
    b=list(terminal_column)
    for s in range(r-1,0,-1):
        H[s]=b[-1]
        b=[b[i+1]-b[i] for i in range(len(b)-1)]
    assert K<=r
    S=[[0]*(K+1) for _ in range(K+1)]
    S[0][0]=1
    for s in range(1,K+1):
        for k in range(1,s+1):
            S[s][k]=k*S[s-1][k]+S[s-1][k-1]
    c=[0]*(K+1)
    for k in range(1,K+1):
        d=H[k]-sum(c[j]*factorial(j)*S[k][j] for j in range(1,k))
        assert d>=0 and d%factorial(k)==0
        c[k]=d//factorial(k)
    return H[1:],c[1:]
assert inverse_clock(177,[42,69],3)==([27,69,177],[27,21,4])
```

## Archive bridges and peer context

- [Session27 ordered-cover and gradient tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session27_repunits_lattices_20261022/session27-response/proof.md): the original calibrated quadratic-size full-matrix bank; the present theorem needs one named column only.
- [C2 exact named twin sign and swap contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_eight_core_20261103/algebra/PROOF.md): the recurrence is its actual contraction identity, iterated on the whole terminal column rather than just a sign.
- [THM-3134 endpoint-jet/path-cover transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3134-tournament-endpoint-jet-and-c3-newton-profile-transform.md): ordering of slots and the Stirling inversion are retained. The initial finite-difference bank replaces an external series of clone-width experiments, not the need for actual coefficient data.
- Peer [S239 named torsion autocorrelation receiver](https://github.com/eliottcassidy2000/each-problem/commit/4018890783c5af16bdaae5077e37240222ce01f5) illustrates the distinction between a few named reads and an arbitrary physical reconstruction. Peer S224's deletion checksum and S5974's contact-degree theorem are other distinct marked read mechanisms.

Support searches for clone-clock finite differences and clone Stirling did not produce a directly matching existing card. This is one-size exact clone-profile tomography; the fixed set of marked names and uniform external incidences are essential. No arbitrary reconstruction or global spectrum coverage claim.
