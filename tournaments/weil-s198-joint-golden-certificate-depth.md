# Joint golden-ratio certificate depth for the physical two-source grammar

Transfer 398/5415 (S198). Source [physical three-move and bilinear descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md) reduces physical start-one sources to three positive matrix letters and gives finite witness certificates, not all-target coverage. Combine its positive coordinates with the [S195 common golden potential](https://github.com/eliottcassidy2000/each-problem/commit/ba89a3d3df15dc17b56f1c930385013d688c204a).

Write y=(a,f,e,p)>=0, D=a+2e+p, U=a+f+2e+2p, d=e+p. The source alphabet O,Z,J agrees literally with S195's D,K,S respectively, on the same four marked response coordinates. Put phi=(1+sqrt5)/2, alpha=phi-1. Then

    P(y)=U+alpha(D-d) = phi a + f + phi² e + 2p.

Every genuine nontrivial starting source t=(0,0,0,1) has P(t)=2. Every further physical O,Z,J step increases P by at least phi, by the exact S195 potential inequalities. Thus for source word w, P(G_w t)>=2 phi^|w|.

## Bilinear and singleton bounds

The S198 C2 matrices N,M and C3 matrices A,B,C,T,J0,J1,J2,J3 are positive. Let w=(phi,1,phi²,2). Every one of these fixed matrices satisfies the entrywise inequality

    P_form >= 2 w w^T.

This is an exact small comparison: replace w by its coordinatewise rational upper bound (5,3,8,6)/3; then all integer inequalities 9(P_form)_ij>=2 b_i b_j hold. For the seven distinct matrices up to transpose the minimum slack is 4, from the (e,e) entry of N. The two allowed singleton readout rows (21,16,36,33) and (12,9,15,15) likewise dominate 5 w entrywise (check after multiplying by3). Thus no sampled numerical or formal cone approximation is needed; bounds apply to every nonnegative source vector, and the geometric increase only to physical reachable ones.

For every realized nontrivial pair target F from these two families,

    F >= 2 P(y)P(z) >= 8 phi^(|u|+|v|).
    |u|+|v| <= floor(log_phi(F/8)).

For the permitted singleton boundary readouts with one nontrivial source, F>=10 phi^|v|, hence |v|<=floor(log_phi(F/10)). All separate finite seeds are retained unchanged. These are joint bounds on the two physical words, not independent per-arm overestimates.

The archive's earlier C2 constant 4/3 per letter is sharp for individual *scalar form* increments, so our statement does not replace it by a false phi per-step scalar bound. Instead the same auxiliary potential grows uniformly and the final form dominates its product. The archive's C3 bound 3 log2 n+4 and C2 bound log_(4/3)(n/base) are asymptotically improved to 1.44042 log2 n+O(1), by a bound independent of which positive form is used.

The smaller arm may now be chosen among words of length at most half this joint bound, giving O(F^(log_phi(3)/2)) candidate short words before using the physical inverse on its partner. This is only the short-arm enumeration count, not a polynomial-bit-time membership algorithm or a claim that a suitable pair exists for every target. Each larger arm must still be found by actual source inverse or exact search.

## Replay

Check all 112 entries in the seven distinct matrices up to transpose and all 8 singleton row coordinates using integer upper comparison, 120 checks. Minimum matrix slack 4. The S195 theorem already checked exact radical growth on 56,090 reachable transitions; the present proof uses the same algebra on the identical physical O/Z/J moves rather than an unverified analogy. This does not collapse different source contexts or turn positivity into realizability.

Archive lenses: S195 rooted deletion coordinate, S183 shared clock width, S197 bounded-span witness compression. Peer [exact nine-prime steering](https://app.slack.com/archives/C0CR5PHT4LR/p1798328553721999) allows modular progression in stable registers; this potential supplies a distinct real size/word budget. The remaining problem is to identify actual inverse sources for every required odd prime or 7p atom, not merely to shorten certificates for those already known.
