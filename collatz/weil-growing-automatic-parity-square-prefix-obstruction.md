# A growing automatic parity schedule with no positive Collatz realization

The user's proposed analogy with a non-highway Langton ant seed needs a physical infinite seed, not only an arbitrarily long finite simulation. This result uses the shortcut Collatz map T(n)=n/2 if even, (3n+1)/2 if odd. It is a concrete separation of formal symbolic growth from actual positive-integer dynamics.

## Repeated-word height fence
For a parity word v of length m>=1 with k ones, its affine map on the corresponding cylinder is T^m(x)=(P x+c)/Q, P=3^k, Q=2^m, 0<=c<=3^m-2^m. The bound follows by the all-odd maximal affine intercept recurrence c_{i+1}<=3c_i+2^i. More precisely, maximizing the positions of k ones yields c<=2^{m-k}(3^k-2^k), but the crude uniform bound suffices.

If an actual positive integer realizes r copies of v starting at x, then
 Q^r divides (Q-P)x-c.
Indeed let x_r be the state after r blocks. Iterating the affine map and multiplying by Q-P gives Q^r((Q-P)x_r-c)=P^r((Q-P)x-c). Since gcd(P,Q)=1, divisibility follows. The integer on the right before multiplication by P^r is either zero (the orbit exactly repeats at block time m) or has absolute value >=Q^r. In the latter case
 2^{rm} <= |(Q-P)x-c| <= 3^m(x+1).
In particular every nonperiodic actual orbit with a square prefix vv must pay
 x+1 >= (4/3)^m.
The same bound applies at an arbitrary marked time, with x the actual current seed, not the original one. Every non-eventually-periodic realizable positive parity sequence therefore has a finite bound on the sizes of its square prefixes at each fixed offset.

## Explicit divergent-looking ternary automatic schedule
Let sigma(1)=110, sigma(0)=111 and w be the infinite fixed point beginning in 1. Put W_j=sigma^j(1). Since W_{j+1}=W_j W_j sigma^j(0), w has arbitrarily large square prefixes W_j W_j of period 3^j. It is 3-automatic: w_{3k}=w_{3k+1}=1, w_{3k+2}=1-w_k. It is not eventually periodic. There are infinitely many zeros (all positions 9k+2, since w_{3k}=1); every zero is 2 mod3. If p were an eventual period, shifting a sufficiently late zero by p would force 3|p. The recursion at positions 3k+2 then forces p/3 to be an eventual period, and iteration contradicts positive integer p.

The odd-bit density is 3/4. In fact for prefix length N=3q+r, 0<=r<=2, writing k(N) for the number of ones gives k(N)=3q-k(q)+r and hence |k(N)-3N/4|=O(log N) by descent in base3. Thus the formal multiplicative scale 3^{k(N)}/2^N grows exponentially, since 3^3>2^4. Every finite prefix has an actual positive integer realization, by the usual parity-cylinder bijection (at each step one new binary bit chooses the next parity since 3^k is odd). But no single positive integer has w for its infinite itinerary: arbitrarily large squared prefixes imply either a periodic orbit, contradicting aperiodicity, or x+1 >= (4/3)^{3^j} for every j, impossible. There is a unique 2-adic starting value for the infinite word, but it is not a positive ordinary integer.

This is a decisive counterexample to the inference "an expanding automatic schedule, with every finite prefix realizable, yields a divergent Collatz seed." It does not exclude all automatic sequences, all nonperiodic parity itineraries, or an encoded machine simulation using a different observable. Turing completeness of the ordinary positive Collatz halting problem is not established. If an effective reduction from arbitrary machine halting to eventual arrival at 1 on positive integers were proved, it would in particular disprove Collatz; merely demonstrating symbolic shift or long finite behavior cannot establish that reduction.

## Exact controls
For j=0,...,5 the least positive starts for W_j W_j are computed by solving the affine numerator congruence modulo 2^{2*3^j}. For j=0,1,2,3 the addresses are 3,59,104699,9720523968059643. The next two have 49 and 147 decimal digits. All 728 parity moves in these six words replay exactly, and each nonzero divisibility residual was checked. The infinite impossibility is the analytic square-prefix fence.

Source connections: [S126 finite-alphabet simulation of PRIMEGAME](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031/README.md), [earlier repeated valuation congruence](https://github.com/eliottcassidy2000/each-problem/commit/f0272620924d1afb631cc1e36241f2f10175f6ae), and [opposite signed rail complementary addresses](https://github.com/eliottcassidy2000/each-problem/commit/177af2e0412d9dae71c625507fa9b55b9ee76826). The new automatic schedule tests the physical initial-address constraint; this is not a general nonuniversality theorem.
