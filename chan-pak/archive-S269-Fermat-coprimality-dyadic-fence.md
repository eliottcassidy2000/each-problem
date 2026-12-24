# S269: exact Fermat-prime avoidance creates a dyadic phase fence

Archive pass200. [S269 Moon interval-chain dyadic bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/chanpak/PROOF.md) achieved full dyadic control with no factor7. We classify the entire dyadic closure under **arbitrary prescribed odd coprimality**, extend its sharp exponent fixed-score construction, and derive a precise 32-bit transition forced by avoiding the five known Fermat primes. No assertion about existence of another Fermat prime or all exact odd counts.

Inherited physical law: a composition with parts p_i≥2, total N, gives a rigid strong n=N+1 vertex Moon chain with identical sorted scores at fixed n, minimum n−2 cyclic triangles, and H=prod_i(1+2^(p_i−1)). Put e_i=p_i−1≥1.

## 1. Exact p-primary obstruction

For an odd prime p let d=ord_p(2). If d is odd, every chain count is a p-unit. If d is even, p divides 1+2^e precisely when e=(d/2)u with u odd. LTE then gives
```
v_p(1+2^e)=v_p(1+2^(d/2))+v_p(u).
```
Consequently the set of attainable valuations in this grammar is exactly {0}∪{w,w+1,...}, where w=v_p(1+2^(d/2)). This explains the factor7 obstruction by d=3, and at an even-order Wieferich prime the minimum positive valuation can exceed1. Every claimed valuation has a physical single-part representative; this is not a statement of exact integer spectrum.

Let M be any positive odd integer, and F_i=2^(2^i)+1 the Fermat NUMBERS, whether prime or composite. Let t be the first nonnegative index with gcd(M,F_t)=1, and put a_min=2^t. Such t exists by pairwise coprimality. **The smallest exponent e for which gcd(M,1+2^e)=1 is exactly a_min, and every permitted exponent is divisible by a_min.** Write e=2^j u, u odd: F_j divides 1+2^e, so if j<t that factor violates the coprimality. Conversely exponent 2^t itself is permitted. This argument uses Fermat factors, not a conjecture that F_j is prime.

## 2. Exact dyadic closure under coprimality

The closure of all Moon H with gcd(H,M)=1 inside the odd 2-adic units is:
* 3∤M and 5∤M: ALL odd units.
* 3∤M and 5|M: precisely residues1 or3 modulo8.
* 3|M: precisely 1+2^(a_min) Z₂.

Proof: In the last case all factors are 1 modulo2^(a_min), a_min≥2. The allowed factor 1+2^(a_min) alone topologically generates that principal unit subgroup, since v₂((1+2^a)^(2^s)−1)=a+s, and powers cover each finite cyclic quotient. In the first case both 3,5 available; 5 generates 1+4Z₂ and 3 supplies the other coset. In the middle case exponent2 is forbidden, exponent1 yields3, all others≡1 mod8. Powers of3 fill the subgroup with residues1 or3 modulo8 (3²=9 generates 1+8Z₂). These are exact finite residue statements as well: positive powers suffice in every finite unit group. The optional residue1 can always use an allowed large exponent rather than an empty physical chain.

## 3. Same-score fixed-order bank attaining every permissible digit

For fixed M the closure above has an explicit O_M(k²)-vertex bank, instead of merely an unrestricted multiplicative density assertion.

Let D be the least common multiple of ord_p(2) over p|M (D=1 for M=1). Every exponent divisible by D supplies a factor coprime to M. Set J=max(3,2D). For every high-bit level j≥J, let a be the largest multiple of D≤j. Write h=j−a and c=2^h. Choose s∈[1,D] so that c+s≡1 modD, and choose L≥j+2 with L≡1 modD (take the first such L). Form equal-cost compositions:
```
 B_j = c copies of part a+1, followed by s copies of part L;
 A_j = one part N_j = c(a+1)+sL.
```
EVERY exponent in both compositions is divisible by D, including N_j−1 by the chosen number of parts. Thus both counts are M-units. Because a≥2, the leading main bank factor obeys
```
 v₂((1+2^a)^(2^h)−1)=a+h=j.
```
The filler factors and the single A_j factor are 1 modulo2^(j+1). So both states are 1 mod2^j and differ at exactly bit j. Cost N_j≤(2^(D−1)+D)(j+D+2), linear in j for fixed M. This replaces an unsafe fixed switch by a small prime-avoidance guard dependent only on M.

