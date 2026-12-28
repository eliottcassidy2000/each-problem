# Convo C107: fixed-time holonomy and sharp diffusive mixing of the three-route clock

Read lines 46831–47261 of the conversation. It gives the four-window tournament with one length-four ordinary route and two length-three shortcuts; its complete history generating function is 1/(1−2z³−z⁴). Each completed route carries a three-coordinate holonomy (omega,u,v). We now determine the exact phase constraint at fixed physical time, and how fast the remaining phase information is lost. This is a theorem about the stated finite graph, not a claim about psychology.

Take G=(Z/q)^3, q>=2. The increments of ordinary, insight and flow return loops are D=(1,0,0), I=(1,1,0), F=(1,0,1). Each ordered completed history of total physical length N is given equal weight. Write rho in (0,1) for the positive solution rho^4+2rho^3=1, and a_N for the number of histories of length N. We consider sufficiently large N, so a_N>0.

## Exact fixed-clock obstruction and attainable states
The elapsed-time homomorphism is L(omega,u,v)=4omega−u−v mod q, so all endpoints have L=N. Conversely every endpoint of this affine plane is attained once N>=16q: choose the three route counts d,i,f in 0..q−1 realizing the phase. Their time is n0=4d+3i+3f<=10(q−1) with N−n0 divisible by q. Since all integers >=6 are 3α+4β with α,β nonnegative, add multiples of q to the route counts to reach N. Thus the physical time shell has exactly q² attainable phase marks, not q³. At q=2 the persistent bit is u+v=N mod2, regardless of history. The other two bits can mix.

## Character proof of mixing
For a character chi of G, the Fourier-weighted count is the coefficient at z^N of
```
1/[1−chi(D)z^4−(chi(I)+chi(F))z^3].
```
By the triangle inequality the closest possible pole is at |z|=rho. Equality requires every monomial phase +1: if z=rho exp(i theta), then chi(D) exp(4i theta)=chi(I) exp(3i theta)=chi(F) exp(3i theta)=1. Equivalently chi(I)=chi(F) and chi(D)^3=chi(I)^4. Because 3 and 4 are coprime, the solutions in qth roots are chi(D)=w^4, chi(I)=chi(F)=w^3 for a qth root w (indeed w=chi(D)/chi(I)). These are exactly the characters of L. For them the Fourier weighted count is exactly w^N a_N. All other characters have strictly smaller exponential growth.

There is a uniform quantitative gap. Put delta_D,delta_I,delta_F in [−pi,pi] for the three monomial arguments on |z|=r. For a non-L character either chi(I)/chi(F) is a nontrivial qth root, forcing some |delta|>=pi/q, or chi(D)^3/chi(I)^4 is a nontrivial qth root, forcing some |delta|>=2pi/(7q) (the angular theta cancels). Thus at r>=rho,
```
sum weights*(1−cos delta) >= rho^4 * 8/(49q²),
```
using 1−cos x>=2x²/pi². On r<=1 the derivative of r^4+2r³ is <=10. Choose c0>0 small absolute, for example rho^4/245, and r_q=rho+c0/q²<1. Then on |z|=r_q the real part of the denominator is bounded below by a positive absolute multiple of q^(-2). Cauchy's coefficient estimate gives |weighted count|<=C q² r_q^(-N), uniformly in all non-L characters.

The unweighted generating function has a simple positive dominant pole at rho; equality on the radius requires exp(3i theta)=exp(4i theta)=1, hence theta=0. Therefore a_N~a rho^(-N), a=1/(4rho^4+6rho³)>0. Fourier inversion on G shows that the L-characters produce exactly the uniform law U_N on L=N. Every remaining character is bounded after normalization by C q² (rho/r_q)^N. In particular every point probability differs from 1/q² by at most C q² exp(−cN/q²); total variation is at most C q^4 exp(−cN/q²), using the q² supported points. Fixed-q convergence is exponentially fast, and time O(q² log q) suffices uniformly for vanishing error.

## A sharp obstruction at the diffusive scale
Choose the non-L character chi(D)=1, chi(I)=exp(2pi i/q), chi(F)=exp(−2pi i/q). Its generating denominator is 1−z^4−2cos(2pi/q) z³. For large q the positive pole r satisfies
```
(r−rho)/rho = (2pi/q)^2 / (4rho+6) + O(q^(-4)).
```
This follows by implicit differentiation of r^4+2cos(delta)r³=1 at delta=0. The dominant pole stays simple and the other finite roots remain uniformly separated in modulus for sufficiently small delta, by continuity and the unweighted uniqueness just proved. The coefficient prefactor converges to a. Consequently as q→∞ and N/q²→s in (0,infinity),
```
E chi(endpoint) -> exp(−4pi² s/(4rho+6)).
```
The uniform law on L=N has expectation zero for this character, so TV is at least half this positive limit. Hence no uniform mixing time o(q²) exists: the diffusive scale is intrinsic, although the upper bound currently has an extra log q. The marked physical time is essential; without it one would incorrectly predict mixing on all of G.

## Connections
[First-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) preserves the complete return word; [signed carry budgets](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) preserve a primary coordinate; [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) preserve the missing named direction. The peer's [signed carry finite-state language](https://app.slack.com/archives/C0CR5PHT4LR/p1798488349050489) distinguishes physical word time from a carry residue. Here the time constraint is exact and the loss of the remaining marks is diffusive in q. The model does not establish Collatz or Chan-Pak: no orbit independence or unrestricted count-generation assertion is made.
