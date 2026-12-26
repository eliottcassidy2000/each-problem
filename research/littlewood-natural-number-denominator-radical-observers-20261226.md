# Natural-number lenses with erased numerators and exponents

Archive pass 809/index545, [Opus March 16 S90bw](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767). The archive tabulates 1..42 in coupling, curvature, rapidity, prime factors, etc. The actual exact coupling x=(n−1)/(n+1) already determines n=(1+x)/(1−x); the exact curvature 6/n−1 and log n/2 do likewise, so the assertion that all twelve lenses must simultaneously be supplied is false. With S=(n+1/n)/2 and A=(n−1/n)/2, the exact A/S is x_{n²}, not x_5 at n=3 or x_13 at n=5. These are coordinate choices, not proofs about primes, Bott archetypes, or the Riemann hypothesis.

The substantive question is what happens after discarding genuine information. We classify exact denominator collisions for a two-lens bank, then prove a density-one rigidity window for the much coarser radical lens (even all prime exponents erased).

## 1. Denominator-only joint observations

For integer pivot K≥1 and scale h≥1 define
D(n)=den(K/n−1)=n/gcd(n,K),
E_h(n)=den((n−h)/(n+h))=(n+h)/gcd(n+h,2h),
where all rational fractions are reduced with positive denominator. This includes the source's K=6,h=1.

**Finite collision classification.** Any pair 1≤n<m with identical joint (D,E_h) arises by choosing divisors a<b of K and c,f of 2h, c≠f, af≠bc, setting
d=h(c−f)/(af−bc), e=(da+h)/c, n=da,m=db,
and retaining precisely positive integral d,e for which gcd(n,K)=a, gcd(m,K)=b, gcd(n+h,2h)=c, gcd(m+h,2h)=f. In particular all ambiguous integers are ≤K h(2h−1).

Proof: let d,e be the common denominators, so n=da,m=db,n+h=ec,m+h=ef. Cross multiply to eliminate e; the displayed equation follows. If af=bc, the positive h forces c=f and then a=b, contrary to n<m. Therefore d is the ratio of a nonzero integer of absolute value ≤h(2h−1) and a nonzero integer, proving the bound. The reverse direction is direct. This gives a finite divisor enumeration independent of a search cutoff in n.

For h=1 the classification simplifies completely. Each collision is of the form n=e−1 even, m=2e−1 odd, e odd≥3, with both n,m dividing K. Indeed their common reduced curvature denominator d divides gcd(e−1,2e−1)=1. Conversely if they divide K the two denominators are (1,e). Equivalently K must be a multiple of (e−1)(2e−1). The smallest bad pivot is K=10 (2,5); the source's K=6 is injective for every positive integer even though its two numerators have been erased. A single curvature denominator alone can identify several divisors of 6, and a single coupling denominator can identify an even/odd pair. Their joint loss is strictly smaller. The exact pair also determines all other literal number lenses, but a numerical approximation need not.

Replay: for each 1≤K≤30,1≤h≤12 enumerated every n up to the proved bound and independently all divisor pairs. 568,230 tested integers across 360 parameter pairs; both methods agree on the 155 collision pairs (counted with parameter multiplicity). Sample K,h and pairs: [[4,2,["1,4"]],[4,6,["3,12"]],[4,10,["5,20"]],[6,4,["1,6"]],[6,9,["1,6"]],[8,2,["1,4"]],[8,4,["3,24","2,8"]],[8,6,["3,12","1,8"]],[8,10,["5,20"]],[8,12,["9,72","6,24"]]].

## 2. Radical-only read: all-order polynomial isolation

For a fixed list of k≥2 distinct integer shifts h₁,…,h_k, observed only
L(n)=(rad(n+h₁),…,rad(n+h_k))
with positive arguments. For rad(n)=∏_{p|n}p, any collision L(m)=L(n), m≠n, forces
R(n):=lcm_i rad(n+h_i) | m−n.
Indeed each prime in each component divides both corresponding arguments, hence their difference. Further,
R(n)≥(∏_i rad(n+h_i))/C,
C=∏_{i<j} rad(|h_i−h_j|).
A prime occurring r times in the product can occur in at least r−1 pairwise differences, giving the inequality prime by prime. For two consecutive shifts C=1.

For fixed real 0<λ<k and every ε>0, the number of n∈[X,2X] possessing any other positive m with |m−n|≤X^λ and L(m)=L(n) is
O_{h,λ,ε}(X^(λ/k+ε)).
This is a *uniform local identity window* for a density-one set, not global injectivity. In particular among n∈[X,2X], two adjacent radical lenses have only O(X^(1/2+ε)) possibly ambiguous seeds within distance X; three have O(X^(1/3+ε)). The result holds for all fixed shifts, not just consecutive ones.