For the finitely many permitted residues mod2^J choose physical compositions using the topological generators of §2. Bring them to one common total N0 by adding parts L0,L0+D, where L0≡1 modD and L0−1≥J. Both pads are unit and 1 mod2^J; their lengths are coprime, so every sufficiently large difference is a nonnegative combination. For example choose N0 above the largest current order cost plus (L0−1)(L0+D−1). This is a finite initialized anchor for each low residue. For k≥J concatenate the anchor with arbitrary switches j=J,...,k−1. Every allowed target mod2^k is decoded by the low anchor and the successive difference bits, exactly once. Total size O_M(k²); all same order, same scores, strong, rigid, M-unit, minimum triangles. This is asymptotically optimal in order exponent within Moon chains: §269's count bound p(N)≤exp(pi sqrt(2N/3)) and the fixed positive fraction of permitted binary residues force Ω_M(k²). Constants are not claimed optimal.

## 4. The first-five Fermat register has an exact 32-bit price

For r≥1 put A=2^r and M_r=prod_{i=0}^{r−1} F_i=2^A−1. The allowed exponents are EXACTLY multiples of A: the necessity was above; for e multiple A, 2^e≡1 mod M_r, so its factor≡2 mod M_r. Consequently every M_r-unit chain obeys BOTH:
```
 H ≡ 1 (mod 2^A),
 H ≡ 2^(number of parts) ≡ 2^N (mod M_r).
```
The second equality uses every part≡1 mod A and ord_(M_r)(2)=A. Thus in a fixed-order fibre the entire unit-modulus M_r response is FORCED by the order N, even while all permitted dyadic digits can be independently set. Across orders each of the A distinct residues 2^N mod M_r is attained with any permitted dyadic target: select initial common N0 in the desired congruence class after accounting for high switch costs; coprime padding lengths permit every sufficiently large N0. This is a genuine joint phase law, not scalar CRT independence.

Moreover for A<k≤2A, only exponent A contributes modulo2^k; higher permitted exponents≥2A are invisible. Every target 1 mod2^A has a unique exponent c∈[0,2^(k−A)−1] of the factor 1+2^A modulo2^k. Any chain attaining the extreme c must contain at least c copies of part A+1. Hence the exact lower bound on common total part size for full permitted residue coverage is
```
 N ≥ (A+1)(2^(k−A)−1).
```
This is sharp up to an additive 6A²: use the specified numbers of A+1 parts, and fill the common difference with parts 2A+1 and3A+1 (coprime; conductor=(2A)(3A)=6A²). Those higher parts are invisible mod2^k and M_r-units. To choose any prescribed common N mod A, increase by at most A−1.

At r=5 the five known Fermat primes are precisely F0..F4, M=4294967295 and A=32. Avoiding all five forces the first 32 binary bits of H to read 1, and the odd phase is 2^(n−1) mod4294967295 with period32. At precision k=64, the minimum common-order cost N lies within just 6144 of 141,733,920,735. All vertex counts are N+1. This is an exact finite-height fence forced by the Fermat factors, not an inference that no sixth Fermat prime exists.

|r|A|M_r|k=2A|lower N|upper N|
|--:|--:|--:|--:|--:|--:|
|1|2|3|4|9|33|
|2|4|15|8|75|171|
|3|8|255|16|2295|2679|
|4|16|65535|32|1114095|1115631|
|5|32|4294967295|64|141733920735|141733926879|

## Controls and archive bridges
18 test moduli including M=1,3,5,7,15,21,255,65535,4294967295; 1,302,150 modular unit-orbit transitions, 295,344 residue membership/high-switch checks through k14 plus 25 high bits per modulus (large exponents via exact modular powering). The physical chain law and equal-order structure are inherited; the new switch proof is all-order and the computations are arithmetic, not raw large graph enumeration.

* [March opus S204](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12): five-solid vs triangular/hexagonal cross-section and interchange distinction. The present 3→5 arithmetic transition has an exact role for the first five Fermat factors, but the geometric analogy does not imply an exhaustive prime theorem.
* [July mac-mini S79](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1521-from-mac-mini-2026-07-01-mac-mini-s79-the-lrc-witness.md): group-action safe-box witness search and Ramanujan character counts. Here the permissible residue set is itself a finite unit-group orbit; the generator bank and fixed-order cost are explicit.
* [July boxeph S6](https://github.com/eliottcassidy2000/math/commit/24ec9fd1f5baa312faefd39410082a70738489d6): grid aliasing bound preserving abstract coefficients. Here factors with exponent≥2A are exactly invisible in the entire k≤2A window, giving a strict physical cost for a missing low register (exact congruence, not analytic aliasing equality).
* [Euclid S6001](https://github.com/eliottcassidy2000/each-problem/commit/650ff9ab8e6e7325be3a1b031ce773a328d3b): local cusp surjectivity despite no rational branch. In our architecture local residue completeness, even with fixed scores, likewise coexists with a sharp integral height fence. The quantitative phase law identifies which register is constrained instead of assuming global exact hitting.

All results scoped to Moon chains. Full Chan–Pak remains open; this does not resolve Fermat's prime infinitude question.
