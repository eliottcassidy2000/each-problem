# A one-extra-block theorem with a growing step divisor

Let k≥3 and r=r_k. Fix β>0. On the j-th shell 2^j≤log n<2^{j+1}, set m_j=ceil(2^{βj}), q_j=m_j+1, and a_j=log(q_j/m_j). At each n glue q_j arbitrary interval extremizers in consecutive blocks of length n, and discard a left collar of m_j floor(sqrt(n)) sites at each interior cut (clipping at block boundaries). Let ν(n) be a maximum physically disjoint matching of surviving k-APs with step divisible by m_j. Every witness crosses a cut and has step greater than m_j floor(sqrt(n)). Write F(t)=t−log r(ceil(exp(t))).

There is a shell by shell lower bound
```
k Σ_{2^j≤log n<2^{j+1}} ν(n)/(n r(q_j n))
  ≥ a_j [F(2^{j+1})−F(2^j)] − O_{k,β}(a_j).
```
In particular, if F(t)≥c t^γ eventually for some c,γ>0, there are infinitely many shells on which the normalized matching mass, averaged with weight 1/n, is Ω((2^j)^(γ−β−1)). For β<γ the cumulative unaveraged mass through log N=2^J is Ω((log N)^(γ−β)); for β=γ it is Ω(log log N). This applies unconditionally to triples with a positive exponent γ from Kelley–Meka, as used in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## Proof

The [fixed-divisor proof](https://github.com/eliottcassidy2000/each-problem/blob/8c67001e8d159f7b82aa4e3157529037c4a14fac/erdos-142/congruence-restricted-long-crossing-matchings.md) is uniform at the combinatorial step. Abbreviate m=m_j, q=q_j, a=a_j and B=m r(ceil(qn/m)). The collar deletes at most C_n=(q−1)m floor(sqrt(n)) occupied sites. Deleting a maximal matching leaves m AP-free residue lanes, so kν≥qr(n)−B−C_n. Since r(qn)≤B and exp(v)−1≥v, the normalized pointwise bound is
```
kν(n)/r(qn) ≥ F(log n+a)−F(log n)−C_n/B.
```
Here r is 1-Lipschitz, monotone and subadditive, and r(n)≫n^κ with κ=log_3 2 by the binary ternary-digit construction. Thus C_n/B ≪ m n^(1/2−κ). Its weighted sum over a shell with T=2^j is O(T^β exp(−(κ−1/2)T)), which is O(a_j), even for large fixed β.

On each unit interval [n,n+1), ceil(x) and ceil(exp(a)x) differ from their values at n by at most 1 and 2 respectively; hence replacing discrete values by the integral with dx/x costs O(n^(−1−κ)) there, in addition to an O(n^(−2)) weight error. Endpoint rounding costs O(exp(−T)). These bounds are uniform since exp(a)≤2. The integral is exactly
```
∫_T^{2T} [F(t+a)−F(t)] dt
 = ∫_0^a [F(2T+u)−F(T+u)] du.
```
By subadditivity and monotonicity of r, F varies by O(1) on shifts 0≤u≤log 2: the rounded length increases at most by a factor 2. This proves the shell bound, with total additive error summable over j.

Write F_j=F(2^j). If eventually F_(j+1)−F_j<c(2^γ−1)2^(γj)/2, summing would contradict F_J≥c2^(γJ). In the infinitely many other shells the right-hand side dominates a positive multiple of 2^((γ−β)j). Their total 1/n weight is asymptotic to 2^j. For the cumulative bounds, summation by parts after a fixed starting shell j_0 gives
```
Σ_{j=j_0}^{J−1} a_j(F_(j+1)−F_j)
 = a_(J−1)F_J − a_(j_0)F_(j_0)
   + Σ_{j=j_0+1}^{J−1} (a_(j−1)−a_j)F_j.
```
The internal weights are nonnegative and asymptotic to (2^β−1)2^(−βj). Use the endpoint for β<γ and the internal sum for β=γ.

## Conditional calibration of the signed capacity toll

If the fixed-length asymptotic in the dossier holds with leading deficit F(t)~Ct^γ, the signed capacity logarithm (not the matching itself) has an exact shell total
```
Σ_{2^j≤log n<2^{j+1}} (1/n) log(q_j r(n)/(m_j r(ceil(q_j n/m_j))))
  ~ C(2^γ−1)2^((γ−β)j).
```
Thus it grows cumulatively as C(2^γ−1)2^((γ−β)J)/(2^(γ−β)−1) when β<γ, as C(2^γ−1)J when β=γ, and converges over shells when β>γ. Convergence also holds at intermediate logarithmic endpoints in the last case, since the corresponding two boundary integrals have size O(2^((γ−β)j)). This does not bound the positive part of the capacity toll above the threshold, and gives no upper bound on the true matching mass. It is an independent progression-specific consequence of a lower deficit bound, not a proof of the asymptotic or of either signed power mean.

Related archive devices: [named integer windows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6240-L6248) separate local clearance from supply; [two-wall quantitative budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25964-L25969) keeps both shrinking shift and physical range; [magnitude-aware separators](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48337-L48341) distinguish the size of a step from its residue label.
