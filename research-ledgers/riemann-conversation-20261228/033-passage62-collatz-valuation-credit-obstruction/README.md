# Convo 33/87 · Passage 62: exact obstruction to finite-primary Collatz credit potentials

Source passage 62, lines 34078–34425, SHA256 add0b926be768289650030e085f9c4f4613d625f5c6b439f97081873efb1a933, read in full. Focus: the binary digit-sum carry identity and (v2(u+1),v3(u+1)) reservoir, Fano/ternary four-address geometry, and the proposed 7/4 credit inequality. This note distinguishes the unrestricted credit certificate, which is equivalent to Collatz, from any fixed finite bank of arithmetic valuations, which cannot supply that certificate even on positive integer segments. These are genuine obstruction and equivalence results, not a disproof of Collatz.

## 1. Unrestricted nonnegative credit is exactly equivalent to convergence

Let A(u)=(3u+1)/2^k for odd positive u, k=v2(3u+1), and let K_m(u) sum the first m halving counts. The following statements are equivalent:

(A) Every odd positive u eventually reaches 1.

(B) There exists a finite-valued function Phi on the odd positive integers, Phi>=0, with

Phi(A(u))-Phi(u) <= 4k(u)-7

at every odd u.

(C) For every odd positive u, the worst prefix debt

D(u)=sup_(m>=0) [7m-4K_m(u)]

is finite.

Proof: (B) sums to 4K_m>=7m-Phi(u) since Phi>=0, so (C). If an orbit never reaches 1, each of its u_j>=3, and the exact real height relation gives

log2(u_m/u_0) <= m log2(10/3)-K_m
<= m[log2(10/3)-7/4]+D(u)/4.

Since log2(10/3)<7/4 (equivalently (10/3)^4<2^7), the right side tends to minus infinity, contradicting positivity. Thus (C)->(A). Conversely after the first time the orbit reaches 1, each step has k=2, so the prefix debt decreases by one per further step; all earlier prefixes form a finite set. Hence (A)->(C). Finally D obeys the exact Bellman recursion

D(u)=max(0,7-4k(u)+D(A(u))).

If finite everywhere it is a nonnegative certificate, proving (C)->(B). It is pointwise the smallest such certificate because every certificate majorizes each prefix debt by telescoping. This is an exact equivalence and identifies the required unbounded height register; it does not construct a finite certificate independently of convergence.

For example every such certificate has Phi(2^m-1)>=3(m-1), since the first m-1 odd steps have k=1. This logarithmic lower bound on Mersenne seeds follows without assuming convergence elsewhere.

## 2. Exact reset law and a negative projected cycle

Set a=v2(u+1), b=v3(u+1). When k=1, a>=2 and the update is (a,b)->(a-1,b+1). When k>=2, a=1 and

u'+1 = [3(u+1)+2^k-2]/2^k.

For even k the new b'=0. For odd k>=3, v3(2^k-2)=1+v3(k-1); hence b'=min(b+1,1+v3(k-1)) unless the two valuations coincide, in which case cancellation may raise it. This is exact, including the missing collision condition. It follows from LTE for 2^(k-1)-1, or by the elementary odd/even factorization.

For any integer a>=2, consider the a-step accelerated word with k=1 repeated a-1 times, then k=2. Its affine return is

F_a(u)+1 = lambda_a (u+1)+1/2,
lambda_a=3^a/2^(a+1)>1.

It has rational fixed point

x_a^* = -1 - 2^a/(3^a-2^(a+1)).

The denominator is coprime to 6, and v2(x_a^*+1)=a, v3(x_a^*+1)=0. Its actual 2-adic parity word is exactly the stated a-step word: following the first a-1 steps uses up the valuation from a to 1, and the affine final k=2 formula returns to the same odd 2-adic point. Oddness of the return verifies that the last numerator has valuation exactly two, not just at least two. The points x_a^* are distinct, because lambda_a is strictly increasing and x_a^* increases toward -1.

A positive integer matching this rational address modulo 2^(a+2) at sufficient precision can follow one copy of the word; matching to depth (a+1)T+L with L>=1 follows T copies and ends congruent to x_a^* modulo 2^L. More precisely the inverse branches contract by exactly 1/2^k on their p-adic domain, so the necessary prefix precision is the total halving count plus one terminal bit. The initial positive integer may also match x_a^* modulo a fixed power of three, independently by CRT. In particular it can be chosen so both endpoint valuations are (a,0). For a=2 the concrete positive segment is 123 -> 185 -> 139, with k=(1,2) and endpoint (v2(u+1),v3(u+1))=(2,0). The total credit is -2. Such a potential cannot increase or decrease appropriately on equal endpoints of the reservoir. The same phenomenon for general a gives total credit 4-3a<0 per block.

All these are genuine positive trajectories, not a claim that their real values form a cycle. At block boundaries the positive state strictly increases, since F_a has slope >1 and the displayed shift is positive. One-halving intermediates also increase; the final k=2 step may decrease locally but the block endpoints increase.

## 3. Main obstruction: any finite collection of prime valuations of fixed polynomials fails

