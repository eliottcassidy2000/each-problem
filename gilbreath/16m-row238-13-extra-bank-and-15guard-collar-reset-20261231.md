# 13-extra finite certificate at row238, and reset census in the broader 15-guard language

Remove 157 and199 from the 15-extra bank 24bb65466b18f1fffec75fea852c05ab07a13a31. Same full finite tape model (base3,5,7, listed extras, no endpoint pin) and cap238:
```
./scan 16777216 238 11 13 17 19 23 29 37 43 71 89 131 53 107
16777216 238 310248343 237 10655497 124800 251914301 124800 285085598
```
Complete run succeeded. Exact depth237 remains at the actual physical cone, with no other nonbinary row beyond; so this 13-extra bank suffices at row238. Sum643, max131. This is feasible, not a minimum.

## Physical collar reset in the weaker 15-extra guard model

Repeat the exact forward offset/physical singleton-collar dynamic from 50e8ade3c6ed27f6d474b4a65cb943b8c9bc4ec1, replacing the primality predicate by divisibility guards of the 15-extra bank (base3,5,7 and 11,13,17,19,23,29,37,43,53,71,89,107,131,157,199). Keep all reachable offsets, including negative ones, without terminal pin. The difference from the prime-only run:
```
guard-only transitions 37066956 pinned 9011272 maxState 23 maxOffset 292 final size 4
full collars 3487 nontriv entry 2463 reset 2463 nonpinned exit 0 max entry displacement 144
2310 collar 382 395 entry nontriv 0 exit 1
2310 collar 5051353 5051365 entry nontriv 1 exit 1
2310 collar 13409032 13409041 entry nontriv 0 exit 1
```
These are absolute physical offset magnitudes. The global frontier can exceed 210 displacement, unlike the prime-only frontier, but every entry into one of the 3487 full 3/5/7 singleton collars has incoming absolute displacement ≤144. Thus the local residue-cover argument forces all these resets even in the weaker 15-extra guard language. Exactly 2463 nontrivially reset, versus 1837 for actual primes. One 2310 collar now enters with a live alternative. This distinguishes physical endpoint-reset frequency from the independently verified absolute-difference row bound. Both are finite results; neither bounds unobserved future prime gaps or establishes global convergence of Gilbreath.

Replay: use previous prime-only code with the guard predicate (reject when candidate n≠q is divisible by a listed q) in place of `!b[p]`, assert binary_search(bank,0), and use max(abs(bank.front()),abs(bank.back()))*4 instead of bank.back()*4 for the physical offset.
