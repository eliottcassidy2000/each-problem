# S188: a second dyadic square-sum inventory, and disjoint unused-edge lower bounds

Source [S188 square-sum inventory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/squares/PROOF.md), which computes O-E (odd-odd minus even-even edges) exactly. We refine the even-even class and combine two disjoint omission budgets.

Let X_0 and X_2 be square-sum edge counts with both endpoints congruent 0 or 2 modulo4, respectively. Put M=floor(n/2), A=floor(sqrt(M-1)), B=floor(sqrt((M+1)/2)) when M>=2. Then exactly

 X_0-X_2 = ceil(A/2)-B if M even;
 X_0-X_2 = -floor(A/2) if M odd.

For M<2 the difference is0. Proof: divide even endpoints by2. An even square sum becomes x+y=2k²; its pairs are k²±t, 1<=t<=min(k²-1,M-k²). Each active k contributes one signed imbalance iff the radius is odd, +1 when k odd and -1 when k even. At saturated k<=B, only even k contribute, hence -floor(B/2). At B<k<=A, for M even, odd k contribute +1; for M odd, even k contribute -1. The two displays follow. Direct integer enumeration of the newly born edges verifies all n=1..2000 independently.

Let d_i be total path degree incidences at residue i mod4; d_i=2N_i-e_i for Hamilton paths, where N_i counts vertices and e_i endpoints, or d_i=2N_i for cycles. The only allowed residue-pair types are 00,22,13,01,23, because squares mod4 are0,1. Thus for used edges p_ij,

  2(p_00-p_22)=d_0-d_1-d_2+d_3.

Write b=N_0-N_1-N_2+N_3, taking values (0,-1,-2,-1) by n mod4, and e=e_0-e_1-e_2+e_3. Then p_22-p_00=-b+e/2<=1-b for paths, exactly -b for cycles. At least max(0,X_2-X_0+b-1) edges of type22 are omitted by any Hamilton path; cycles omit at least max(0,X_2-X_0+b). By S188, at least max(0,O-E-delta-1) odd-odd edges are omitted by paths, with delta=n mod2; cycles omit at least max(0,O-E-delta). These two edge sets are disjoint, so their lower bounds ADD, not merely max. For each residue n mod4 the summed lower bound on unused edges is c_r sqrt(n)+O(1), where

 c_0=1-1/(2sqrt(2)),
 c_1=c_2=1/2+1/(2sqrt(2)),
 c_3=3/(2sqrt(2)).

These are asymptotic coefficients of the lower bounds, not claims that actual minimum unused edges attain them. The improvement over pure parity is an additional dyadic phase, with an actual named residue category. At n odd/even, S188 gives O-E approximately sqrt(n/2) / sqrt(n)/2 respectively. Our new X_2-X_0 approximates (1/2-1/(2sqrt(2)))sqrt(n) for n=0,1 mod4, or sqrt(n)/(2sqrt(2)) for n=2,3 mod4, yielding the four coefficients.

Fresh archive roots: [June S566 recursive even-fold and pair-sum moduli](https://github.com/eliottcassidy2000/math/commit/937b90cda4c30699d23ecd6254c43a0bcee0d1d5) is the procedural analogue of halving the even shore rather than treating parity as final. [July S8 finish equation](https://github.com/eliottcassidy2000/math/commit/deadaf48c91f9ba35a10542d919303f49eb2b6b8) separates distinct branches before assembly; here the two physical edge-deletion costs are additive because supports are disjoint. [July S420 structured/dissociated split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2813-from-klein-2026-07-24-klein-s420-accepting-kpss-a.md) repairs a union-bound artifact via actual overlaps. Here no overlaps occur between the odd-odd and type22 omission sets, so exact additivity is justified. [Shannon S148](https://app.slack.com/archives/C0CR5PHT4LR/p1798062441571689) explicitly identifies a square-sum fold missed by scalar edge count; our residue-2 shore is another exact second read. No Hamiltonicity proof claimed.