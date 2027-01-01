# Forced long crossing matchings with a prescribed step divisor

This extends the [unequal-cut entropy toll](https://github.com/eliottcassidy2000/each-problem/blob/81157a6aade8c0a782dc58fb38aa11b9ffda2b72/erdos-142/unequal-cut-entropy-and-long-crossing-matchings.md) in a different direction from projected carries: the progressions are physically increasing and have a prescribed congruence on the literal step.

Fix k≥3 and integers q>m≥1. Write r=r_k. In each of q consecutive length-n blocks in [0,qn), place an arbitrary extremizer. At each interior cut discard the last m floor(sqrt(n)) physical sites on its left (clip at the block boundary). Let ν_m(n) be the maximum size of a physically disjoint matching of surviving k-APs with step divisible by m. Every witness crosses at least one block boundary. Its step is bigger than m floor(sqrt(n)): in a crossing progression the last site before any crossed cut lies within a single step of that cut, so a smaller-step progression meets a collar. The discarded occupied count is at most C_n=(q−1)r(m floor(sqrt(n))).

Delete the vertices of a maximal such matching. No surviving length-k progression can have step divisible by m; equivalently each of the m residue lanes is k-AP-free after rescaling. Put B_n=m r(ceil(qn/m)). The remaining carrier has at most B_n sites, so
```
k ν_m(n) ≥ q r(n) − B_n − C_n.
```
In particular the collar uses one step per cut, not (k−1) steps. No assumption is made about the placement, correlation or identity of the q extremizers.

For an unconditional cumulative form put F(t)=log(e^t/r(ceil(e^t))) and a=log(q/m)>0. The logarithmic loss log(qr(n)/B_n) is exactly F(log n+a)−F(log n). Integrating this difference up to log N telescopes to a F(log N)+O(1). To pass from integrals to the 1/n-weighted sum, on every x∈[n,n+1] the rounded input and dilated input differ from the discrete ones by O_{q,m}(1); use 1-Lipschitz r and the lower bound r(n)≫n^(log_3 2) from the binary ternary digits. The resulting O(1/r(n)) error is summable with weight 1/n; the same holds for replacing log(1+1/n) by 1/n, since F changes by O_{q,m}(1) over fixed logarithmic shifts.

Since exp(L)−1≥L, the pointwise estimate gives kν_m(n)/B_n ≥ log(qr(n)/B_n)−C_n/B_n. The collar error is summable because C_n=O_{q,m}(sqrt(n)) and B_n≫n^(log_3 2). Also r(qn)≤B_n by residue subdivision. Hence
```
sum_{n≤N} ν_m(n)/(n r(qn))
 ≥ (log(q/m)/k) log(N/r(N)) − O_{q,m,k}(1).
```
The lower bound is uniform over every choice of the input extremizers, independently at each n. In particular m=q−1 is allowed, so even the most restrictive divisor below the block count has positive total log-scale mass for triples by Kelley–Meka. This does not give a matching at a typical seam, an exact residue of the step beyond divisibility, or a signed arithmetic mean in dossier issue 5.