Let P be a finite set of primes. At each p choose a finite list of nonzero polynomials f_{p,i} in Q[X]; include any finite set of fixed-modulus congruence observations. An observer of an odd u records all v_p(f_{p,i}(u)) and these residues. The function of this bank may be completely arbitrary and unbounded; it need not be continuous or polynomial.

**Theorem.** No real finite-valued function Phi of this bank alone satisfies the credit inequality of section 1 for all odd positive u>1. Indeed for every such finite bank there are positive increasing-at-return segments with equal observer endpoints and arbitrarily negative total credit.

Proof:
1. Absorb the denominators of the f into fixed valuation constants so their coefficients can be integral. Ignore the identically zero polynomial as a constant infinite valuation. Enlarge P by primes of every observed modulus and by 2,3. Choose a>=2 such that none of the finitely many polynomials recorded at 2 or 3 vanishes at x_a^*. This is possible by distinctness of the rational fixed points. Because x_a^* is p-integral for p=2,3, for each such prime choose precision L_p above each of those finite valuations and above any requested residue precision; impose L_2>=a+1. Congruence to x_a^* mod p^L_p preserves every observed polynomial valuation (integer coefficients give p^L_p divisibility of the polynomial difference).
2. At every remaining prime p>=5 choose an integer b_p avoiding the finitely many exact roots of its polynomials, and choose L_p greater than their valuations there and large enough for the residue reads. The affine map F_a is invertible modulo p^L_p because both 2 and 3 are units. Even if x_a^* has a pole at p, the map itself remains an affine permutation there. Choose T as a common multiple of the periods of b_p under these finitely many permutations (take T=1 if there are none), and then any positive multiple of T.
3. CRT gives arbitrarily large positive integers u subject to

u == x_a^* mod 2^((a+1)T+L_2),
u == x_a^* mod 3^L_3,
u == b_p mod p^L_p for all p>=5.

They are odd, and follow the entire literal aT-step accelerated word as proved in section 2. Let v=F_a^T(u). At 2, the difference v-x_a^*=lambda_a^T (u-x_a^*) has valuation >=L_2. At 3 its valuation is >=L_3+aT. At p>=5 the affine permutation returns b_p to itself. All polynomial valuation and fixed-residue observations therefore agree exactly at u and v. The initial integer can be chosen so large that every intermediate real state remains >1.

4. The total credit is T[4(a+1)-7a]=(4-3a)T<0. Summing the purported potential inequality gives 0=Phi(v)-Phi(u)<0. Taking arbitrary multiples of T makes the negative credit arbitrarily large while endpoint observations still agree. QED.

This rules out not just the proposed two-coordinate valuation potential but any fixed arithmetic observer from the first four primes, any larger finite prime set, and any finite list of polynomial valuations and fixed residues. It does not rule out a certificate that uses an unbounded collection of primes or precision depending on u, actual binary length/digit information, the full integer u, or a nonlocal history. It does not show that the original Collatz orbit diverges; after the prescribed finite return segment we impose no condition.

## Exact independent replay

For each a=2,...,8 constructed a literal CRT seed with bank p in {2,3,5,7,11}, polynomials u-1,u+1,u^2+1,u^2-2,u^2+3. At the odd primes used the period of residue 2 with precision one more than the greatest recorded valuation; at 2 and 3 used the rational fixed address and precision chosen from its exact valuations. All 23,980 accelerated steps had the prescribed k and all 175 endpoint valuations matched exactly. The a=3 example has 4,620 blocks, 13,860 odd steps, 18,503-bit seed and total credit -23,100. These are direct integer tests, not simulation of an infinite orbit.

## Three fresh links and the actual peer frontier

- [Common-prefix negative shadow](https://github.com/eliottcassidy2000/abstract-structures/commit/ffb80beb71669b9254b6179b20260d694510aee6): a rational shadow can settle a precise finite cylinder without claiming the original positive orbit follows it forever. The present use is a synchronization obstruction over finitely many primary coordinate banks.
- [Mersenne/Fermat-neighbor sister ladder and square sheet saturation](https://github.com/eliottcassidy2000/numerology/commit/19ca132bbe7bc275132eab8dafd52f411974d7b0): the symmetric denominator and the physical lift charge different resources. Here the total dyadic prefix precision rather than a fixed local clock pays for every real return block, despite the unchanged observed valuations.
- [First multiplicative crossing and marked ballot carry](https://github.com/eliottcassidy2000/translations/commit/15d9afe2f3359acc4f6a0830cddab11332d1aed5): the finite word is a marked physical object, and a scalar multiplier alone is not a decoder. Our proof forces every branch bit of the finite word before asserting a negative-credit segment.
- [Peer all-checkpoint negative-five merge obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b87291bcdba3218262e6682c747fad1d99b5cbd3) proves a different exact fact about equal-clock/equal-k rivals on the a=2 rail. The current generalized rational fixed-address compiler does not need a rival at all, and treats arbitrary finite arithmetic observers. It explains why a projected local credit proof cannot simply substitute a primary return for a global descent certificate.

The exact equivalence of section 1 and the impossibility theorem of section 3 are candidates for proof-intake review. The next step is to add a genuinely height-sensitive physical register (for example digit length plus a dynamically expanding precision bank), without letting an arbitrary long marked prefix be paid for by a constant projected state. No assertion of a Collatz counterexample or unrestricted tournament realization follows.
