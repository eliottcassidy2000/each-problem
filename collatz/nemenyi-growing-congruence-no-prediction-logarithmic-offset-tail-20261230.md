# A growing-modulus and growing-window consequence of affine synchronization

## Theorem
For the positive shortcut T_+(n)=n/2 on even n and (3n+1)/2 on odd n, let a label f on positive integers be constant under synchronous coalescence: if T_+^k(n)=T_+^k(m) for some common k then f(n)=f(m). Examples are a named cycle-basin label (with a separate label for nonconvergence), or a phase observable satisfying f(T_+ n)=omega f(n) with omega nonzero.

Uniformly for integer shifts 0<=h<=H and X>=3,
\[
\frac{\#\{n\le X:f(n+h)\ne f(n)\}}{X}
\le C\left(\frac{1+\log(1+H)}{\sqrt{\log X}}+
\frac{1+\log^2(1+H)}{\log X}+X^{-1/2}\right).
\]
In particular for H=exp(o(sqrt(log X))) the right side tends to zero. This is stronger than summing the adjacent-shift failure H times.

**Growing congruence no-prediction theorem.** Let U be uniform on the integers 1,...,X and q<=exp(o(sqrt(log X))). The total variation distance between (U mod q,f(U)) and the product of uniform residue mod q and the actual empirical law of f(U) tends to zero, uniformly over all label maps as above. No existence of a limiting basin proportion is assumed. In particular no classifier from that growing residue bank has accuracy above the best constant label predictor by more than o(1). The statement also holds for joint labels, even if the number of categories grows; on each prefix the law has finite support.

## 1. A logarithmic return budget

Use the [almost-sure affine join drift](https://github.com/eliottcassidy2000/each-problem/commit/b965642a4a7a487380562df1534df62dea5d2774) and the [sharp physical tail](https://github.com/eliottcassidy2000/each-problem/commit/ee8af5662415779091513011c961ef87b672ea5e). Write u=c/3^d,V=|u|^s with a=2^-s,b=(3/2)^s,lambda=(a+b)/2<1 for fixed 0<s<1. On zero-gap arrivals, E[V'|V]<=rho V+D, rho=ab<1, with absolute constants for fixed s. The previous tail proof bounds expected return count by O(1+V); here a different Lyapunov coordinate improves the entrance dependence.

Choose K>=e and choose rho<r<1. L(V)=log(K+V) and W(V)=log^2(K+V) are increasing concave (W''=2(1-log(K+V))/(K+V)^2<=0). By Jensen, for sufficiently large V, K+rho V+D<=r(K+V), hence
\[
 E[L(V')]-L(V)\le\log r<0,\qquad
 E[W(V')]-W(V)\le 2\log r\,L(V)+(\log r)^2.
\]
Choose a finite set F of zero-gap integer offsets containing every exception. Enlarge it if necessary. Outside F the first inequality gives a constant negative drift, the second is <=-kappa L(V) for some kappa>0. Inside F both expected changes are bounded.

The prior explicit finite parity itineraries to absorption give a common L0-return trial and success probability epsilon>0 from F. After a failed trial, the expected V (unconditionally on failure) is bounded uniformly by the original fractional drift, hence expected L is uniformly bounded. The first inequality at a stopped first visit to F gives expected return-count duration O(1+L(V)). Summing finite trials with geometric failure probabilities gives
\[
 E R\le C(1+L(V_0)).
\]
Summing the second drift over the killed return chain to absorption (truncate first, set V=0 after absorption, then take limits) gives
\[
 E\sum_{r<R} L(V_r)\le C(1+W(V_0)+E R)\le C'(1+L(V_0)^2).
\]
At d=0,c nonzero, the physical waiting length v2(c) is <=log2|c|=log V/(s log2) when |c|>=1, and there is one exit mismatch. Thus the total expected zero-gap physical cost is O(1+log^2(1+|c|)) before absorption.

## 2. Uniform initial-offset transport and physical tail

For a positive initial gap i, a useful extra bound is that the fractional moment on the first zero-gap arrival is <= V_initial+C uniformly in i. In the positive-gap embedded chain, the product of mismatch factors A at direction steps has E A=lambda<1. Stop at 0; its expected product is <=1 by the nonnegative supermartingale stopping argument. Additive costs per embedded step are uniformly bounded by the pre-mismatch proof. For a terminal suffix of length k>=1, its starting height h<=k and the Green function is G(i,h)=2 min(i,h)<=2k. Hence the expected product along such suffixes is <=2k lambda^k, uniformly in the initial gap. Summing proves the claimed moment bound. Concavity of L and W therefore gives the same logarithmic return and zero-gap cost estimates in terms of the initial normalized offset.

Now repeat the sharp height cutoff H0: reaching height H0 before absorption costs probability <=(i+ER)/H0; expected physical cost stopped before it is O(H0(i+ER)+expected zero-gap cost), by the summed valuation register. Choose H0 near sqrt N when i<sqrt N (otherwise use the trivial probability bound). With t=|c|/3^i this yields the uniform bound
\[
 \Pr_{i,c}(T>N)\le C_s\left(\frac{1+i+\log(1+t)}{\sqrt N}+
\frac{1+\log^2(1+t)}{N}\right).
\]
For the shift relation (i,c)=(0,h) this is the key logarithmic rather than power dependence on h. It uses no independence between physical durations and return count.

## 3. Finite integer prefixes, arbitrary label

Reflect x to -x to transfer the minus shortcut theorem to T_+. For each integer h>=0, the affine synchronous join certificate by N steps is a literal union of residue classes modulo 2^N, since all input simultaneous parity words through N are so determined. Its failure density is bounded by section 2 with i=0,c=-h (or h on the minus side). Each residue has count among 1,...,X within one of X/2^N. Therefore the counting bound is Haar failure times X plus at most 2^N. Choose N=floor((log2 X)/2), giving the theorem. A failure of the label equality is a subset of this certificate failure set, independently of the label cardinality.

## 4. Growing windows and growing congruence classifiers

Let delta denote the uniform bound on nonmatching pairs for h<H. Average over U uniform on 1,...,X and h uniform on 0,...,H-1. The expected fraction of the H forward-window labels different from its anchor f(U) is <=delta. By Markov, except on at most sqrt(delta) fraction of anchors, the anchored label fills at least 1-sqrt(delta) of its length-H window. This proves near-homogeneity of almost all sliding windows of stretched-exponential length in sqrt(log X). It is not a claim of wholly constant intervals or that a given basin is the majority.

For the congruence statement, let J be uniform on 0,...,q-1 independent of U. The pair ((U+J) mod q,f(U)) has exactly the product distribution of uniform residue and the empirical label law. Changing f(U) to f(U+J) costs at most delta in coupling distance. Changing U+J back to U in both coordinates costs at most (q-1)/X, since the TV distance between uniform 1,...,X and its translate by j is <=j/X. Thus
\[
 d_{TV}(\mathcal L(U\bmod q,f(U)),\ \mathrm{Unif}(\mathbb Z/q)\otimes\mathcal L(f(U)))\le\delta+(q-1)/X.
\]
This controls averaged prediction even for growing q and arbitrary classifiers, unlike individual fixed-class estimates whose errors multiply by q. For example q<=exp((log X)^alpha), 0<alpha<1/2, gives O((log X)^(alpha-1/2)) for both the mismatch rate and the TV error.

## Connections and limits

The [negative-shadow potential](https://github.com/eliottcassidy2000/math/commit/84e232fc2a3a7b8a2828325d0dea21920ac39319) distinguishes a state-dependent invoice from a fixed horizon; logarithmic reparametrization prices the actual starting relation here. The [dense-null exceptional roots](https://github.com/eliottcassidy2000/math/commit/ef315cb4e6246da6c834d0dc914dacb730d06b46) warn that density-one conclusions do not exclude individual integer exceptions. The [affine tie rails](https://github.com/eliottcassidy2000/math/commit/79187ce5de4be4cbd6bd042e182bffebf2a9bfc2) preserve marked congruence conditions across varying inputs. The [fixed-bank and adjacent-window result](https://github.com/eliottcassidy2000/each-problem/commit/688a9dbd64cc3c43a6b8b0b38ae8231c786d7815) is the motivating earlier special case. No positive basin proportion, pointwise convergence, or universal Collatz theorem is asserted.
