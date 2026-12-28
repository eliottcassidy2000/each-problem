# Endogenous dominance and the energy window

Consider the explicit two-strategy toy model with incumbent fraction 1-x, challenger fraction x, x in [0,1]. Write B=βE>0, C>0 for the fixed challenge cost, and J≥0 for coordination payoff. Let the challenger's advantage be
D(x)=B(1-2x)+Jx-C.
The deterministic replicator equation is x'=x(1-x)D(x). This is an assumed mathematical model, not an empirical law.

At the boundaries D(0)=B-C and D(1)=J-B-C. Strict invasion from rarity and strict advantage near fixation therefore coexist iff C<B<J-C, a nonempty open energy window exactly when J>2C. Since D is affine, these conditions guarantee monotone convergence to 1 from every interior x. In particular raising energy beyond J-C can prevent full turnover even though it makes initial invasion easier. At equality on an endpoint, inspect the other endpoint: if positive, every interior state still grows, but the endpoint is not strictly protected; if both zero every point is stationary.

If D(0)>0>D(1), there is a unique stable interior equilibrium x*=(B-C)/(2B-J). If D(0)<0<D(1), the same root is unstable and separates extinction from fixation. If both endpoint values are negative every interior state tends to zero; if both positive every interior state tends to one. The classifications follow from the sign of x' and uniqueness of solutions; the endpoints and zero linear function cover all degeneracies.

A finite noisy variant makes the distinction operational. For N≥2, state i is the number of challengers. Assume nearest-neighbor birth/death transition probabilities p_i,q_i>0 at interior states with q_i/p_i=exp(-γ D(i/N)), γ>0, and absorbing endpoints. Solving p_i(u_{i+1}-u_i)=q_i(u_i-u_{i-1}) yields
u_i = [sum_{k=0}^{i-1} exp(-γ [(B-C)k+(J-2B)k(k+1)/(2N)])] / [sum_{k=0}^{N-1} exp(-γ [(B-C)k+(J-2B)k(k+1)/(2N)])].
This follows by recurrence in the increments and u_0=0,u_N=1. The formula tests the actual finite population rather than replacing it with boundary signs or a uniform state mixture. No claim is made about measurement of C,B,J in real agents, nor about any open conjecture.
