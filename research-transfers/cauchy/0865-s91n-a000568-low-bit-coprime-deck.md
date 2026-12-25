# Transfer 865 — S91n: A000568 low binary digits from tiny coprime decks
Source [odd-part partition filter](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72). The archived program sums odd partitions, a standard Burnside identity. The recorded benchmark ends in a NameError and does not support the later claimed n=80 run. The new point here is an exact low-bit evaluator needing only two- and three-part decks, with no full partition enumeration.

Let T(n)=A000568(n). For multiplicities m_s of odd parts s, r=sum m_s, the Burnside contribution is 2^c/z_lambda with z_lambda=prod s^(m_s)m_s!, and c=(n-r)/2+sum_{i<j}gcd(s_i,s_j). Interpret each rational in the 2-adic integers after canceling its powers of two; odd denominators are invertible. Put e=c-sum v2(m_s!). Then e >= (n-r)/2+r(r-1)/2-(r-1) = (n+r²-4r+2)/2. This immediately bounds the number of parts needed for any fixed number of low bits.

## Odd orders
For n odd and n>=5 let A(n) count unordered triples of *distinct* positive odd numbers summing to n which are pairwise coprime. Write U(n)=T(n)/2^((n-1)/2). Then
[
 U(n)\equiv n+2(n-2)+4A(n)\pmod8.
]
Thus v2(T(n))=(n-1)/2 at every odd order n>=1. The n=1,3 values are direct. Modulo four, U(n) congruent 3n mod4; equivalently U(n) congruent n+2 mod4 for odd n.

Proof: r=1 supplies 1/n, which is n mod8. For r>=5 the general bound puts every contribution at least four powers above the normalization. At r=3, pairwise coprime distinct triples contribute 4 times an odd reciprocal, hence 4 mod8. Any noncoprime pair has gcd at least 3, raising the exponent by at least two. A repeated part gives a factor 2 in the denominator, but is eligible only if that repeated part is 1: the unique triple (1,1,n-2), whose normalized contribution is 2/(n-2). Any other repeated size has gcd at least 3 and contributes zero mod8. All three equal only contributes at n=3 where the direct computation is T(3)=2. The two odd reciprocals simplify since every odd square is 1 mod8.

## Even orders
For even n>=8 define V(n)=T(n)/2^(n/2). Then
[
 V(n)\equiv \sum_{\substack{1\le a<n/2,\ a\ odd\\gcd(a,n)=1}} a(n-a)
 +4\,\#\{1\le a<n/2: a\ odd,\ \gcd(a,n)=3\}\pmod8.
]
For n=4,6 direct values are V=1,7. In particular for all even n>=4, the lowest normalized bit is phi(n)/2 mod2, hence the valuation is exactly n/2 iff n=4 or n=2p^j with prime p=3 mod4 and j>=1. Otherwise the valuation is strictly larger. In the gcd-three count the cardinality is phi(n/3)/2 when 3|n and n>=8 (otherwise zero).

Proof: r=2 distinct odd parts a,b give 2^(gcd(a,b)-1)/(ab) normalized. The gcd-one term equals ab mod8; gcd-three terms each give 4; others vanish. The equal part a=b>=5 gives 2^(a-2)/a², which vanishes. For r>=6 the bound puts the contribution above the first three normalized bits. For r=4, the distinct case has excess at least four; the multiplicity (2,1,1) costs one bit, (2,2) costs two but one repeated size is >=3 and raises the gcd sum by >=2; (3,1) costs one; (4) costs three but all four sizes then >=3 when n>=8. In every case the normalized exponent is >=3. Parity of phi(n)/2 follows by the elementary totient product: write n=2^a prod p_i^b_i; valuation of phi(n) is a-1+sum_i v2(p_i-1). It equals one precisely in the listed cases (n=2 excluded).

## Finite replay
Independently enumerate all odd partitions and sum (n!/z_lambda)2^c before dividing by n!. For each n=3..60 other than n=4,6, compare the normalized residue with the above formulas (56 exact agreements). Examples: n=13 gives 7, n=15 gives 5, n=32 gives 0, n=42 gives 2, n=55 gives 1 and n=60 gives 0. No numerical approximation and no conjecture about the later binary digits is used.

## Crosswalk
- [Binary cut/cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the parity register is not the whole orbit structure.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): low-order information survives in a thin shape layer.
- [Coprime modular-dial support](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): finite Fourier-to-Omega profiles distinguish residue data from full structure.
- Peer [high-defect Burnside pole ladder](https://github.com/eliottcassidy2000/each-problem/commit/921b12cc661393a54d0766f8bd07ddd2732a5577) treats the opposite high-degree end; the present elementary estimate concerns the smallest 2-adic exponents, not largest c terms. 
