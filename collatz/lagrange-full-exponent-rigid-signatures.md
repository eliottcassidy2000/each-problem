# Every rigid signature has a full counting exponent in every small progression

Use the shortcut map T (odd step (3x+1)/2, even step x/2). On starts reaching 1 write H for first hitting time, A for odd departures before that time, and s=2A−H. This addresses [the rigid obstruction L6006](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6006_predecessor_join_obstruction/_proof.md). The quantitative statements use [Plasma's first visits in a narrow range](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2600-L2732) as an input; no independent verification of the full source is claimed.

Two such starts ever agree in both state and cumulative odd count at the same clock iff their s agree. After first arrival, the pair at time t≥H is governed by the parity of t−H and the count A+⌈(t−H)/2⌉. Equality of s gives both; a join at any time propagates to those clocks and forces s equal. Thus one minimal positive start in each signature class gives a rigid obstruction. A smaller start merging into a known visitor would itself be a visitor.

## Uniform simultaneous lower bound

Fix 0<c<3/4. Let S(X)=o(log X) be nonnegative and M(X)=X^o(1) at least one. For every integer |s|≤S(X), every m≤M(X) and every residue class a modulo m, there are

    X^(1−o(1))

distinct starts x∈(cX,X] of signature s in this class. For each X,s we can even fix a common first-hit time and odd count across all these classes. This gives the full exponent, not a positive proportion.

Indeed fix s and set H=2A−s. Take A the largest integer with

    Y=2^H/3^A = (4/3)^A 2^(−s) ≤ X.

Then Y>3X/4, A=(log X+s log 2)/log(4/3)+O(1), and A/H→1/2 uniformly. In the cited proposition take target 1 and B=⌈log₂ M(X)+√H⌉, so B→∞ and B=o(H). Its exponent is Hf(A/H) with f(p)=H₂(p)−p log₂3 and H₂ binary entropy. The source gives first visits at H with 0<log(Y/x)≪2^(−B), so all lie in the stated interval. Since f(1/2)=(log₂(4/3))/2, the count is at least 2^(Hf(A/H)−o(H))=X^(1−o(1)). No intersection over different signatures or residue classes is asserted. The factor 3/4 comes from a geometric mesh, not a proof that narrower shells fail.

## First positive representatives and the actual missing upper bound

Let m_s denote the least positive start with signature s. In particular **every** integer signature occurs. Let p*≈.609089768 be the positive zero of f and

    C*=(log 2−p* log 3)/(2p*−1)≈.1099721682

with natural logs. Then limsup_{s→+∞} log(m_s)/s ≤ C*. For any fixed 1/2<p<p*, set A=⌈ps/(2p−1)⌉ and H=2A−s. Now A/H→p. The same source supplies exponentially many witnesses below Y with log(Y)/s tending to (log 2−p log 3)/(2p−1); let p rise to p*. E.g., A=3s, H=5s already gives ≥(3125/2916)^(s−o(s)) witnesses below (32/27)^s.

Sharpness is not a free converse. Write Γ=limsup H(x)/log x over visitors x→∞. Then

    1/(liminf_{s→∞} log(m_s)/s) = [log(4/3) Γ − 2]/log 3,

interpreting 1/0 as infinity. Indeed the [uniform product bound for first visits](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2884-L2895) gives log x=H log 2−A log 3+O(1). Solve for s/log x and take a limsup. It is positive by the construction; any subsequence giving a positive limit has s→+∞, and replacing x by m_s increases that ratio. Conversely the minima themselves are visitors and escape every finite set. This proves the equality.

Consequently log(m_s)/s→C* iff Γ=1/(log 2−p*log 3), the visitor delay prediction discussed in the [source](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2918-L2946). This reformulation neither proves that prediction nor gives an upper tail on nonvisitors. In particular the first-arrival supply is compatible with very sparse individual signatures in density.
