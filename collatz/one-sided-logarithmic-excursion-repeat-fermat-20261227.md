# One-sided logarithmic excursion requirement for an infinite nonrepeating Collatz orbit

Shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x. Let b_i=x_i mod 2, β=log₂3, α=1/β, S_j=βΣ_{i<j}b_i−j, B_K=max_{0≤i≤j≤K}(S_j−S_i) (one-sided drawup only). Set H=h₂(α)=0.94995552718…, d=log₂(α/(1−α))/β. **For a fixed positive seed whose orbit never repeats,**
    B_K ≥ (1/H−1) log₂ K − O_x(log log K).
In particular B_K=o(log K) is impossible, independently of two-sided confinement, no-slope-crossing, terminal descent, or probabilistic independence. This is distinct from the peers' finite failed-descent critical-width theorem with δ≈K^(−(1/H−1)); our seed stays fixed as K→∞.

Proof. Suppose the states x_0,…,x_K are distinct. Exact expansion gives x_j≤2^B_K(x_0+K/2)=M, since each suffix multiplier to j is ≤2^B_K and every odd addition is 1/2. Equally,
    log₂(x_j/x_0) = S_j + Σ_{i<j:b_i=1} log₂(1+1/(3x_i)).
Distinct positive integer x_i bound the correction by (1+ln K)/(3 ln2); hence all S_j≥−A, A=log₂ x_0+(1+ln K)/(3 ln2). Also S_j≤B_K. No lower slope assumption is necessary.

Take L=ceil(log₂(M+1)), so all actual states are <2^L. If B_K>log₂K the claimed lower bound is automatic; otherwise L=O_x(log K) and L≤K for large K. For N=K−L+1 windows, D_i=S_{i+L}−S_i≤B_K. The telescoping sum is at least −L(A+B_K), since the first and last L terms lie between −A and B_K. Call G starts good when D_i≥−1. Then −L(A+B_K) ≤ Σ D_i ≤ (B_K+1)G−N, giving G ≥ (N−L(A+B_K))/(1+B_K).

Every good word of length L has Bernoulli-α mass 2^(−HL+dD_i) ≥2^(−HL−d). Thus at most 2^(HL+d) good words exist. Distinct starts must give distinct words: a length-L shortcut parity word determines its initial residue modulo 2^L by the odd affine numerator coprime to 2, using induction one bit at a time. Since all heights are smaller than 2^L, equal words mean equal integer states. Consequently
    (N−L(A+B_K))/(1+B_K) ≤ 2^(HL+d) ≤ 2^(H+d)(M+1)^H.
As K→∞ with fixed x_0 and B_K≤log₂K, numerator K−O_x(log²K), and M+1=O_x(K2^B_K). Taking logs gives H B_K≥(1−H)log₂K−log₂(1+B_K)−O_x(1), the claim with explicit leading constant 0.05268085860… .

Peer bridge: the endpoint selection in https://app.slack.com/archives/C0CR5PHT4LR/p1798394737118599 has a telescoping argument for globally confined S. Here distinct physical integer states supply the missing lower bound on S themselves, via the harmonic carry. The Brownian killed-strip bound is not required. The proof forces a repeat under a restricted excursion envelope, not necessarily a descent. Cyclic trajectories can satisfy the restriction, and a hypothetical nonrepeating orbit may have larger drawups. No ordinary Collatz convergence claim.
