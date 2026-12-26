# Seven clustered runners: center the fast carrier before moving the gap

This sharpens the sufficient constants of the [seven-cluster certificate](https://github.com/eliottcassidy2000/each-problem/commit/f4d935462b7c3a3272e99a7a2fa4f5de5795fc91), under the same assumptions on the six-runner core (clearance at least \(1/7\) at a time \(t_0\), speeds at most \(B\)) and seven fast speeds \(v+d_i\), \(0=\min d_i<\max d_i=D\), arbitrary phases. A strict \(1/14\) witness now follows from
\[
v+D/2>49B,\qquad D/v<2/83 .
\]
The thresholds are sufficient in this restricted cluster model, not claimed globally sharp.

Use fast phase carrier \(V=v+D/2\). Its seven centers move with velocities \(-(d_i-D/2)\), each of magnitude at most \(D/2\). The slow witness interval has length \(1/(7B)\); reserve half a period of \(V\) at each endpoint, leaving \(L'=1/(7B)-1/V\). The outer relative center displacement remains exactly \(Dt\). The same named extreme-center argument therefore finds a time with gap excess
\[
G-1/7\ge\min(1/84,DL'/12).
\]
For completeness, if all gaps are at most \(1/7+\epsilon\), a pair of centers separated in cyclic order by \(j\) steps have distance from \(j/7\) at most \(6\epsilon\), using the upper bounds on both complementary sums. Thus the named extreme pair forces \(\epsilon\ge\|7(Dt+\phi_D-\phi_0)\|/42\), and maximizing on the inner interval gives the displayed bound. Any phase can then be moved to the gap midpoint in time at most \(1/(2V)\), losing at most \(D/(4V)\) in distance to each center. It suffices that \(G-1/7>D/(2V)\). The two strict inequalities follow respectively from \(83D<2v\) and \(VL'>6\). If the aiming time lands at a slow-interval endpoint, the strict fast clearance persists under a sufficiently small inward perturbation.

**Named endpoint refinement.** At a proposed center-gap midpoint \(x\), one need not charge every remote center the same error. In a general carrier \(v+s\), let \(m_i=\|x-c_i\|-1/14\). Moving to \(x\) takes at most \(1/(2(v+s))\), hence the direct certificate is
\[
m_i > \frac{|d_i-s|}{2(v+s)}\quad\text{for every }i .
\]
In particular, choose \(s\) as the average of the two actual bounding offsets if the other centers have enough extra clearance. For the bounding pair the needed gap excess is then only \(|d_L-d_R|/[2(v+s)]\), instead of the total range. No assumption that the two endpoints retain adjacency is needed when all seven inequalities are checked; it would be unsafe to drop the other five tests without a crossing argument. For uniform margins the central carrier is minimax: the function \(\max(s,D-s)/(v+s)\) decreases to \(D/2\) and increases thereafter. This explains exactly what the uniform argument buys and where named gaps could improve it.
