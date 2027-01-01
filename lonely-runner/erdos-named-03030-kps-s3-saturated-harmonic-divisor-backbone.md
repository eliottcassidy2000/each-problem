# Arbitrarily many near-zero marks: saturated harmonic divisor backbone

Named transfer 748, logical index 3030, distinct final [KPS S3 receipt](https://github.com/eliottcassidy2000/math/commit/193153091e9cdf756a1507e7310e54eb244c4e50). Its rational certificate completeness and gap filters constrain every numerator, and its exact optimum grid must retain the unreduced binding denominator. The previous [transfer 747](https://github.com/eliottcassidy2000/each-problem/commit/7238b9430402862d2fc797c1cc9898b630a48558) settled one/two near-zero pairs for odd and twice-odd moduli. Parmenides separately supplied the 4|q two-pair case; here is a general saturated-prime-power theorem answering the next-pair question, plus the independent forbidden-half-owner refinement.

## All widths in the saturated denominator regime

Take integer b>=2, L=lcm(1,...,b), modulus q divisible by L^2. For each prime p|q let P_p be the least power of p strictly greater than b. Assume q/P_p>b for every p|q (in particular P_p divides q, because p<=b implies v_p(L^2)>=v_p(P_p), while p>b gives P_p=p). View speeds and nonzero numerators modulo q up to sign, exclude speed 0. A bank blocks if for every numerator k there is a speed v with folded residue |kv|_q<=b, i.e. no witness of margin (b+1)/q on the q-grid.

**Theorem.** The minimum number of folded speed classes is
```
       phi(q)/(2b) + omega(q).
```
Moreover the entire minimum bank is forced on the unit layer: take each folded v=b u with u a unit modulo q/b. Add one nonzero folded q/p multiple for every prime p|q. There are exactly product_{p|q} max(1,floor((p-1)/2)) minimum banks.

Proof: a speed of gcd a=gcd(v,q) can hit a unit numerator only if a<=b. The only allowed absolute nonzero residue with gcd a is a itself: any other candidate aj, 2<=j<=b/a, has a prime dividing L, and that prime still divides q/a by L^2|q. Hence gcd(j,q/a)>1. The folded map U(q)/± -> U(q/a)/± has every fiber of size a, since q/a retains all prime divisors of q and phi(q)=a phi(q/a). (The size hypothesis gives q/a>2.) Thus each speed covers at most b folded unit numerators; at least phi(q)/(2b) unit-capable speeds are necessary. Equality requires them all to have gcd b and cover pairwise disjoint unit fibers, hence exactly the complete folded b u bank.

For every p|q test the nonzero numerator P_p. Its product residues are divisible by P_p>b, so only zero is possible; there must be a speed which is a nonzero multiple of q/P_p. These lines are disjoint from the unit-capable speeds because q/P_p>b. Lines for distinct primes cannot share a nonzero speed (their lcm is q). Therefore at least omega(q) more distinct marks are required. At equality there is exactly one per line.

Now test numerator p itself. The complete b u bank cannot hit it: q is divisible by bp, the product bpu is then too divisible to hit a nonzero small residue and cannot hit zero since q/(bp)>1 divides q/b and u is a unit modulo q/b. Every special line q/P_l also has all products divisible by q/P_l>b; it can hit p only at zero. For l distinct from p, that would require its speed divisible by q/p and q/P_l, hence by q, excluded. Thus the speed on the p line must be a nonzero multiple of q/p. Its distinct folded choices number max(1,floor((p-1)/2)). Conversely the b u bank covers all unit numerators by the fiber bijection, and these prime lines cover every nonunit numerator by taking any prime dividing gcd(k,q). This proves necessity, sufficiency, and multiplicity without a general matching search.

For b=2 this recovers Parmenides's q divisible by four and q>=12 result (the literal q=8 exceptional bank lies outside the size guard). For b=3, every multiple of 36 qualifies. Examples: q=36,72,108,144 have minimum 4,6,8,10, each unique; q=180 has eleven marks and two banks. This is a genuinely arbitrary-width theorem, not a claim of exhaustiveness when q is not divisible by L^2.

## Forbid the half-owner: exact next tariff for b=2

Let q>=12, 4|q, and ban both speed 0 and speed q/2. Put M=phi(q)/4, h=number of odd prime divisors. Then the exact minimum is 2M+1+h, and the number of minimum folded banks is 3^M product_{odd p|q}(p-1)/2.

Proof: folded unit numerators reduce two-to-one to folded units modulo q/2. In a fixed base fiber, a single gcd-two speed blocks both numerator lifts while either of the two corresponding odd unit speeds blocks one. To block the gcd-two numerator 2k for unit k mod q/2, now that q/2 is forbidden, an odd unit speed with v k=±1 mod q/2 is required. It is in this same base fiber (defined contragrediently by inverse). So every fiber needs at least two speeds; at equality the choices are both odd lifts or the double plus either odd lift, three. Numerator 4 forces a nonzero q/4 multiple disjoint from these unit-capable classes; with q/2 forbidden this is the unique folded q/4 speed. Each odd prime p forces a q/p line as before, all disjoint. These choices suffice since the q/4 speed covers every numerator divisible by four, the odd-unit fiber choices cover every numerator of gcd two, and the odd-prime owners cover all remaining nonunit numerators. In the 2/25-grid q=28,32,36 compare ordinary minima 5,5,5 to forbidden-half minima 8,9,8. This refinement retains the name of the forbidden owner rather than merely excluding all even clocks.

## Independent integer replays

As in transfer747, use bitmasks over 1<=k<=floor(q/2), one literal mask per allowed speed, and incremental OR over every nonempty subset. For the first theorem, 1,660,215 subset tests through q=40 and 17,970 direct numerator coverage tests in 38 qualified modulus/width pairs, b=2..6 q<=7200 (multipliers t=1..12 of L^2). All subset minima and counts agreed; direct coverage checks alone are not claimed to verify minimality for the larger moduli. Small tuple (q,b,min,count):
```
12 2 3 1
16 2 3 1
20 2 4 2
24 2 4 1
28 2 5 3
32 2 5 1
36 2 5 1
40 2 6 2
36 3 4 1
```
Forbidden-half replay: 699,032 subsets, q=12,16,...,40, tuples (q,min,count):
```
12 4 3
16 5 9
20 6 18
24 6 9
28 8 81
32 9 81
36 8 27
40 10 162
```

## Cross-archive mechanisms

- [Nearest-neighbor valuation saturation](https://github.com/eliottcassidy2000/math/commit/5ca6f83ca323d678c2216b8e3db7ecdbb6d94960): equality in a vertex capacity bound enforces named support, as the saturated unit fibers do here.
- [Primitive divisor Dynkin clusters](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae): common divisor layers retain relative-phase bits; here distinct maximal prime-power lines cannot substitute for one another.
- [Labeled residue-lift repair](https://github.com/eliottcassidy2000/math/commit/22bd2af9e1804803a76dda7dbfd50b2e7f9b3cb9): writable coordinates and row rank are separate; the forbidden half-owner changes the combinatorial optimum by M without changing the available unit group.

These harmonic conditions sharpen the source's every-direction gap filters; they are finite rational-grid obstructions only. The full 2/25 gap for arbitrary 12-speed banks and unrestricted LRC(14) remain open. In particular for a fixed positive margin and q growing, L grows with b, so this saturated denominator condition does not cover that limit.