Proof of the exceptional estimate: for 0<s<1 let f_s(n)=(n/rad(n))^s. This positive multiplicative function satisfies f_s(p^j)=p^{s(j−1)} for j≥1. Write f_s=1*g_s under Dirichlet convolution; g_s is multiplicative and nonnegative (g_s(p)=0, g_s(p^j)=p^{s(j−1)}−p^{s(j−2)} for j≥2). The Euler product ∑g_s(d)/d converges since the local nontrivial part is O_s(p^{s−2}) and s<1. Therefore ∑_{n≤Y}f_s(n)=∑_d g_s(d) floor(Y/d)≤C_sY. Markov shows # {n≤Y:n/rad(n)≥Z}≤C_sY/Z^s. If a collision occurs at distance ≤X^λ, the lcm divisibility and product inequality imply ∏_i[(n+h_i)/rad(n+h_i)]≥c_h X^(k−λ). One factor is ≥c'_h X^(1−λ/k). Apply the moment bound to each shifted sequence, and choose s close enough to 1. All constants may depend on the fixed shift bank. For λ approaching k the theorem becomes weaker; this is not a uniform unbounded global decoder.

## 3. Exact Zsigmondy special fibers and an infinite family of aliases

The radical chart (rad(n),rad(n+1)) is not globally injective. For each k≥2, n=2^k−2 and m=(n+1)^2−1=n(n+2) have the same pair: n is even, n+2 is a power of two, and m+1=(n+1)^2. These are *all* collisions of this chart for which n+1 and m+1 are positive powers of the same integer base a≥2.

Proof: write n+1=a^i,m+1=a^j, 1≤i<j. Equality of rad(n) and rad(m) precludes a primitive prime divisor of a^j−1. [Zsigmondy's theorem as stated in the work of Győry and Smyth](https://www.pure.ed.ac.uk/ws/portalfiles/portal/530468/Gyory_Smyth_Integers.pdf) leaves only j=2 with a+1 a power of two, or a=2,j=6. In the latter case a^j−1=63 has radical21, distinct from all earlier radicals 1,3,7,15,31. In the former case i=1 and a odd, giving precisely the stated family. The missing third radical rad(n−1) kills every such family alias: n even implies n−1 odd and gcd(n−1,m−1)=gcd(n−1,2)=1; the two radicals cannot both be 1 since m−1>1. For n=2 this distinguishes 1 from7.

A different exact restriction: on the prime-power lane n=p^i, rad(n) determines p. If i<j and rad(p^i+1)=rad(p^j+1), apply Zsigmondy to p^(2j)−1, j≥2. A primitive prime has order 2j mod that prime and hence divides p^j+1 but no earlier p^i+1. The sole exception p=2,j=3 gives p^3+1=9; i=1 indeed gives rad3=rad9, but i=2 gives rad5. Thus among all positive prime powers, the two-radical chart uniquely identifies the exponent except the single pair 2,8. Three radicals remove this exception too. This does not establish a global primality test from arbitrary finite-precision observations, nor rule out general composite collisions.

Exact sieve through n=2,000,000: ten pair collisions, nine in the infinite power-related family, one (75,1215) outside it; zero triple-radical collisions. Rows (n,m,rad(n),rad(n+1)):
2, 8, 2, 3;
6, 48, 6, 7;
14, 224, 14, 15;
30, 960, 30, 31;
75, 1215, 15, 38;
62, 3968, 62, 21;
126, 16128, 42, 127;
254, 65024, 254, 255;
510, 261120, 510, 511;
1022, 1046528, 1022, 1023.
Sieve multiplied every prime into every multiple once. For each n≥2 store the exact pair and triple keys and detect repeated keys. Pair keys can use radix 4194304 here since each radical≤2000001. This finite check is not a proof of global three-radical injectivity. The theorem in section 2 explains a rigorous much weaker isolation phenomenon.

## Three archive connections and one peer bridge

- [Marked Cayley range precision](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cayley-range-reduction-marked-projective-precision-carry.md) tracks the lost projective coordinate; here the two erased-numerator denominators have a finite exact joint defect.
- [The Riesz factorization of 0,1,2,30,31,32,60,61](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-Riesz-factorization-of-0-1-2-30-31-32-60-61-grounds-the-multiscale-log-barrier-signed-certificate-opus-20260630.md) motivates keeping both consecutive shifts; the power alias family sits exactly at n=2^k−2 versus a scaled predecessor of the next Mersenne square. The shared residue is not the exact value.
- [41/42/43 atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md) separates a complete finite divisor test from iteration of an unmarked scalar. The two lenses here give explicit divisibility obstructions even after forgetting all exponents.
- The [peer's corrected alias multiplicity census](https://github.com/eliottcassidy2000/each-problem/commit/5025bce7abab17af50da80b906b0d31cb5695894) also distinguishes exact address equality from an unmarked quotient. Unlike that digital-append model, our elementary radical collision test retains a divisibility constraint on every possible displacement.

Next problem: classify primitive non-power-related radical-pair collisions such as 75,1215, or prove a stronger bound for triple-radical collisions; as yet neither unrestricted injectivity nor any conjecture about five Fermat primes follows.
