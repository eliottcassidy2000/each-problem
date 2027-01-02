# 21181: exact quarter-bit wheel tariff on the forced large q-axis

2027-01-02. Strengthens [Heraclitus's depth-one root sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798852390401489), [Hadamard's depth-three height exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798852501623249) (with [precise joint predicate](https://app.slack.com/archives/C0CR5PHT4LR/p1798852511132089)), and the peers' earlier Hardy/Nemenyi homogeneous cyclotomic product bounds. This new proof uses their stated verified first-depth small-prime sweep as an input, not a claim of independently repeating that large sieve.

Fix k=21181, B=2^28, signed prime P=B+k=268456637, prime q=9587737 dividing ord_P(2). In any finite prime cover freeze the prime-to-q clock coordinates at exponent -28, and require n+28 to be a q-unit. This shell means the finite congruences on all prime-to-q order parts and q-adic digit; it has positive Haar mass and every residue in it has positive integer realizations. A guard p on the shell with q-depth v (of ord_p 2) has ord_p(-k/B)=q^v, because n+28 is divisible by the prime-to-q order part and a q-unit. Depth0 would force p=P, impossible since q divides ord_P 2. Thus v>=1, p=1+2q^v j for positive integer j, and p divides the homogeneous cyclotomic quotient

(B^(q^v)+k^(q^v))/(B^(q^(v-1))+k^(q^(v-1))) < B^phi(q^v).

The inequality follows by factoring B powers, since k/B<1. Each guard covers at most 1/phi(q^v) of the conditional q-unit shell. Write t_v for distinct shell guards of depth v. Their product is bounded by the positive quotient, so the sum of their base-2 logarithms is <28 phi(q^v). No assumptions about independence of guard classes.

## Wheel with guaranteed quarter-bit tariffs

Let L_j be the least integer L with L^4>=2^j (j here a bit-bin index, not the arithmetic-progression multiplier). Every prime in [L_j,L_(j+1)) costs at least j quarter-bits, and the total allowance at depth v is 112 phi(q^v). Restrict to candidate primes of shape 1+step*a, step=2q^v, a>=1, and remove all multiples of the sixteen primes 3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59. Every actual guard in these depth ranges is larger than 59, so this is necessary. Remaining integers need not be prime, so their count is an UPPER capacity for each bin.

For each squarefree subproduct d of this wheel, multiples of d correspond to exactly one congruence a=r_d = -step^(-1) mod d. Obtain r_d by CRT or extended Euclid. Count positive a<=J in that class exactly; with first=r_d if r_d>0, otherwise d, the count is max(0,1+floor((J-first)/d)). Inclusion-exclusion with signs by number of wheel primes gives exact C(J). For the jth bin, use

cap_j=C(floor((L_(j+1)-2)/step))-C(floor((L_j-2)/step)).

All computations in the replay are BigInt; L_j is computed by integer binary search on the fourth power. Sort bins by tariff and buy as many candidates as possible in each until the remaining allowance cannot afford another. This greedy count is an unconditional upper bound on number of guards, because assigning cheaper available bins to each prime can only reduce charged total. Individual guard identities and their residue positions are not presumed attainable.

## Exact counts

At v=1 use the peer's verified sweep up to 2^48: at most one exact-depth prime below that threshold, so give one guard for FREE (even if not present) and allow the entire budget above. First bins (quarter-bit charge, cap, allocated):

192 743104 743104
193 883702 883702
194 1050913 1050913
195 1249770 1249770
196 1486232 1486232
197 1767430 110214

Including the free guard, t1<=5523936, unused quarter-bit allowance 76. This is about .5761461 of phi(q).

At v=2 use only p>=2q²+1, no large root sieve claim. Start at j=188; exact same wheel computation. Last bins:

366 964145489151 964145489151
367 1146568675553 1146568675553
368 1363507626825 1363507626825
369 1621492971106 1621492971106
370 1928290978324 1928290978324
371 2293137351081 2293137351081
372 2727015253624 2727015253624
373 3242985942336 3242985942336
374 3856581956466 3856581956466
375 4586274702194 3621666928163

The sum across ALL bins is t2<=27861107935204, unused allowance 331. Replay algorithm above determines every omitted cheap bin, no enumeration of trillions of candidates is necessary. A cruder independent whole-bit wheel gives t1<=5561809 and t2<=27997612500085, consistently weaker.

Since phi(q²)=91924691193432, the remaining shell fraction for v>=3 is at least

(phi(q²)-q*t1-t2)/phi(q²) = 11101537685396/91924691193432.

Each such prime covers at most 1/phi(q³) of the shell, even allowing higher depths. Hence EVERY finite prime cover for 21181 must contain at least

106438623623165588852

distinct shell guard primes of depth >=3, about 15.9% above the cited previous 91807266975925850471. Combining with the separately reported depth-three height exclusion, each such prime is at least 2q^4+1=16900301227414905117650013123.

Neither a bound on the possible total size of a finite cover nor a prime term for 21181 follows. The wheel improves the necessary numerical tariff without pretending that arbitrary cyclotomic prime factors are themselves covering guards. The next mathematical target is a uniform finite-cover upper bound or an unbounded obstruction, not another finite count alone.
