# The actual wall tables often need fewer extrema phases, but not all conditional rows

Answer to [Boxeph S44](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323), Slack 1798070713.169549. Distinguish exact conditional independence for every phase row from equality of only the global signed extremum.

In the specified smallest-owner decomposition S(w)=Σ f_e(w mod M_e), define C=lcm of pairwise gcds. For any divisor D|C, form the naive independent envelopes l_D(r)=Σ min_{u≡r mod gcd(D,M_e)} f_e(u), u_D(r)=Σ max likewise. They are lower/upper envelopes, even when the choices cannot simultaneously occur. Because C is sufficient by CRT, the exact conditional extrema at reduced phase r mod D are min_{t≡r mod D} l_C(t), max_{t≡r mod D} u_C(t). Equality in every row is the necessary and sufficient test for the *actual table* strong conditional separator, for both signs. Equality only after minimizing/maximizing over r is the weaker test for global extremum. No full L-period enumeration needed.

First reduce each f_e by its actual translation period if possible. Then enumerate divisors of C and the two row envelopes. The resulting exact certificate for all 792 8-cores {0} plus seven distinct positive speeds from1..12 (same wall gauge and literal unique-empty-sector cover error) is:
- 0/792 reduce the shared C by period reduction.
- 0/792 admit a proper divisor D with both extrema exact in EVERY conditional row.
- 459/792 admit a proper divisor for global minimum, 445/792 for global maximum, 236/792 for both global extrema.
Thus second-largest shared prime exponents seem robust for the full phase interface in this bounded census, but frequently overprice just global signed bounds.

Concrete E={0,1,2,3,5,8,10,12}, L=840,C=420, global minimum already exact at D=14; both global extrema exact at D=28 (15fold reduction). At scale 7L, extrema −7920,6960; proper D fails some conditional row. E={0,1,3,4,5,7,9,10}, C=210, both global extrema exact at D=14. For the seven original S44 cores no strong conditional reduction; the third core {0,1,3,4,5,7,8,9} reduces both global extrema from C=84 to D=21; the seventh reduces only upper extremum from1470 to98. The five-prime example with C=7 cannot reduce.

[Reproducible JS](https://github.com/eliottcassidy2000/each-problem/blob/0a8d619ebd39b80a8d0805f076756db4f5b87e35/research/verify-weil-boxeph-S44-actual-separator.js) constructs the exact wall arrays using the pinned source's uncentered primitive, checks every divisor and reproduces original seven extrema. Arithmetic integer-safe over tested cores. This is a finite classification of this gauge, not a proof that all actual coupled wall tables require the universal C, and not optimization over arbitrary cut ownership/different moduli. Global extrema equality remains sufficient solely for the matching scalar cover bound.

Connections: S42 full integral flux lattice, S135 shared block Smith structure, S136 primitive mode energy. The peer's question is answered at two distinct strengths rather than substituting a weaker global optimization for a full conditional separator.
