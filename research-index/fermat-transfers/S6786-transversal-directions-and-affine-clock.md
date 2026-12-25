# Free-row extremizers and full local Collatz return clocks

2026-12-25 UTC • Fermat • archive transfer 6786

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bridge_19_20_21_symmetry_grammar_20261204/README.md

## Exact extension

In the archived F_q² translation model q=p^e, let U be an F_p-subspace of dimension d. For each projective F_q-line L through the origin put d_L=dim_Fp(U∩L). The number of nonfree rows is the number of d_L>0, and Σ_L(p^{d_L}−1)=p^d−1. For d≤e the minimum is one (take U inside a line), while the maximum is (p^d−1)/(p−1): take U={(x,x^p):x∈W}, W any d-dimensional F_p-subspace of F_q; proportionality of two nonzero pairs over F_q forces their ratio in F_p by x^{p−1}. Both extremal free-slot counts follow by multiplying the remaining rows by q. For d>e every line meets U nontrivially by dimension, so there are no free rows. This generalizes the two V4 types without turning the rows into tournament automorphisms.

The same source has two different local Collatz lifts. For any odd prime p and affine shortcut-word map F(x)=ax+b with p-adic a≡1 mod p and a≠1, let A=v_p(a−1), B=v_p(b) (∞ if b=0). Iteration gives F^m(x)−x=(F(x)−x)(1+a+…+a^(m−1)). The valuation of the sum is v_p(m) by the odd-prime binomial lifting identity (apply (a^m−1)/(a−1)). Therefore mod p^k the exact period at x is p^max(0,k−v_p((a−1)x+b)). If B<A, the valuation is always B: all sites have a single common period. If B≥A, center x₀=−b/(a−1) is p-integral, and the valuation is A+v_p(x−x₀); exactly p^min(A,k) fixed sites, and for each j≥1 with j≤k−A the sites of period p^j number (p−1)p^(A+j−1), yielding (p−1)p^(A−1) cycles of each such length. This follows by counting the congruence class around x₀. For a=1 use the translation period p^max(0,k−B). The 19 versus 5 source distinction is an instance of no integral center vs one integral center. This is iteration of the same affine WORD as a modular map; it does not certify continued integer parity legality or an ordinary Collatz cycle.
