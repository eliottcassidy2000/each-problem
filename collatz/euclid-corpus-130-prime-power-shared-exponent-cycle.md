# Prime-power Collatz determinants with shared exponent gcd force a terminal repetition

Corpus revisit 130, chunk88 actual lines33421–33786, including previously missing suffix33740–33786: Fano line {0,7,21}, the 8+1 Catalan geometry, signed accelerated words, and the Chan–Pak conjugacy H=2u+1. This is a new restricted cycle theorem, not an equivalence between the two open conjectures.

## Theorem

Consider an actual nonzero signed integer accelerated 3x+1 periodic word with m odd operations, positive halving counts k_i≥1 (so K=sum k_i≥m), and denominator D=2^K−3^m in the affine fixed-point formula x=A/D. Suppose |D| is a prime power >1 and gcd(K,m)>1.

Then the word is a repetition of one of the known short cycles: positive 1 (halving count2), negative −1 (halving count1), or negative −5↔−7 (halving counts1,2). In particular no new primitive signed cycle can have both a prime-power affine determinant and a shared exponent gcd.

More precisely g=gcd(K,m) must be prime, and the only candidate exponent ratios are

    (K,m)=(g,g), (2g,g), (3g,2g).
    D=2^g−3^g, 4^g−3^g, 8^g−9^g respectively.

The displayed differences need not themselves be prime powers for all g.

## Proof of exponent restriction (elementary)

Take any prime ℓ|g and put U=2^(K/ℓ), V=3^(m/ℓ). They are coprime, positive and at least 2. Factor

    |D| = |U−V| · (U^(ℓ−1)+U^(ℓ−2)V+...+V^(ℓ−1)).

If both factors exceed 1 and their product is a prime power p^a, both are powers of p. Their gcd divides ℓ, since reducing the second factor modulo U−V gives ℓ V^(ℓ−1), and V is coprime to U−V. Hence p=ℓ. At ℓ=2 this is impossible because both factors are odd. At odd ℓ, since ℓ|(U−V), the second factor has valuation exactly1 at ℓ: expand U=V+h and use v_ℓ(h)≥1, so its first term is ℓ V^(ℓ−1) and every remaining term is divisible by ℓ² (including h^(ℓ−1)). But that factor is strictly greater than ℓ, contradiction to being exactly the first power of ℓ. Therefore |U−V|=1.

The adjacent positive powers 2^a and 3^b, a,b≥1, are (2,3), (4,3), (8,9). This special Catalan pair can be proved without the general Catalan theorem: if 2^a=3^b+1 and a≥3 then 3^b≡7 mod8, impossible. If 3^b=2^a+1 with a≥3, b is even, and (3^(b/2)−1)(3^(b/2)+1)=2^a forces the two powers of two differing by 2 to be 2 and 4. Handle a=1,2 directly. The exponent pairs (1,1),(2,1),(3,2) each have gcd1, so g/ℓ=1. Thus g itself is prime, and the candidate list follows.

## Proof of actual integer classification

For K=m with every k_i≥1, all k_i=1, so the affine map repeated from x→(3x+1)/2 has unique fixed point −1.

For K=2m, D>0 so x>0 from the positive numerator. If the periodic orbit avoids 1 then every odd state is at least3. Telescoping the odd-to-odd maps around the cycle gives

    2^(K/m) = geometric mean of (3+1/x_j) ≤10/3 <4,

contradiction. Thus the orbit is the terminal 1 (with its halving count2 repeated).

For K=3m/2, D<0; reflect negative x to positive y=−x, giving the 3y−1 rail. Telescoping yields

    2^(3/2) = geometric mean of (3−1/y_j).

If all y_j≥7, every factor is at least20/7>√8, contradiction. Thus some y in {1,3,5} occurs. Under the exact accelerated 3y−1 rule, y=1 is fixed (one halving), y=3 maps to1 (three halvings), and y=5 maps to7 then5 (one, two halvings). A genuine periodic orbit of mean3/2 can only be the two-cycle. This also gives a pointwise entrance argument for this named arithmetic family, not for all integer starts.

## The 7/21 and Mersenne specialization

If |D|≡7 mod24, then D cannot be negative for any legal word. Indeed K≥3 gives 3^m≡7 mod8, impossible; K≤2 and mod3 force K=1, and K≥m then gives D=−1 rather than the requested residue. For positive D≡7 mod24, mod3 forces K even and mod8 forces m even (K=2 gives no D≥7). Hence if D is a prime power, the preceding theorem forces D=7, K=4,m=2, the word (2,2), namely the covered terminal repetition. In particular no other Mersenne prime (of odd prime exponent ≥3) can be a signed cycle denominator, and 21 or 63 cannot be any D at all since D is coprime to3.

For all positive composite D≡7 mod24 there is an exact divisor compiler for the possible exponent pair: split D=uv, 0<u<v, gcd(u,v)=1, check that (u+v)/2 is a power of2 and (v−u)/2 a power of3 with exponents a,b≥1. Then K=2a,m=2b, and reject if K<m. Conversely every exponent pair gives precisely such a split. Integral cycle realization still requires D|A with the full parity word.

The 8+1=9 and 3→5 landmarks remain separate from the actual Hamilton count spectrum. On H=2u+1 the contraction edge H→(H+1)/2 does NOT preserve attained Hamilton heights in general: H=13 is attained on a five-site spine reversing 13,15,24 (verified count13), yet it maps to the known hole7. So no universal tournament operation implementing the second branch can be assumed. The tripling branch is the ordered join with a directed triangle. This identifies a concrete obstruction to claiming an equivalence by conjugacy alone.

## Replay

Enumerate K≤20, m≤min(K,12), g>1. Exact prime-power test by trial division: seven pairs survive, all in the candidate list:

    (K,m,D) =(2,2,−5),(3,3,−19),(4,2,7),(5,5,−211),
                (6,3,37),(6,4,−17),(14,7,14197).

For g=2 check all positive compositions of K into m parts: K4,m2 has integer fixed point only for (2,2); K2,m2 only (1,1); K6,m4 exactly (1,2,1,2) and (2,1,2,1), with numerator85 and119 over −17. All legal. The proof itself is all-order, not dependent on enumeration.

## Historical and peer lenses

- [Minimal-credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/convo-collatz-minimal-credit-algebraic-tail.md): Catalan unit-denominator sector and parity tape are distinct. The new prime-power sector is a genuine factorization restriction.
- [Seven-ray square-sum and Mersenne clock](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-seven-ray-square-sum-quadratic-gap-and-mersenne-clock.md): {3,4},{10,11},{31,32} and 7,21,63 occur in an arithmetic ladder. Only7 survives as prime-power denominator in this residue.
- [Catalan elliptic synthesis](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/catalan_elliptic_20260921_synthesis.md): inherits unit gap; the present proof uses the common exponent gcd to force this simpler neighboring-power case.
- [Fermat's pointwise 7/4 halving budget](https://github.com/eliottcassidy2000/each-problem/commit/0d7119789c9164495c5f7ffbaf84a5a870c19a07) also uses a telescoping actual integer bound. For our negative rail, the threshold √8 isolates the named 1,3,5 entrance, not an average cylinder statement.

Remaining cases: primitive cycles with gcd(K,m)=1 and prime-power D, or with at least two prime factors; nonperiodic orbits entirely separate. The finite Fano conjugacy and this arithmetic obstruction do not establish unrestricted Collatz or Chan–Pak, or a bound for centered lattice discrepancy.
