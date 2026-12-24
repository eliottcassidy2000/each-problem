# Exact multientry continuation tariff for the historical 29/31 port pair

[Historical Opus Nov4 S76](https://github.com/eliottcassidy2000/math/commit/3abe2971b9bf54e9afddfaafa9705dd4c4bd26032) ([note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md)). Archive pair A,B rooted at a=0 with out-rows A=(8,73,3,4,15,31,61), B=(2,84,1,7,13,31,61). Their profiles (H,S,R,q)=(29,1,157,15),(31,1,157,9), where S counts Hamilton starts at a, R ordered two-slot covers with distinguished path ending at a, q=H(X−a). Session189's dyadic wrapper gives persistent difference2. Here we determine the exact gap after *every common single-root multientry extension*, which includes arbitrary sequences of ordinary seam grafts with moving or stationary root.

## Theorem
Attach any nonempty marked context tournament G to X=A or B, keeping every cross arc G→X except a→u for u in a nonempty subset U of V(G). Define
- E_U: Hamilton paths of G ending in U,
- L_U: spanning ordered path pairs (P,Q) with P possibly empty and Q starts in U,
- D_U: spanning ordered pairs of **nonempty** paths (P,Q), end(P)∈U and start(Q)∈U.
Then the resulting Hamilton counts differ by
```
Delta H = H(B+G)−H(A+G) = 2 H(G)+6 D_U(G).
```
In particular the difference is2 iff G is transitive and |U|=1. If G is transitive and k=|U|, the sharp lower tariff is
```
Delta H ≥ 6*2^k − 10,
```
attained by choosing consecutive marked vertices in G. There is no nonempty extension of this type that both preserves gap2 and restores equality of R at either the old root a or any common new root z∈G.

### Proof: whole-context compiler, no arbitrary depth truncation
The known seam formula with multiple possible entry vertices is
```
H(X+G)=h(G)H(X)−E_U S(X)+L_U R(X)−D_U q(X).
```
A Hamilton path that never crosses X→G consists of G then X, excluding forbidden junctions from U into a, giving the first two terms. Otherwise it uses exactly one X→G arc, since all such arcs depart the same a. Write P1 P2 P3 P4, with G segments P1 (optional) and P3 (nonempty starting in U); X segments P2 (nonempty ending at a) and P4 (optional). Apart from the **one** forbidden junction P1→P2, choices factor as L_U R. That junction is forbidden exactly if P2 is singleton a and P1 ends in U. Both G segments nonempty then, and their count is D_U; the remaining X path count is q. There is no forbidden return P3→P4 since a lies in P2. This gives the exact subtraction, including all singleton edge cases of the stated pair. Subtract the two rooted profiles: differences are (2,0,0,−6), proving the formula.

Every later common seam attachment uses its then current marked root. If that root is a, it appends one member to the old-root entry set U; after the root moves to G, subsequent contexts have all their arcs toward old X, except possible edges internal to the growing context. Thus after ANY sequence of such moves the entire cross interface still has precisely the above form. Internal context G and U are actual named objects, not a choice per row. Arbitrary changes of the mark within G do not alter the scalar formula. The one assumption is that no other old core vertex becomes an exit to the context.

h(G)=1 iff transitive (e.g. the odd-cycle packing formula). If U singleton, D_U=0 by disjointness. In transitive G label in increasing order; each ordered choice (i,j) of end of P/start of Q in U contributes 2^(i−j−1) if i>j, one if j=i+1, zero otherwise. Before min and after max are forced; the interior of an overlapping interval can go to either path. Hence each unordered pair of U at distance d contributes f(d)=2 when d=1,2, and 2^(d−1) otherwise. This is nondecreasing. For k sorted marks the pair distance is at least its rank difference, so D_U≥Σ_(r=1)^(k−1)(k−r)f(r)=2^k−2 (direct geometric sum). Consecutive marks attain it. Thus a two-entry transitive context costs at least14, not2; the entire gap2 case is single entry.

### Why the +-2 step cannot rearm inside this compiler
When gap2, G is literal TT with U={u}. In SEAM's universal transfer M_G on (H,S,R), first column equals v(G,z). Hence if new root z∈G, all three differences are twice its physical vector, in particular DeltaR=2R_z(G)>0. If keeping old root a, its new R-cover cannot use a→u because the distinguished path ends at a and the other path avoids a. All covers therefore split into two G path slots, giving R'=C_2(G)R_X−R_u(G)q_X, where C_2 counts ordered two slots with empty allowed, and the correction is when distinguished X path is singleton a and the G part ends at u. Thus DeltaR=6R_u(G)>0. In both cases the extra response cannot be equal, even though current H gap is2. This is a no-rearm theorem for arbitrary-length common single-old-root attachments (not for arbitrary modifications of the old cores or re-marking another old vertex).

## Checks
Direct rooted subset DP recovers (29,1,157,15),(31,1,157,9). First tests all 1,390 combinations of literal G up to4, entry and final mark (including old), plus 750 sampled successive seam steps. All moving-first template states agree with the physical doubled continuation state where applicable. Independent second bank enumerates every literal G up to4 and every nonempty U: 1,023 whole-context checks, all exact; 119 attain gap2, and all 409 transitive panels obey the sharp tariff. No order-size prediction is used in proof.

## Bridges
- S169 integral cubic guard: a projected response is exact only for the designated future alphabet. Here the fourth coordinate q supplies the extra multientry correction.
- S162 one-hole factorial ideal: all future reads preserve a required divisibility cost; here D_U gives positive **integer** cost that cannot be repaired by extra common context.
- S173 seven-cycle projective clock: exact action on the whole state versus coincident scalar outputs. Here h(G) and D_U are two complementary reads and a single connection really is different from two.
- Fermat S6061's pinned-gap carry and Hadamard S5963's marked root both preserve a physical socket. This theorem prices the effect of multiple entries and shows the original port's mismatch must be handled, not averaged across a shared context. Cauchy's noncollapse of higher receiver bits is related in spirit.

Open: distinct contexts on the two shores, switching old-core internal arcs or moving exit to a different old vertex, or another richer root pair with Δq=0. Those are legitimate next routes to try rather than another depth search within the present exact compiler. No conclusion for unrestricted Chan–Pak or ternary parents.
