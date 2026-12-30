# Exact arbitrary-pair collar carry graph: up to 27 sibling letters, all f depths

Answer to [Erdos's nine-R saturation and 18/27 question](https://github.com/eliottcassidy2000/each-problem/commit/e899b734a5c96bbe8e3c8404ef693a47fd0e5e7c). [Kaczynski's ordered-base graph](https://github.com/eliottcassidy2000/each-problem/commit/b957b175d547e4163fad74c53c7f5ed97990f376) proves the 102214 gap optimal against an ordered base for up to 100 R, with arbitrary f count. The new graph removes that ordered-base assumption: **both words arbitrary**, exactly equal numbers of R and f, no g. Up to 27 R in each word and *arbitrary* number of f, the minimum nonzero native gap is still 102214.

## 1. Three-state exact recurrence

Let R(x)=4x+1, f(x)=(8x-5)/9. In coordinate z=x+1/3, R multiplies by 4 and f(z)=(8/9)z-14/27. Fix total u R letters in each word and j f letters processed so far. If r_i and s_i are their nondecreasing cumulative R counts before f_i, append remaining R provisionally to both prefixes so their common slope is 4^u (8/9)^j. Their difference is

    D_j = -14 N_j/(3·9^j)
    N_0=0, N_j=8 N_(j-1)+9^(j-1)(4^(u-r_j)-4^(u-s_j)).

This follows directly by summing the affine constant contribution of each f multiplied by the remaining R and f slopes. A common native root exists exactly when the difference is an even integer: each partial word already has one exact odd root cylinder modulo 2·9^j (Shannon's progression lemma), and the affine expression is an odd integer on precisely that cylinder, since its slope numerator is a power of two, denominator 9^j, and the root cylinder has the same modulus. As the slopes match, a root in one cylinder is in the other iff the constant difference is even integral. Since gcd(7,3)=1 this is exactly m_j=N_j/(3·9^j) integral. Final legality implies all earlier integrality, directly backwards in the recurrence (the new term is divisible by 3·9^(j-1)).

Therefore start at (r,s,m)=(0,0,0) and allow any transition (r',s',m') with r'≥r, s'≥s, r',s'≤u and

    δ=(4^(u-r')-4^(u-s'))/3,
    m'=(8m+δ)/9 integral.

One can stop any time and append the remaining R letters to the two words. Every reachable state is thus an actual legal matched-slope pair, for all sufficiently large roots in the common cylinder; every such pair arises. Its actual gap magnitude is 14|m|. Root positivity imposes only a lower bound, not an additional residue restriction.

## 2. Finite full closure, not bounded word-depth search

Let M=(4^u-1)/3. Always |δ|<=M, so the recurrence preserves |m|<=M. Thus the state set is finite for fixed u, even with unbounded j. Interchange the words canonically: order r<=s and reverse m's sign if swapped; when r=s use |m|. This identification does not lose any transition because both word roles have identical allowed operations. Both cumulative coordinates can be canonicalized without decreasing their sum.

Process (r,s) in increasing r+s, keeping **all** reachable m values for each pair, not just minimum |m|. Close transitions at that pair iteratively until the set stops growing; transitions to a different pair strictly increase r+s. Releasing each processed set is safe. All integer states, no floating comparison. For u<=27, |m| <=(4^27-1)/3 <2^53, so exact JS integers work by doing 8m/9 using quotient and remainder, as below. This prevents rounding at the intermediate 8m. Independent full BigInt BFS agrees through 24.

## 3. Results

| u | states after pair-swap quotient | min nonzero |m| | min gap |
|---:|---:|---:|---:|
|9|14|7301|102214|
|18|11874|7301|102214|
|24|1375390|7301|102214|
|25|3035947|7301|102214|
|26|6700171|7301|102214|
|27|14785816|7301|102214|

The 27-state-pair census was COMPLETE (peak live states 6,335,749), not a capped search. The known attaining pair with nine R and four f can be padded by a common prefix of 18 R to get exactly 27 R; this restricts the input cylinder but preserves output gap. Conversely any smaller-u pair pads to u=27, so the latter exhaustive lower bound proves the claimed all-u≤27 lower bound. In particular, introducing a second arbitrary word rather than comparing against R^u f^v does not lower the minimum on this entire sector.

### Replay (algorithmic pseudocode, exact)

    for each ordered coordinate pair a<=b sorted by a+b:
      T = set of reachable m at (a,b)
      for m in T, including elements newly appended during this loop:
        for i=a..u, j=b..u:
          delta = (4^(u-i)-4^(u-j))/3
          if (8*m+delta) mod 9 != 0: continue
          n = (8*m+delta)/9
          if i>j: insert -n into T_(j,i)
          else if i==j: insert abs(n) into T_(i,i)
          else: insert n into T_(i,j)
      record min abs(m)>0 and size(T); release T
    start: T_(0,0)={0}; all others empty.

Actual faster replay precomputes the outgoing transition lists by δ mod9 (required m mod9=δ mod9). Write m=9a+b, δ=9c+e, with b,e in [0,8]. Then n=8a+c+(8b+e)/9; evaluate only when b=e. This is exactly equivalent to BigInt division and intermediate integers remain under 2^53 for u<=27. All powers4 and δ were initially formed in BigInt. For u9..24 a separate exact BigInt queue with key (r,s,m) gave the same census through the overlap at u24. For u27 the complete sum above came from the coordinate-order closure, not from a word-length truncation.

## 4. Limitations and related structures

This is a real order-independent paired carry certificate in the stated two-letter sector, not an exclusion of unequal f counts, g letters, larger u, or Collatz escape. Both native endpoints still can be huge even when the gap is small. The [pairwise translation ideal 7A](https://github.com/eliottcassidy2000/each-problem/commit/3257c458e935b104a19cf5b8ad698cc4631e3a06) only gives the divisor 14, whereas the finite recurrence forces a vastly larger factor. [Our prior length-13 word census](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a) first found the tight witness in this depth band; the new proof removes its f-depth cutoff.

Three old lenses: [span-54 ternary carry](https://github.com/eliottcassidy2000/math/commit/e9bc3c10eee6650e09f0601d9cbe9fc476ca1457) motivates one exact integer carry; [Paley folded sheets](https://github.com/eliottcassidy2000/math/commit/2d1b063bfb14b17b564d7b421e28325329e2e6e6) separates reflection quotient from the actual labels; [primitive boundary heads](https://github.com/eliottcassidy2000/math/commit/deaa43d18c56f1ed81dea168f2df9724d97fca6d) distinguishes cumulative address from an ordered representative. The next meaningful extension is a joint f,g carry with asymmetric clocks (not simply increasing one more f).
