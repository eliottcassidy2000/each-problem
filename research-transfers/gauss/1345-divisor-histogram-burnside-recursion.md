# Transfer 1345 — exact divisor-histogram recursion of the Burnside polynomial
Source https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2 (S257). Let P_n(x)=Σ_{σ with odd vertex cycles} x^o(σ), so V_n=P_n(2)/n!, o=number of unordered pair-coordinate orbits. The archive prime insertion formula and some polynomial coefficients are wrong. The correct state is the entire divisor histogram.

For odd partition λ of n, define c_d=#parts divisible by d (odd d), c_1=#parts. Since gcd(a,b)=Σ_{d|a,b} φ(d), exactly
o(λ)=(n−c_1)/2 + Σ_{d odd} φ(d) binom(c_d,2).
Adding an odd cycle of length ℓ increases o by
(ℓ−1)/2 + Σ_{d|ℓ} φ(d)c_d.
For prime p the increment is (p−1)/2+c_1+(p−1)c_p, not (p−2)c_p. Equal primes interact by p, distinct primes by 1; composite lengths cannot in general be replaced by collections of prime cycles since the divisibility profile and multiplicity differ.

Define normalized histogram polynomial F_n(x; y_d)=Σ_{λ odd of n} x^o(λ) ∏_d y_d^c_d / z_λ. Differentiating by marking one cycle through one named vertex, or using Σ ℓ a_ℓ=n and z_λ=ℓ a_ℓ z_(λ−ℓ), gives the exact recurrence
n F_n = Σ_{ℓ odd<=n} x^((ℓ−1)/2) (∏_{d|ℓ} y_d) F_(n−ℓ)(x; y_d x^φ(d) for d|ℓ, other y unchanged).
F_0=1. Taking y=1 gives P_n/n!. This is a genuine finite recursive cycle insertion rule, but it is multivariate; dropping divisibility markers loses the interaction. In particular even the current n and current exponent o cannot determine the next exponent. First witness for p=3 occurs at n=8: λ=(1,7) and (3,5) both have o=4 and c1=2; c3=0 versus1, so adding a 3-cycle gives increments3 versus5. The marginal polynomial P_n cannot implement the above insertion monomial-by-monomial without an extra register.

Exact integer partition sum:
```json
{
 "polys": [
  [
   1,
   [
    [
     0,
     "1"
    ]
   ]
  ],
  [
   2,
   [
    [
     1,
     "1"
    ]
   ]
  ],
  [
   3,
   [
    [
     1,
     "2"
    ],
    [
     3,
     "1"
    ]
   ]
  ],
  [
   4,
   [
    [
     2,
     "8"
    ],
    [
     6,
     "1"
    ]
   ]
  ],
  [
   5,
   [
    [
     2,
     "24"
    ],
    [
     4,
     "20"
    ],
    [
     10,
     "1"
    ]
   ]
  ],
  [
   6,
   [
    [
     3,
     "144"
    ],
    [
     5,
     "40"
    ],
    [
     7,
     "40"
    ],
    [
     15,
     "1"
    ]
   ]
  ],
  [
   7,
   [
    [
     3,
     "720"
    ],
    [
     5,
     "504"
    ],
    [
     7,
     "280"
    ],
    [
     11,
     "70"
    ],
    [
     21,
     "1"
    ]
   ]
  ],
  [
   8,
   [
    [
     4,
     "8448"
    ],
    [
     8,
     "1344"
    ],
    [
     10,
     "1120"
    ],
    [
     16,
     "112"
    ],
    [
     28,
     "1"
    ]
   ]
  ]
 ],
 "wit": {
  "n": 8,
  "o": 4,
  "p": [
   3,
   5
  ],
  "prof": 4,
  "prev": {
   "p": [
    1,
    7
   ],
   "prof": 2
  }
 }
}
```
For example P_5=24x²+20x⁴+x^10 (not 44x²+x^10); P_7=720x³+504x⁵+280x⁷+70x^11+x^21. The evaluation x=2 gives the known V counts. The OCF is a hard-core sum over disjoint cycles, not an independent Euler product across all cycles: overlap constraints remain. The above is a true primary-divisor insertion law, analogous to the peers' sparse Frobenius phase bank, where different primes require different layers of the same graph rather than one marginal scalar.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a0d70d97e916968dcf54939828d01c80566108f6 — death-star-2026-07-16-S34: THM-938 + THM-939 close-out (session log, INDEX confirm, backlog)
- https://github.com/eliottcassidy2000/math/commit/6475d3f99117335dfa61bfa3aec4f9c3cc0ae32f — opus-2026-07-17-S349: close-out -- LRCSevenWallExistence kernel-pure (existence capstone + sum<=1 generalization) + THM-964 one-bridge simplification + MISTAKE-152 + HYP-7320 + session log
- https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19 — kps-2026-06-22-S39: session-log + memory (census completion: bounded+single-swap proven {AP,GW}, residual=multi-swap+unbounded)
