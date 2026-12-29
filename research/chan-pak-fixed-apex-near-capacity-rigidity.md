# First-deficit rigidity for the fixed-apex Hamilton capacity

Take d fixed, rho=d/(d+1), N=2r or 2r+1 ordinary transitive sites as in the [sharp asymptotic capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/e61b0dba353bffc750a77fb34a4b1fb128622146). For any apex orientation, the normalized deficit D=1-H/(d!(d+1)^N) obeys a stronger localization statement.

If D<=C rho^r, with fixed C, every ordinary-to-apex contact agrees with the balanced threshold outside a constant-width midpoint band, for an explicit bound depending only on C,d. In fact at site t each wrong threshold orientation has a boundary failure event of probability (d+1)^(-1) rho^min(t-1,N-t), for every ordering of the apices. Therefore a wrong contact must have min(t-1,N-t)>= r-log_(1/rho)((d+1)C). This follows simply by bounding that one event by D after averaging the apex order. No independence or asymptotic union estimate is needed.

Once all wrong contacts lie inside a fixed-width band, the normalized deficit is

    D = d U_N + (1/(d+1)) sum_(wrong contacts t)
                          [rho^min(t-1,N-t)-rho^max(t-1,N-t)]
          + o(rho^r),

uniformly over those boards. Here U_N is the balanced one-apex boundary sum. The proof is the central-event Bonferroni argument in the cited capacity theorem, with the same O(sqrt(N)) central window and exponentially small pair intersections. Outside the central window every contact has the balanced orientation, so the dropped boundary mass is o(rho^r); empty slots cost O_d(rho^N). Thus the sum of event probabilities is both an upper and a lower estimate to this accuracy.

Consequently every sequence attaining the optimal first-deficit coefficient must, for all sufficiently large N, have EXACT balanced threshold contacts except for freely chosen orientations at the single tied middle site when N is odd. For N even the smallest positive normalized wrong-contact contribution is (1-rho)/((d+1)rho) times rho^r; for N odd the smallest positive contribution among nontied sites is (rho^(-1)-rho)/(d+1) times rho^r. These constants follow by evaluating the nearest strict positions. This is stronger than saying one balanced construction attains the asymptotic bound: no persistent off-threshold contact can match it. Internal apex arcs may still affect smaller-order deficits.

This theorem is a near-capacity restriction for a fixed number of marked vertices, not a result about covering all odd Hamilton counts.