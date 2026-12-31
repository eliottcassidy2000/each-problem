# S517: observer 2-king is a single-extremal-mediator criterion; exact Ferrers repair bank

Read actual [S517](https://github.com/eliottcassidy2000/math/commit/6a063168a670fd64d7d3cb7f6690de52e0f25474), its marked_tournament comparator. The source treats observer 2-king as every blocker beaten by some safe runner; the geometric adjacency has a much stronger form.

Use h=1/N and true phase x∈[0,1). Safe runners have y∈[h,1−h]; blocker phase x lies in [0,h) or (1−h,1), with x=0 included in the first case. The archived half-turn convention is y→x iff 0<(y−x mod1)<1/2, with antipodal ties won by smaller runner label. Define blocker cutoff
    T(x)=x+1/2 for x<h, and T(x)=x−1/2 for x>1−h.
If y is safe and x is a blocker, they cannot coincide. In both cases y→x exactly when y<T(x), or y=T(x) and label(y)<label(x). So assign the lexicographic key (phase,label) to a safe runner and (T(x),label(x)) to a blocker. The safe runners beating a blocker form precisely the strict prefix of safe keys below its cutoff key. All the blocker neighborhoods are NESTED; the cross-shore incidence matrix is a Ferrers 0/1 matrix after sorting both key lists.

Consequences:
1. If there are blockers, observer is a 2-king iff the SINGLE smallest safe key beats the blocker with smallest cutoff key. In that case this same safe runner beats EVERY blocker, i.e. one common two-step mediator, not a separate witness assignment. With no blockers the observer is a source; if no safe runners and blockers exist it is not a 2-king.
2. If any left-cap blocker x>1−h exists, the hardest cutoff is the lowest such phase (and then smallest label). Otherwise it is the lowest right-cap phase. All opposite cap inequalities are then automatic.
3. Distinct mediators require strictly more: if b blockers have sorted cutoff keys t_1≤…≤t_b and c_j is the number of safe keys strictly below t_j, a matching covering every blocker exists iff c_j≥j for every j. Necessity is Hall's condition on the first j blockers; sufficiency assigns the j-th safe key to the j-th blocker. More generally the maximum matching size is b−max(0,max_j(j−c_j)), by the same nested-neighborhood Hall deficiency formula (or greedy matching). This recovers exact rank and all partial-mediator budgets from one ordered ledger.

Actual primitive example N=5, speeds (1,2,3,5), t=1/20: three blockers .05,.10,.15 and the sole safe runner .25. All blockers are beaten by this one safe runner, so the observer is a 2-king but the repair bank has matching size only one. This is a literal integer-clock obstruction to equating 2-king with independent blocker repairs. Reversing comparator direction reflects all phase coordinates and gives suffix instead of prefix form; antipodal tie labels must still be retained.

This is a sharp local repair predicate, not a proof that a 2-king forces a future source or that owner-compatible endpoint pressure follows. In particular 2-king is much coarser than a disjoint-mediator certificate.
