# Critical sparse standardized wedge tower is Charlier, not Hermite

2026-12-31. For independent Bernoulli arc flags B_e with p=c n^-3/2, c>0 fixed, set V_e=(B_e-p)/sqrt(p(1-p)). Here use the all-positive wedge bank (not skew-traversal signs). Let T_r=n^(-3r/2) sum over ORDERED r-tuples of vertex-disjoint wedges of the product of their 2r standardized edge variables. Then jointly for any finite set of fixed r,

    T_r => c^-r C_r(P;lambda),
    lambda=c²/2, P~Poisson(lambda),
    C_r(x;lambda)=sum_(i=0)^r binom(r,i)(x)_i(-lambda)^(r-i).

These are the monic Charlier polynomials. In particular the critical tower remains a single dependent chaos, but its base is Poisson, not Gaussian. This is the raw centered/standardized all-positive wedge bank, not an assertion about uncentered cycle count filters or regular tournaments.

## Direct proof

Let G_n be the undirected graph on physical edge flags B_e=1. With probability 1-O_c(n^-1/2), every nontrivial connected component consists of a single edge or a wedge: any other component contains a connected three-edge subgraph, with expectation O(n^4 p^3+n^3 p^3)=O(n^-1/2). Thus all distinct actual rare wedges have disjoint vertices on this event.

Let A_w=B_e B_f for wedge w=(e,f), L_w=p(B_e+B_f), C_w=p². The total A=sum A_w is the rare wedge count. It converges in law to P by factorial moments: ordered tuples of i distinct disjoint wedges contribute asymptotically ((n)_3 p²/2)^i -> lambda^i. In any overlapping tuple the union has some connected component with ≥3 edges. If a component has e edges and v vertices then v<=e+1, so its contribution O(n^v p^e) vanishes for e>=3. Every component has at least two edges; there are finitely many shapes at fixed i. Thus all factorial moments converge to those of Poisson(lambda).

Let E be the rare edge count. Its expectation grows as (c/2)n^1/2 and relative variance tends to zero. Hence L=sum L_w=2(n-2)p E -> c²=2lambda in probability; C=sum C_w=(n)_3 p²/2 -> lambda. Put D_w=-L_w+C_w. Then D=sum D_w -> -lambda and total variation J=sum |D_w| <= L+C=O_p(1).

We claim the maximum over physical sites v of J_v=sum_(w contains v) |D_w| tends to zero in probability. Indeed C contributes O(n²p²). The L part is at most O(p n deg_G(v)+p E): an occupied edge incident to v is in O(n) wedges containing v, and each occupied edge not incident to v is in at most two such wedges. Since max deg_G<=2 with high probability and E=O_p(n^1/2), this gives max J_v=O_p(n^-1/2).

The ordered disjoint expansion of the product of (B_e-p)(B_f-p)=A_w+D_w can now remove the disjointness restrictions involving any D-labelled slot at an o_p(1) cost. Indeed any forbidden pair with one D slot has total absolute weight at most 3(max J_v)(A+J), and summing over all remaining slots gives at most O_r(max J_v)(A+J)^(r-1)=o_p(1). The restrictions between A slots must remain: with high probability different A-active wedges are disjoint, so an ordered list of i such slots contributes exactly (A)_i, not A^i. It follows that the entire unnormalized centered product sum equals

    sum_(i=0)^r binom(r,i)(A)_i D^(r-i)+o_p(1).

Finally the standardization multiplier n^(-3r/2)/(p(1-p))^r tends to c^-r. Slutsky and the common pair (A,D) imply the stated joint result.

For r=1 this recovers the centered Poisson base (P-lambda)/c. For r=2 it yields ((P-lambda)^2-P)/c² rather than the Gaussian Hermite quadratic; the count of repeated physical wedges is subtracted by the falling factorial. The limiting variance is r! lambda^r c^-2r=r!/2^r, by the Charlier generating function exp(-lambda t)(1+t)^P and Poisson expectation: the two-generating-function joint mean is exp(lambda st). This matches the exact finite second moment T_r variance=r! (n)_(3r)/(2^r n^(3r)). Orthogonality follows; higher moment convergence also follows from uniform fixed moments via the finite diagram bounds at the critical scale (each physical edge appears at least twice, and every surviving component has at least two distinct physical edges).

## Scope

This complementary critical-scale result extends the dense all-positive wedge Hermite/Wick tower to the sparse boundary. It uses no assertion about actual prime occurrence, no qualitative Borel P5, and no conditional regular-board CLT. The dense reference is the [joint Hermite filter result](https://github.com/eliottcassidy2000/each-problem/commit/400666197a843209beb5c51f52f5cc129f7e09bc) and [marked multibank Wick theorem](https://github.com/eliottcassidy2000/each-problem/commit/45fca205ad54caf5bef3642a1b780f8f4b64293d).
