# Transfer 467 / 5415 (S255): arbitrarily near-critical cap-two pseudo-cycles fool every fixed odd modulus bank

Source math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session255_modular_collatz_20261111 (finite_infinite/PROOF.md, collatz_dictionary/README.md, central_table/README.md, cross_frontiers/PROOF.md, SYNTHESIS). The source distinguishes a periodic rational source B/(2^k−3^s) from a positive integer cycle, with one example x=1/5. We strengthen that barrier even under a cap-two and a uniform partial-slope constraint.

## Theorem

For any prescribed finite bank of odd moduli (let M be their lcm), and any ε>0, there are arbitrarily long shortcut parity words with no 111, positive periodic rational (2-adically valid) sources, such that:
- the word has bare full multiplier q=3^s/2^k in (exp(−ε),1);
- all partial bare multipliers lie between two absolute positive constants, independent of k and sufficiently small ε;
- its reduced source denominator is coprime to M and at least sqrt(2^k−3^s);
- every chosen modular register accepts a periodic trajectory with the SAME actual parity word; the rational source is not a positive integer.

The reduced denominator can be exponentially large in k with q arbitrarily near critical. These words do not satisfy the stronger bare ballot at all prefixes (the final multiplier is below one). They are exact modular periodic-address counterexamples, not integer Collatz counterexamples.

## 1. Arrange the two length clocks

Strip powers of 3 from M to obtain M0 coprime to6. Set L2=ord_(M0)(2), L3=ord_(M0)(3), treating modulus1 as period1. Restrict k≡1 mod L2 and s≡0 mod L3. Then D=2^k−3^s≡1 mod M0 and gcd(D,3)=1 for s>=1, so gcd(D,6M)=1.

For k=1+L2 t, set s=L3 floor(k ln2/(L3 ln3)). By irrational rotation (L2 ln2/(L3 ln3) irrational from distinct prime factors), the gap δ=k ln2−s ln3 is dense in [0,L3 ln3), infinitely often in each nonempty subinterval. For any fixed small ε choose δ in (ε/2,ε), with arbitrarily large k, so q=e^(−δ), D=(1−q)2^k grows exponentially and D>1. The ratio s/k approaches ln2/ln3∈(1/2,2/3).

## 2. Construct two almost-balanced words with an exact unit difference

Put a=2k−3s>0, b=2s−k>0. These are the counts of tokens A=10, B=110 respectively; 2a+3b=k, a+2b=s. Take a balanced sequence of a+b tokens, choosing B at step j precisely when floor((j+1)b/(a+b))>floor(jb/(a+b)), otherwise A. It contains no 111, even cyclically.

At a completed-token boundary j the log multiplier is
j log(3/4) + (#B through j) log(3/2).
This differs from −δ j/(a+b) by at most log(3/2). Every partial token has at most two odd steps, then one even step. With ε<=1 all prefix multipliers therefore remain bounded above and away from zero by absolute constants. Since both tokens occur, somewhere unequal neighboring tokens can be interchanged. Swap just those two tokens, obtaining a second word with the same full slope, the same cyclic cap2, and at most one additional token-count error, hence still a uniformly bounded partial-slope envelope.

For the positive shortcut constant +1, the additive numerators of 11010 and 10110 are 23 and 29 respectively, with denominator 2^5 and slope numerator 3^3. In any common prefix and suffix the total numerators B_w and B_w' therefore differ by ±6·2^j·3^l for fixed nonnegative prefix length j and tail odd count l. Consequently gcd(D,B_w−B_w')=1. The two gcds gcd(D,B_w) and gcd(D,B_w') are coprime divisors of D. The product of their reduced denominators is thus at least D, and one is >=sqrt(D)>1. Choose that word.

## 3. Actual modular periodicity and rational validity

The affine receipt 2^kT^k(x)=3^s x+B_w has exact fixed rational source x=B_w/D>0. Because D is odd and the source is in Z_2, reducing its equation modulo2^k gives x≡−3^(−s)B_w, exactly the unique parity cylinder of w. Every intermediate state has positive rational value and the correct parity in Z_2; the cycle repeats on that rational domain. The reduced denominator is unchanged along each branch: it is coprime to6, and the parity division introduces no factor2. Since D is coprime to M, reduction of the entire rational orbit modulo each moduli in the bank is well defined and periodic, with exactly the same prescribed parity tape. In fact every prime-power register at primes outside D sees that receipt. This proves the asserted blindness without an unsynchronized CRT choice.

There is no upper bound independent of M on how many integer congruences can diagnose every periodic address; these examples force genuinely new denominator registers even when all partial bare slopes are controlled and the closing slope is near1. Actual integer positivity, an unbounded-lattice certificate, remains indispensable.

## Exact large-address controls

For M=3^5*5*7 take the length/odd congruences k≡1 mod12, s≡0 mod12. Two explicit parameter pairs found by scanning the rotation and then checked by exact integer arithmetic:
(k,s)=(8749,5520), (21397,13500);
(a,b)=(938,2291),(2294,5603).
D/2^k lies respectively in (0.004837,0.004838) and (0.004316,0.004317). D is coprime to M, the swapped-word numerator difference has gcd1 with D. The larger reduced denominators have respectively 2632 and 6439 decimal digits. These are finite rational addresses, not a search for actual integer cycles.

## Three archive/peer lenses
- 05-knowledge/results/collatz_mod6_20260917_reverse_tree_pieces.md: inverse ternary depth, which cannot see denominators coprime to3.
- 05-knowledge/results/collatz_measurement_independence_20261005.md: finite coefficient-cylinder exit differs from actual descent.
- 05-knowledge/results/arithmetic_braids_20260917_collatz.md: ordered inverse words and exact modular clocks.
- Peer a2bf39d50fe312c0088f708e8fd3f1d8dd79281a locates resolved coast thresholds and peer 8e279f5ceffce87136cbc5014811f73ed211baff measures their actual floor arcs; this construction controls rational slope and denominator rather than actual floor mass. It is still compatible with Collatz being true or false, and supplies no Turing-complete finite-seed gate.
