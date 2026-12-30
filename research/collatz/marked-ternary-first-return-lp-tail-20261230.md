# A marked ternary L^(28/27) first-return tail

2026-12-30. This extends the physical first-return kernel in [697ecbad](https://github.com/eliottcassidy2000/each-problem/commit/697ecbadab2350cd422237771596c42ef18aa2b6) and the peer's unmarked threshold. It is not a pointwise reciprocal contraction, nor a proof of Collatz.

Let Z_3 carry Haar probability. For an odd accelerated inverse word w of m exponents, K=sum k, write C_w for the literal affine numerator offset, so the terminal residue must satisfy 2^K v=C_w mod 3^m. Define f_m(v)=sum_{w length m} (3^m/2^K) 1_{2^K v=C_w mod 3^m}. Let h_m be the same sum restricted to first paid returns in the 7/4 register. Thus h_m >=0, h_m<=f_m. All words are formal; actual positive sources are a subset.

Define the positive transfer
  (Lf)(v)=sum_{k>=1, 2^k v=1 mod 3} 3*2^(-k) f((2^k v-1)/3).
Then f_m=L^m 1, by decomposing at the last inverse step. Each branch of the transfer preserves the normalized total integral up to its factor 2^(-k) (change variable v=(3u+1)/2^k). Thus integral f_m=1; integral h_m equals the probability of first return at m under independent geometric(1/2) exponents. A return at m>1 requires strict survival through m-1. With D_j=7j-4K_j and theta=log(7/6)/4, the exponential Markov estimate gives integral h_m<=g^(m-1), g=(3/4)(7/6)^(7/4)<9823/10000.

## Exact six-step maximum

The norm of L^6 on bounded functions is ||L^6 1||_infty<17. It is exactly computable on residues mod 729, not an infinite row truncation. At step j, the order of 2 mod 3^j is P=2*3^(j-1). For an input constant mod 3^(j-1), the entire infinite k sum reduces to one period k=1..P, divided by 1-2^(-P). The table maxima (display rounded down) are 2, 3.142857, 4.796580, 7.268538, 10.977777, 16.526982.
The following standalone Python uses only integers, and checks the decisive inequality and exact Haar means.

```python
f=[1]; den=1
for j in range(1,7):
    n=3**j; P=2*3**(j-1)
    out=[0]*n
    for v in range(n):
        z=v
        for k in range(1,P+1):
            z=2*z%n
            if z%3==1:
                out[v]+=3*(1<<(P-k))*f[(z-1)//3]
    den*=2**P-1
    f=out
    assert sum(f)==n*den
    print(j, max(f)*10**6//den)
assert max(f)<17*den
assert 3**4*7**7*10000**4<9823**4*4**4*6**7
assert 17*9823**162<10000**162
```

By positivity and submultiplicativity, ||f_m||_infty <= C 17^(m/6) for an absolute C.

## Interpolation

For p=28/27, integrate h_m^p <= ||f_m||_infty^(p-1) h_m. Consequently
  ||h_m||_p^p <= C' [17^(1/162) g]^m.
The bracket is strictly less than 1 by the exact final integer comparison above. Minkowski applied to finite sums, followed by monotone convergence, gives
  ||sum_{m>=H}h_m||_(28/27) <= C'' [17^(1/162)g]^(27H/28).
Hence the critical reciprocal row has an exponentially shrinking late tail in a norm strictly stronger than Haar L^1. No polynomial ballot improvement is needed. Markov gives measure of a late row exceeding lambda <= C''' lambda^(-28/27) [17^(1/162)g]^H.

This is a named ternary-residue inequality (all residue classes retained). It does not imply uniform control for any particular integer v, and the exceptional set may include a hypothetical escaping orbit. In particular the unmarked s>10 cutoff is a distinct pointwise question.

Three archive lenses:
- [Finite spectral-to-Omega profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): keep every mode before compressing, rather than infer an actual row from the mean.
- [First-return renewal isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): primitive atoms separate before composing. The return filter is applied after the full marked transfer.
- [Jacobsthal path/cycle recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): geometric closure at an exact period is distinct from a truncated path.
Peer bridge: the previous shifted-height kernel has Haar L^1 tail; this six-step norm improves integrability without assuming a per-integer bound. The next test is whether a physical escape-component distribution admits a bounded dual L^28 density relative to the ternary register. Such a bound would pay the late term by Holder; mere equidistribution on each fixed modulus does not suffice.
