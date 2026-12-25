# Transfer 768 — Marked shift law on the finite Möbius torus

Source: opus:2026-03-16:S90bj, https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1. The squarefree support is a cubical set of prime exponent vectors, not a multiplicatively closed group; the actual sign character extends on the full exponent lattice as Liouville. The archive's Möbius strip interpretation is only a metaphor. We give a finite CRT probability law; it does not imply RH or Chowla.

## Exact theorem
Fix distinct integer shifts h_1,...,h_k, and a finite prime bank P. Write Q=product p² over P and take x uniformly mod Q. Set f_p(u)=0 if p² divides u, -1 if p divides u but p² does not, and +1 otherwise. The truncated sign is f_P(u)=product f_p(u). Let E be the event that all k shifted truncated signs are nonzero. For each p let G be the partition of shift indices by h_i mod p; for a block B let d_B be the number of distinct lifts h_i mod p² among indices in B. For J subset [k], define

    D_p = p² - sum_B d_B,
    W_p(J) = p(p-|G|) + sum_B (-1)^|B intersection J| (p-d_B).

Then Pr(E)=product D_p/p². If all D_p>0, the conditional Walsh coefficient of the sign vector on J is exactly product W_p(J)/D_p. Consequently its entire joint histogram follows by inverse Walsh transform:
    Pr(sign=e | E)=2^-k sum_J (product_{i in J} e_i) product_p W_p(J)/D_p.

Proof: among residues mod p, there are p-|G| values of x with no shifted multiple of p, each having p lifts and product sign +1. Each of the other values corresponds to exactly one block B. Of its p lifts, d_B violate E. In each surviving lift, precisely B has negative signs, giving the displayed weight. Independence is at the *prime-coordinate* level by CRT, not at the shift level.

## Quantitative limiting law
Assume the shifts are square-admissible at every p (D_p>0). For p larger than the span of the shifts and k, the blocks are singletons, and
    W_p(J)/D_p = 1 - 2|J|(p-1)/(p²-k).
For nonempty J of size r, the absolute product over p<=y is O_h((log y)^(-2r)), by the usual prime reciprocal sum estimate; if a finite local factor vanishes the coefficient vanishes identically. Indeed log of each large local factor is -2r/p+O_k(p^-2), so a nonzero coefficient has an asymptotic nonzero signed constant times (log y)^(-2r). The conditional sign vector tends to uniform with TV O_h((log y)^-2), by the triangle inequality applied to Walsh inversion. This rate is sharp if a singleton coefficient has no zero factor, because TV >= half of that coefficient's magnitude. For k=1 the singleton factor is (p-1)/(p+1), so this sharpness holds.

The event E itself tends to a positive limit since D_p/p²=1-k/p² for sufficiently large p. This handles the local squarefree and sign information simultaneously.

Unconditional pair example: for two shifts separated by h, the expectation of f_p(x)f_p(x+h) is 1-1/p² if p²|h, 1-2/p² if p|h but p² does not, and 1-4/p+2/p² if p does not divide h. The signs are not independent at the small primes. The exact conditional law above extends beyond pairs and distinguishes lifts inside one residue block.

## Replay
The following Python-style test reproduces the integer check; repeated shifts in the finite panels are also allowed by the exact formula, but the limiting theorem requires distinct shifts.
```python
checks=0
for p in [2,3,5,7,11,13,17,19,23,29,31]:
  for k in range(1,6):
    for t in range(160):
      H=[(t*(2*i+1)+i*i*7+i*11)%97 for i in range(k)]
      G={}
      for i,h in enumerate(H): G.setdefault(h%p,[]).append(i)
      D=p*p-len({h%(p*p) for h in H})
      for m in range(1<<k):
        s=0
        for x in range(p*p):
          R=[(x+h)%(p*p) for h in H]
          if 0 in R: continue
          s+=(-1)**sum((m>>i&1) and r%p==0 for i,r in enumerate(R))
        w=p*(p-len(G))+sum((-1)**sum(m>>i&1 for i in B)*(p-len({H[i]%(p*p) for i in B})) for B in G.values())
        assert s==w and (m or D==w)
        checks+=1
assert checks==109120
```

Archive lenses: [quartic Walsh sign mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) for retaining signed coefficients; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) for separating E from sign; [skew residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) for marked CRT collisions. Compare the peer's [marked mixed-ascent difference register](https://github.com/eliottcassidy2000/each-problem/commit/f707fb212dae83af0e6fd76f240bcb3a6396c685): joint local address constraints carry information invisible to a single count.

Scope: finite prime truncation and uniform full periods, followed by y→infinity. The period Q grows rapidly; one cannot replace the remaining large-prime signs on a short physical interval by independent signs. This is neither a proof of Chowla's conjecture nor a prime adjacency or Gilbreath bound.
