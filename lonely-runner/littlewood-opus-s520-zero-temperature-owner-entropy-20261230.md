# Transfer 1761 (Opus S520): exact zero-temperature gap law and active-owner entropy

Source [S520 creative reframes](https://github.com/eliottcassidy2000/math/commit/1d0aa9cc319043377013ea2536896c34c9d3e234) introduces rapidity, box volume and thermodynamic energy. The logarithmic aggregate is not equivalent to simultaneous clearance: e.g. for speeds 1,2,3 at t=1/5, gaps 1/5,2/5,2/5 give product 4/125>1/64 but the first runner is not safe at 1/4. In fact the average of E(t)=−Σ log||v_i t|| is exactly k(1+log 2) for k moving runners, since each coordinate is Haar-uniform; the claimed energy threshold k log n is therefore already exceeded in the favorable direction by the average for n≥6. A different thermodynamic observable preserves the true problem.

Let d_i(t)=||v_i t||, H=max_t min_i d_i(t)>0, and for p>0 put
    Z_p(t)=Σ_i d_i(t)^(−p),   Z_p*=min_t Z_p(t),
taking infinite values at any tie. Then
    1/H ≤ (Z_p*)^(1/p) ≤ k^(1/p)/H.
Both inequalities follow immediately by choosing the smallest gap at any t and evaluating at an H-maximizer. Thus Lonely Runner at threshold 1/n is equivalent to Z_p*≤k n^p for every p>0, or even an unbounded sequence of p: a genuine zero-temperature limit, unlike the original log-product. Finite p alone does not decide the conjecture.

## Exact first correction from named terminal owners
The [all-owner gap race](https://github.com/eliottcassidy2000/each-problem/commit/0a520f7d94b74928cf8410a79a4176038200d9d1) gives finitely many H-maximizing phases u. If H<1/2 each active speed at u has d_i(u)=H and a well-defined local signed slope σ_i=+v_i (clockwise active) or −v_i (counterclockwise active). Both signs occur: if only one sign were active, a sufficiently small step in its favorable direction would increase the minimum. For each maximizing phase form
    C_u = min_(s∈R) Σ_(active i at u) exp(−σ_i s/H).
This strictly convex function diverges at both infinities, so the minimizer is unique. **Exact zero-temperature coefficient:**
    lim_(p→∞) H^p Z_p* = min_u C_u,
and equivalently
    lim_(p→∞) p log[H (Z_p*)^(1/p)] = log(min_u C_u).
If H=1/2 then all speeds are at their half-turn simultaneously at every maximizing phase, and Z_p*=k·2^p exactly; the coefficient is k.

Proof for H<1/2: at each u, active coordinates are linear on a sufficiently small neighborhood and all other coordinates have strictly larger values at u. With t=u+s/p and bounded s, the normalized contribution of active i converges uniformly to exp(−σ_i s/H), and nonactive contributions converge uniformly to zero. Evaluating at each minimizing s proves limsup. Conversely a minimizer t_p has min gap≥H k^(−1/p), using the upper bound for Z_p*. Compactness then puts t_p near some maximizing phase. On either side of an H-maximizer, an active runner of the adverse slope bounds the minimum by H−v_min |t−u| for a small neighborhood, where v_min>0 is the least speed. Hence p|t_p−u| stays bounded, since p(1−k^(−1/p))≤log k. Pass to a subsequence with the same maximizing phase and bounded s; uniform convergence gives liminf≥min C_u. This proves the limit, allowing several equal global maxima and all tying owner labels.

For one active clockwise speed a and one active counterclockwise speed b,
    C_u=(a+b)/(a^(a/(a+b)) b^(b/(a+b))).
The displacement minimizer is s=H log(a/b)/(a+b). The logarithm is precisely the entropy of the Bernoulli weights a/(a+b), b/(a+b). Thus the physical slope asymmetry, not merely the number of active runners, determines the first thermodynamic correction. For additive triples with nondegenerate maximum this applies to the two named binding owners from [S553a](https://github.com/eliottcassidy2000/each-problem/commit/ecf3a71a9b2c2b03a4ffb716b710b8a63b7b8609). For (1,3,q) even q≥4, the coefficient is the entropy of weights 3/(3+q) and q/(3+q); for odd q maximum 1/2 and coefficient three.

Three archive lenses: [S520 rapidity formal group and aggregate energy](https://github.com/eliottcassidy2000/math/commit/1d0aa9cc319043377013ea2536896c34c9d3e234), [score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md), [marked cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). The actual first correction reads the two directed physical owners. This is an exact mathematical bridge to the thermodynamic analogy, not a new proof of all-speed Lonely Runner.
