# Effective modular tail capacity via a guarded residue chain
Rotation 129/5413, kind-pasteur 2026-11-06 S13. Source [letter](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef), THM-4888; build on session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md, which establishes an o(X) error, but explicitly gives no rate. All counts below are **parameters with multiplicity**, not distinct Hamiltonian-path values.

## Theorem
For a physical seed s=(h,R,e,d), R>d>0, write H(m)=h+Rm-dQ(m)-e(m mod 2), Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). Fix an odd modulus q>1, g=gcd(R,d,q), b in {0,1}. The number A of m>=0 with H(m)<=X, m mod2=b, H(m)=a mod q is zero if a!=h-eb mod g; otherwise
A=(g/q)c_b X+O_(s,q)(X^(1-delta_q)),
c_b=integral from b/2 to (b+1)/2 of du/(R-du).
There is an explicit positive delta_q for every q. In particular one can take delta_3=.154, delta_7=.059, delta_9=.132, delta_21=.056, delta_63=.052. This proves a power-saving decay of *representation mass* bias in precisely the four moduli tested in S13 (plus 3). The Poisson occupancy law and coverage by two root changes remain unproved.

## 1. Guarded full-state transport
Use states (x,y,z)=(m modulo q,Q(m) modulo q,m modulo 2). Append bit t by (2x+t,y+t(x+z),t), reducing the first two coordinates mod q. Uniform on 2q^2 states is stationary: for a target with last bit t, its old x is unique and for each old z its old y is unique. Also for a specified suffix, if (x,y) is uniform independent of old z, it stays uniform and the parity becomes the final suffix bit.

Let L=ord_q(2). The equal-length blocks 0^(L+2) and 0 1^L 0 bring the old parity to 0, end at parity 0, have identical x output, and differ by exactly -1 in y. Indeed the leading zero sets z=0 and doubles x; the run of L ones contributes (2^L-1)·2x+2^L-2=-1 mod q. Thus q-1 independent marked blocks let us select every y with x and z fixed. Append any suffix of length j with 2^(j-1)>=q. Its integer value can be chosen to achieve every requested final x and z: the suffix values of a fixed parity constitute an arithmetic progression of step 2 and length >=q. Its y increment is determined by its bits and the common x,z, not old y. Hence every state reaches every target with one word of length n=(q-1)(L+2)+j. The transition matrix P^n is bounded below entrywise by 2^-n. In particular P^n>=alpha Π, where Π is uniform and alpha=2q^2/2^n>0 (if alpha=1 the conclusion is immediate). This is a genuine uniform effective chain argument, not a numerical inference of mixing.

More generally compute a minimum integer path count M across all start/end pairs at some length n. Then alpha=2q^2 M/2^n, P^n=alpha Π+(1-alpha)K with K stochastic, Π stationary. Total variation from uniform after ell free bits is O_q(2^(-beta ell)), beta=-log_2(1-alpha)/n. We may decrease beta to any positive value <1 if necessary.

Exact count replay, n=40 (all counts <=2^40, hence exact integer arithmetic):
|q|M|alpha|beta|beta/(1+beta)|
|--:|--:|--:|--:|--:|
|3|60695941662|0.993647472|0.182461339|0.154306389|
|7|9253512553|0.824770023|0.062816962|0.059104215|
|9|6687578328|0.985335363|0.152287871|0.132161307|
|21|1011773965|0.811619099|0.060206885|0.056787864|
|63|108724294|0.784942536|0.055430147|0.052519011|
The following pseudocode computes the certificate; y initial 0 suffices since y-translations commute with every transition:
```python
def minpaths(q,n):
    M=2**n
    for x0 in range(q):
        for z0 in range(2):
            a={(x0,0,z0):1}
            for _ in range(n):
                b={}
                for (x,y,z),v in a.items():
                    for t in (0,1):
                        u=((2*x+t)%q,(y+t*(x+z))%q,t)
                        b[u]=b.get(u,0)+v
                a=b
            M=min(M,min(a.values()) if len(a)==2*q*q else 0)
    return M
```

## 2. One-sided interval coding improves the exponent
The old digit identity Q(m)=sum_j bit_j(m) floor(m/2^(j+1))+sum_j bit_j(m) bit_(j+1)(m) gives Q(m)=m u(m)+O(log(2+m)), where u is radical inverse. Restrict to m<=C_s X using R>d. Freeze the h0 low bits r modulo K=2^h0, h0>=1; u differs from its truncated value u_r by at most 1/K. Then H(m)=m(R-d u_r)+O_s(1+log X+X/K). Approximate its cutoff by m<=X/(R-d u_r). Across all suffixes, including parity restriction, the number of parameters whose status can change is O_s(X/K+K+log X): per suffix the uncertainty interval has length O_s(X/K+log X), and counting the fixed residue produces at most interval length/K+1. The affine map from (x,y) to R x-d y has uniform pushforward to the multiples of g; this proves the stated exact confinement.

In a fixed suffix r, write m=K j+r. The admissible j now form an ordinary initial interval [0,J] of length O_s(1+X/K). Decompose it into disjoint aligned binary intervals with at most one interval of each power-of-two length. Their fixed leading prefix, ell free bits, and fixed suffix r need no further wrap or global leading-bit partition; leading zeros cause no problem. The chain bound gives a discrepancy O_q(2^((1-beta)ell)) on each interval relative to uniform (g/q) of its total mass. Sum the geometric series for 0<beta<1: discrepancy O_(s,q)((1+X/K)^(1-beta)) per suffix. Hence total residue discrepancy
O_(s,q)(X/K+K+log X + X^(1-beta)K^beta)
for K<=X. Choose K dyadic comparable to X^(beta/(1+beta)). Both main errors equal O(X^(1/(1+beta))), and K and logs are smaller since beta<1. This is stronger than the symmetric freeze-two-ends estimate beta/(1+2beta).

The total parity-b count is c_b X+O_s(sqrt X) by the S206 Riemann-sum proof: choose K~sqrt X, count each r up to its affine cutoff, then the reversed h0-bit values form a uniform grid in the appropriate half. Thus delta=beta/(1+beta) proves the theorem. All constants are effective from the finite transfer calculation and slope R-d>0; no hidden asymptotic convergence of the occupancy process is assumed.

## 3. Interdisciplinary source roots and next move
* [March13 S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): GLMY circulant path-homology eigenspace uniformity, with unequal eigenvalues of the underlying tournament. Here the independently proved uniform stationary law is likewise insufficient to establish path-level statistics; the minimum path count pays the finite-time deficit. Cauchy's current S19b cycle polynomial counterexample similarly distinguishes entire path/long-cycle information from a dominant seam statistic.
* [June17 mac-mini S1](https://github.com/eliottcassidy2000/math/commit/5cd008af5da432c227053dffe861ca8b624980e1): lonely-runner open bands can cover full measure while leaving exact rational grid points. This explains why even quantitative positive mass in every residue cannot certify every odd Hamiltonian count. The guarded word construction protects discrete readouts, not individual targets.
* [July17 S337](https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249): formal LRC window+tail glue; the analogue here is fixed prefix, free mixing interval, exact suffix, with the boundary correction explicitly charged. Compare S200 dyadic guard blocks and S201 two-end digit net, but the one-end interval decomposition gives a better exponent.
* Next: transfer the same fixed-block technique to paired tail maps at unequal parameters, with equality of actual scalar value retained, not just residue equality. Occupancy requires this additional collision layer; neither a marginal power saving nor full modular image settles the finite-bank positive miss conjecture.
