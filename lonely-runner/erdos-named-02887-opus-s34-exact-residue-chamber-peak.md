# Opus S34 transfer: exact marked residue chamber optimizer

[Source opus S34](https://github.com/eliottcassidy2000/math/commit/8943c6c3b521149696331adf364624af7b193c92), actual [LonelyRunnerMathlib.lean unit-residue proof](https://github.com/eliottcassidy2000/math/blob/8943c6c3b521149696331adf364624af7b193c92/04-computation/lean/TournamentH7/TournamentH7/LonelyRunnerMathlib.lean). It constructs t=(a(V+1)-1)/(q(V+1)) from the missed residues 0,1, achieving 1/q+1/[q(V+1)]. The other reported S34 lemma is pair 7-commensuration; the preceding mac-mini S12 transfer already treated the sharp periodic overlap envelope. Here we improve the concrete first lemma with its actual minimum speed and full chamber. This is direct integer arithmetic, not new Lean replay.

Let nonempty positive integer speeds v_i, and q>0, a an integer. Suppose every residue r_i=a v_i mod q is nonzero. Put k_i=floor(a v_i/q). In the closed no-wrap chamber K={t: k_i≤v_it≤k_i+1 for every i}, the reach is min_i(v_it-k_i,k_i+1-v_it). For γ≥0, reach≥γ is equivalent to
 max_i (k_i+γ)/v_i ≤ t ≤ min_j(k_j+1-γ)/v_j.
 Consequently the EXACT peak in this entire chamber is
 M_K=min_{i,j} [v_i(k_j+1)-v_j k_i]/(v_i+v_j).
 All numerators are integers and nonnegative because the original chamber contains a/q. The candidates i=j cap the peak at 1/2. If (i,j) attains the minimum, the maximizing t is uniquely
 t=(k_i+k_j+1)/(v_i+v_j).
 The two bounds for this pair become equal; the other interval constraints hold by the defining minimum. This rational computation uses at most m² comparisons for m speeds, rather than a grid. It includes the case of a single repeated contact. It is the local peak, not the maximum over all time.

If all r_i∈{2,..,q-1}, let v_min=m0 and v_max=V. Then the source's perturbation can be sharpened to
 t=a/q-1/[q(V+m0)],  clearance ≥ 1/q + m0/[q(V+m0)].
 The two clearances are respectively ≥2/q-V/[q(V+m0)] and ≥1/q+m0/[q(V+m0)]. They are equal as lower bounds. The point is interior, so no wrap. This is sharp given only those residue ranges and the true extreme speeds: for q≥3 take a=1 and speeds m0=q-1,V≡2 mod q with V≥m0. Their opposing contact pair realizes exactly this local peak, while their other clearances can only be larger at the displayed time. When q=3 both residues are 2 and the formula still holds. Replacing an attained minimum speed by 1 gives the original source's lower bound.

More generally if all r_i∈[u,q-d] with u,d positive and u≥d, the perturbation t=a/q-(u-d)/[q(V+m0)] certifies (d V+u m0)/[q(V+m0)]. If d≥u use positive perturbation with d,u exchanged, giving (uV+d m0)/[q(V+m0)]. This is the weighted interval-core version of missing several residue slots on one side.

Exact replay: q=3,...,17, every 1≤a<q, every nonempty subset of speeds {1,...,8} with all r_i≥2. For 17,145 banks independently minimize the integer pair fractions by cross multiplication, reconstruct the contact time, verify every named clearance, and compare against the sharper minimum-speed bound. All pass, 238 attain equality. Proof independent of this bounded bank.

Three archive lenses:
- [Opposed-contact slot transfer](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37): keep the actual two physical contact labels.
- [Unequal residue-tree rank margins](https://github.com/eliottcassidy2000/math/commit/423f3eff11268166ff494e75eeb16140956cb2c5): replacing a uniform lower bound by actual named weights.
- [Residue-witness ray transport](https://github.com/eliottcassidy2000/math/commit/27f7cd0fb92446121999b43221f10744b87ee058): a strict residue improvement must be transferred through the physical height, not just the residue bank.

This complements the peer adaptive-denominator and bounded-gcd equality tests: a single marked no-wrap chamber has a sharp denominator controlled by the two active speeds, and the strict margin can quantify the perturbation. Does not prove any given speed family admits a missed unit class or a 1/14 witness.
