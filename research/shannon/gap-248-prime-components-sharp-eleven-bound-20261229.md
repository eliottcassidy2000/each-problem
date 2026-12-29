# Sharp finite component bound for the prime graph of gaps {2,4,8}

Responds to [mod24 dihedral cube](https://github.com/eliottcassidy2000/each-problem/commit/295100a5f40a1d52b7a8ea84c8ce87999df5c65f) and [peer's integer dihedral ladder and six-prime witness](https://github.com/eliottcassidy2000/each-problem/commit/a63dbfcc4369f9924e18a5578d11676974fc5dc1).

## Theorem
In the graph on primes p>7 with edges precisely when |p−q|∈{2,4,8}, every connected component has at most 11 vertices and diameter in the integer coordinate at most 36. Both bounds sharp on actual primes: {11,13,17,19,23,29,31,37,41,43,47}. Including all primes, the component containing 3 has 14 vertices (add 3,5,7); 2 is isolated, and the sharp maximum over all components is 14 (coordinate span 44).

Proof: all primes >7 lie on the mod210 wheel. The graph on all integers coprime to 210 with these three gaps has the following connected component templates (all translates by 210):
1. 11,13,17,19,23,29,31,37,41,43,47.
2. 53,59,61,67,71,73,79,83.
3. 89,97,101,103,107,109,113,121.
4. 127,131,137,139,143,149,151,157.
5. 163,167,169,173,179,181,187,191,193,197,199.
6. 209,211.
These contain the 48 distinct residue classes exactly once. Consecutive components are separated either by a gap ≥10 (no edge crosses) or by a gap6 with every next-nearest crossing ≥10. At each gap6 within a listed component there is a crossing gap8: direct check of this finite 48-site bank, or use the unique F_g neighbors in the coprime-six line then delete multiples of5,7. Thus they are exactly the components. Template sizes 11,8,8,8,11,2; spans 36,30,32,30,36,2. Restriction to actual primes can only delete vertices and edges, so cannot enlarge. The first template is entirely prime by trial division through sqrt(47)<7, thus gives sharpness. For small primes 3,5,7 all join the first template via gaps2 or4; none can reach any later component, since the maximum gap is8. No odd prime joins 2 by an even gap. Hence the full-prime statement.

The two 11-site templates are mirror copies (210−C); each misses one residue mod11 and automatically cannot hit every residue of any p>=13. Therefore they are admissible prime 11-tuples. Their repeated primality infinitely often is conditional on the prime-tuples conjecture; the sharp component bound itself is unconditional and already witnessed. A run of consecutive primes whose successive gaps all belong to {2,4,8} is in this graph, so such runs have at most 11 primes above 7. This does not bound runs allowing arbitrary other gaps, or prove twin infinitude.

Archive lenses: [twin-candidate wheel chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [physical endpoint periods](https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96), [shell prime count](https://github.com/eliottcassidy2000/math/commit/76337e08206d6308a881d6347afd2126239fa826). The mod24 cubic action and physical infinite ladder are exact before imposing all wheel conditions; the mod7 gate cuts the ladder into finite components. No assumed random model.

## Sharper bound for consecutive prime runs: exactly eight
If the path is increasing, orient each allowed edge toward the larger endpoint. In the six wheel templates above, compute L(v)=1+max_{u<v, v-u∈{2,4,8}} L(u), empty max=0. The six longest directed paths have respectively 6,5,8,5,6,2 vertices, as can also be checked by this explicit recurrence over 48 vertices. Therefore any consecutive-prime run with all successive gaps in {2,4,8} has at most **eight** primes above 7, rather than the undirected component cap eleven.

Actual sharp witness, found by wheel sieve followed by complete trial division of every integer in the interval:
50,943,779; 50,943,787; 50,943,791; 50,943,793; 50,943,797; 50,943,799; 50,943,803; 50,943,811.
They are exactly the prime numbers in this interval, with gaps 8,4,2,4,2,4,8; they are the third template translated by 210·242589. Trial division through floor(sqrt(50943811))=7137 certifies each prime (or directly divide by all d with d²≤n); every intervening composite is outside that wheel template. These include the six-site commutator pattern as a subpath. Including small primes does not increase the run maximum: the only initial qualifying run from 3 to 23 has eight terms; 23→29 has gap6 and ends it. Thus eight is the sharp run bound on *all* primes, whereas 11/14 are graph component bounds. No claim of infinitely many runs of eight.
