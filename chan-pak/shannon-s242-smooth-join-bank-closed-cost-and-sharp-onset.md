# S242: constant-size cost formula and sharp carry onset in the five-prime physical bank

**Proved, restricted to the ten actual graph suppliers of [THM-5108 / S242](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session242_congruent_descent_20261110/descent/PROOF.md).** No claim of globally minimal tournament orders or strong realizations. The archived bounded optimization has at most (floor(a/2)+1)(b+1)(d+1)(e+1) terms. Here it collapses to a constant number of arithmetic operations; the exact earliest periodic onset is also determined.

For target 3^a 5^b 31^d 41^e 7^c, put

    K2=floor(a/2), K3=b+d, L=K2+K3,
    base=3a+4b+7d+6e,
    P(t)=2 min(t,K2)+3 max(0,t-K2), 0<=t<=L.

The marginal costs 2,3,4 are the extra vertex costs above replacing one or more ordinary prime seeds by a mixed seed carrying one 7. There are K2 of cost2 (63), K3 of cost3 (35 or217), e of cost4 (287). The pure-7 bank has F(0)=0, F(1)=infinity, F(3q)=11q, F(3q+2)=11q+8, F(3q+1)=11q+5 for q>=1, F(negative)=infinity.

## Closed optimum

Write C=base+D(c). Then
- if 0<=c<=L: D(c)=P(c).
- if c=L+1: D=P(L)+4 if e>0; if e=0 and L>0, D=P(L)+8-p, where p=3 if K3>0 and p=2 otherwise; if e=L=0 this value is infinite.
- if r=c-L>=2: D=P(L)+F(r)-1[e>0 and r=1 mod3].

Proof: for a fixed total number of mixed seeds choose the cheapest available marginal costs first, by the source's exact formula. If c<=L, no cost4 or pure-7 seed can improve on using c cheapest costs <=3, because F(s)>3s for every finite s>0. For c>L, consider an optimal combination. Any cost4 choice means all cheap costs are used (exchange decreases cost). If r>=2 and not all cheap costs were used, its remaining pure-7 cost is F(r+j) for j unused cheap slots; all these residuals >=2. Each successive increment of F on s>=2 is at least3. Restoring those j cheap slots costs <=3j, so consuming them all is no worse. Hence it suffices to take all L cheap seeds. At most two cost4 choices are needed: dropping three cost4 choices and increasing the pure residual by3 saves one, because F(s+3)=F(s)+11 whenever F(s) is finite. Comparison of w=0,1,2 gives one strict saving, w=1 when r=1 mod3 and e>0, all other residues no improvement. For r=1, one cost4 seed costs4 if available. With no cost4 seed, using L-1 cheap costs plus F(2) gives 8-p extra; using fewer cheap costs cannot improve it since all increments of F on s>=2 are >=3. If e>0 the latter alternative is >=5, so cost4 wins. This exhausts cases and establishes the formula.

## Exact onset of the three-rung period

Define c_* as the smallest nonnegative integer for which C(c) is finite and C(c+3)=C(c)+11 for every c>=c_* (ordinary exponents fixed). Then, exactly:

    e=0, K3=0:       c_* = L+2.
    e=0, K3>0:       c_* = L-min(K3,2).
    e>0, K3=0:       c_* = L.
    e>0, K3>0:       c_* = L-1.

This is independent of how many cost4 suppliers exist once e>0, and often much earlier than the archived sufficient threshold L+e+2.

Proof: for c>=L+2 the closed formula has the stated period. At c=L it always holds. At c=L+1 it holds exactly if e>0 or K3>0: if neither, the bridge costs6 rather than5 (or is infinite when L=0), whereas the next residual4 costs16. At c=L-1 (when L>=1), the change is p+8, exactly11 iff last cheap cost p=3. At c=L-2 (if L>=2), for e>0 the difference is at most6+4=10; for e=0 it is 8 plus the second-last cheap cost, 11 iff K3>=2. At any c<=L-3 the change is at most9. Thus the displayed onset always works, and the immediately preceding nonnegative c fails in every case where the onset is positive. The finite-value convention excludes the unavailable c=1 when L=e=0. No numerical threshold extrapolation.

## Control and construction read

For 0<=K2,K3,e<=12, compared the closed formula with literal exhaustive bounded minimization over all three marginal counts, for 0<=c<=L+e+18: 81,289 exact values, no discrepancies. Checked 50,479 tail period identities and the preceding failure where appropriate. The proof is independent of the finite tests.

The recipe can be reconstructed by choosing cheapest slots, then w=0 or1 as in the formula and the minimal pure-7 decomposition F(s). At r=1,e=0,L>0, drop the last chosen cheapest mixed slot (largest marginal price), bridge by 49, and keep its ordinary prime seed instead. This produces actual ordinal joins, preserving the graph-supplier sidecar. Ties need not imply unique optimal graph.

## Three historical lenses and peer link

- [June S492 k2 pressure relay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-830-from-oracle-2026-06-01-codex-s492-n14n18-k2-pressur.md): the archived scalar gap improvements lacked a pressure-core certificate; here each exchange is a legal valuation-preserving replacement of actual suppliers.
- [June Klein S25 nested Catalan sequences](https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3): distinguish a sequence's exact formula from a visual pattern. The four onset branches are a real piecewise formula, not an inferred sequence analogy.
- [July Klein S422 peeling thresholds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2815-from-klein-2026-07-24-klein-s422-the-three-tools-a.md): distinguish conservative sufficient cutoffs from the actual threshold. The single c=L+1 bridge computes the exact finite exception.
- [Peer normalized graft-cofactor 21](https://github.com/eliottcassidy2000/each-problem/commit/b3c70b267e1f2e90de73cef8ed78e829ca13998c) shows why division of an actual gadget is not necessarily physically realizable. This cost decoder never divides a graph; every replacement is a verified ordinal-join factorization of the same target.

Next: add more verified smooth-prime suppliers and classify min-plus exchanges when a seed carries two ordinary primes or two 7 factors, rather than the single carry here. General Chan–Pak remains open.
