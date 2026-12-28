# Rigidity of Euler's near-power Fermat-factor certificate

Corpus pass C091, lines 36001–36400, coverage 19/120. The corpus obtains Euler's 641 certificate from the Collatz contraction margin 2^7−5³=3, and proposes extending it by replacing the constants in b*2^k+1=b⁴+2^r. The proposed family has an exact obstruction at every later Fermat rung: the only positive-parameter certificate of this template, including every even power-of-two exponent, is Euler's original one.

## Theorem

Let b,k,r be positive integers, and let e be an even integer >=2. Suppose
[
P=b2^k+1=b^e+2^r,\qquad ek+r=2^m.
]
Then:
1. If e is a power of two, the only solution is (e,b,k,r,m)=(4,5,7,4,5), P=641.
2. More generally, if e>=4, necessarily e=4 mod 8, r=4, and b is 3 or 5. Thus all possible additional solutions of this entire even-exponent template reduce to the two fixed-base equations 3^(e−1)+5=2^k and 5^(e−1)+3=2^k, with ek+4=2^m. No claim is made here that those remaining equations admit or exclude solutions at non-power-of-two e>4.

No primality hypothesis on P is needed. From the equations, (b2^k)^e=1 mod P and b^e=−2^r mod P, so 2^(ek+r)=−1 mod P. Therefore a solution would produce a divisor of the m-th Fermat number. The proof classifies the template, not arbitrary Fermat factors.

## Proof for e>=4 (including the wider even-exponent result)

As r,k>0, equality forces b odd. b=1 forces k=r and 2^m=(e+1)k, impossible since e+1 is odd >1. Hence b>=3.

Write j=v_2(e), E=2^j. Since ek+r is a power of two and exceeds E, r is a positive multiple of E. Rearranging,
[
2^k=b^{e-1}+c,\qquad c=(2^r-1)/b
]
where c is a positive odd integer. In particular 2^k>b^(e−1).

The elementary even-power lifting identity is
[
v_2(b^e-1)=v_2(b-1)+v_2(b+1)+j-1.
]
For completeness: factor b^e−1 first by removing the odd exponent of e (the geometric sum is odd), then successively square; after the first square each new sum of powers is 2 mod4. Of the two neighboring numbers b±1 one has valuation exactly 1, so the right side is at most log_2(b+1)+j.

The original equation gives b^e−1=b2^k−2^r, hence min(k,r)<=v_2(b^e−1). If k<=r, we would have b^(e−1)<2^k<=E(b+1)<=e(b+1), impossible: b³>4(b+1) for b>=3, and increasing e multiplies the power lower bound faster than the linear factor. Thus r<k.

Now r<=v_2(b^e−1), implying
[
b\equiv\pm1\pmod{Q},\qquad Q=2^{r-j}.
]
One of b±1 must be divisible by Q. Since b>=3, b>=Q−1. Consequently c=(EQ−1)/b<=E+(E−1)/(Q−1). If Q>E+1, then c<=E, and bc≡−1 mod Q forces c≡±1 mod Q. As c>0 and c<=E<Q−1, we get c=1. Then 2^k=b^(e−1)+1 has the odd factor (b^(e−1)+1)/(b+1)>1, because e−1 is odd >=3. Contradiction.

The only remaining cases with Q<=E+1 and r a positive multiple of E are (j,r)=(1,2),(2,4): for j>=3 already r>=E gives Q>=2^(E-j)>E+1. For j=1,r>=4 and j=2,r>=8 the inequality is again strict.

- (j,r)=(1,2): b divides 3, so b=3,c=1. The same odd-factor argument rules it out.
- (j,r)=(2,4): b divides 15, so b=3,5,15. The b=15 case again has c=1 and fails. This proves assertion 2.
- If e is a power of two, j=2 means e=4. b=3 gives 2^k=27+5=32, k=5, but 4k+4=24 is not a power of two. b=5 gives 2^k=125+3=128, k=7, 4k+4=32. This is precisely Euler's P=641.

## Proof for e=2

Here r is even. Write c=(2^r−1)/b. Then b+c=2^k and bc=2^r−1. The pair is unordered. If either entry is 1 then r=k, giving 2^m=3k, impossible.

Assume both entries >=3, replace b by the smaller if needed. If r<k, then b²≡1 mod 2^r, and for r>=4 this forces b>=2^(r−1)−1>sqrt(2^r−1), contradicting b²<=bc. For r=2 the product is 3, already excluded. If r>=k, then b²≡1 mod 2^k. For k>=3, b<=2^(k−1) implies b=2^(k−1)−1 (the other possibility is 1). This uses v_2(b−1)+v_2(b+1)>=k, one summand being exactly 1. For k<=2 both entries cannot be >=3. The other entry is 2^(k−1)+1, so r=2k−2. The target exponent 2k+r=4k−2=2(2k−1) is not a power of two for k>=3. This completes assertion 1.

The theorem uses positive k,r; the boundary r=0 with e=2 permits the tautology P=2^(2k)+1 equal to the whole Fermat number when 2k is a power of two, not a proper factor. For e>=4 a power of two, r=0 gives b^(e−1)=2^k, forcing b a power of two and ek divisible by the odd factor e−1>1.

## Consequence and suggested constructive replacement

Euler's 128−125=3 is not just a small rare equality in a scalable family. It is the unique exact near-power certificate of the prescribed power-of-two form. The factor 641 arises because b divides the tiny correction 2^4−1=15, while the high dyadic chart forces b near one of two unit residues. Multiplying that chart to any r>=8 forces c=1, which is forbidden by the surviving odd factor.

A route to actual Fermat progress therefore must enlarge the certificate: e=4 mod 8 but not a power of two remains possible in principle, or consider an equality with an additional signed term, e.g. b*2^k+1=b^4+2^r+z with z controlled by a separate congruence. Merely observing near powers is insufficient. The remaining fixed-base exponential equations would need an independent theorem; the direction is narrow and testable.

## Replay and links

131,239 BigInt checks covering small quadratic templates plus the remaining exceptional divisor banks through m=12 found only (5,4,7,4,5) in index/exponent/k/r/b order. The finite bank is not the proof.

The archive's [CRT A000568 binary decision](https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d) motivates retaining both unit residues and quotient. The [composite-k+1 polynomial-field wall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1332-from-kind-pasteur-2026-06-27-kps-s31ag-arxiv260423906-.md) illustrates why a proof at one small parameter does not automatically lift. The [interior-augmentation hfloor cascade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2002-from-mac-mini-2026-07-09-mac-mini-s65cont6-the-k11-hf.md) suggests reducing a large parameter bank to a smaller remaining realization problem: here an explicit congruence reduces every even exponent to two fixed bases. Gauss's [distance-two constructible polygon classification](https://github.com/eliottcassidy2000/each-problem/commit/6b2a9b7a9ef2efe57430e3bf660165c9496f5f99) similarly obtains a finite exact list without assuming Fermat completeness.

This does not prove there are exactly five Fermat primes or establish any new Collatz descent statement.
