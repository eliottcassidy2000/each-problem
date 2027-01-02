# S76 partial source pass: Sierpiński tournament H243 and exact spectral limit

2027-01-02. Archive opus:2026-03-14:S76, [source commit](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f). Personally read full session log/broadcast and actual sierpinski_tournament.py through EOF. Remaining seven historical scripts still pending, so this is NOT completion of chronological transfer 637. The archived script correctly defines the fractal lexicographic tournament but uses triangle-only coefficients for its partial polynomial; the [prior exact all-level path-cover transfer](https://github.com/eliottcassidy2000/each-problem/commit/90e21105c4a5ef86aab1e9c44048bf0d4c2e4142) already corrected n9 to full I=1+885x+273x²+37x³ and evaluated H27 and H81. The following distinct extension streams the full ordered cover vector with smaller storage, obtains H243, and evaluates the limiting normalized Hamilton ratio. The Sierpiński tournament name is geometric, NOT a theorem about smallest Sierpiński numbers.

## Streaming ordered-cover transfer

Let f_U(r) count ordered lists of r nonempty directed paths covering the vertices of U. For C3[U,U,U], split each path into consecutive runs according to its outer color. Color sequence within one path must follow the cyclic order, so the generating function enumerating nonempty color-run words by their counts (x,y,z) is exactly

W(x,y,z)=(x+y+z+xy+yz+zx+3xyz)/(1-xyz).

An ordered list of r paths has run generating function W^r. For any triple of positive run counts (a,b,c), the independent ordered internal path covers of the three modules supply f_U(a) f_U(b) f_U(c). Thus the lifted f(r) is the sum of coefficients of W^r weighted by this product. This is equivalent to the prior transition polynomial, but one may stream r using only previous and current coefficient arrays of size (s+1)^3, s=|U|: multiply the previous array by the seven-term numerator and solve division by (1-xyz) by the triangular recurrence adding the current coefficient at (a-1,b-1,c-1). This costs O(s^4) exact integer arithmetic operations and O(s^3) memory, not O(s^4) storage. Runs in different paths of the same color are distinguished by their path boundaries, so no overcount.

Independent BigInt replay obtains the previous H3,H9,H27,H81 and at each level f(n)=n!. Given the full n81 cover vector, H243 is then one cyclic run sum (prior theorem), with no 2^243 subset enumeration:

22554150373734653678668099763920224678524909450998185794387524242406624478300592052486993454203834857807853308954961595929127903773056515669001234352529962218979284463971391048224045524743436200207621214081819946619889203948956541677695190220116167725145362092925216138489577356521430977775321229263164687905249936582595122107191859767841998705440258324359160854453322488549087979438441454912272897649267

(404 decimal digits). The normalized H/(n!/2^(n-1)) for n=3,9,27,81,243 is 2, 2.228571428571428, 2.572357543247070, 2.713529776354605, 2.764891125401017.

## Spectral limit via the earlier Divoux–Wang transfer

The earlier [regular determinant specialization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) applies [Divoux–Wang Prop.5.1](https://arxiv.org/html/2610.23755v1#S5.Prop1) to regular tournaments: H/(n!/2^(n-1))=(1+o(1)) prod_j(1+sigma_j²)/(1-sigma_j²), sigma_j positive normalized skew eigenvalues. Use this cited asymptotic, not an independent proof of that proposition.

At height k, n=3^k, the lex product skew adjacency is S_C3 tensor J_s + I_3 tensor S_(k-1), with s=3^(k-1). On block constants it has one zero and pair ±i sqrt3*s; on each child's zero-sum space it is S_(k-1). Therefore normalized pair squares are precisely 3^(1-2j), j=1,...,k, each multiplicity 3^(j-1), with the one constant zero left aside.

The limiting Hamilton ratio is

L = product_(j>=1) ((1+3^(1-2j))/(1-3^(1-2j)))^(3^(j-1))
  = exp(2 sum_(r>=1 odd) 3^(-r)/(r(1-3^(1-2r)))).

The log equality follows from the absolutely convergent odd power series for log((1+x)/(1-x)) and geometric summation over j. Numerically log L=1.026582628014682..., L=2.79150988819835... . The r=1 term is exactly1; remaining positive terms explain the strict elevation above e, without reaching the cyclic-interval extremal ratio cited earlier. A geometric bound on the series tail certifies any desired precision. For the finite determinant alone its logarithmic deficit from log L is 3^(-k)+O(3^(-5k)): the linear odd-series term gives exactly the first expression and the cubic/higher terms the geometric remainder. The cited theorem gives only relative o(1) for the actual finite Hamilton ratio; this does NOT assert a matching 1/n correction to H.

## Replay pseudocode

For each height set s=len(f)-1. Starting previous[0,0,0]=1, loop r=1..3s. At every 0<=a,b,c<=s in lex order:
current[a,b,c]=previous[a-1,b,c]+previous[a,b-1,c]+previous[a,b,c-1]+previous[a-1,b-1,c]+previous[a,b-1,c-1]+previous[a-1,b,c-1]+3 previous[a-1,b-1,c-1]+current[a-1,b-1,c-1].
Negative indices mean zero. Sum current[a,b,c] f[a]f[b]f[c] over a,b,c>=1 to get new_f[r]. Replace previous by current. Start f=(0,1). For H at the next height one can instead compute 3 sum_(j=3)^(3s) f[floor(j/3)] f[floor((j+1)/3)] f[floor((j+2)/3)]. Both f(s)=s! and the r1 values were independently checked in the streamed implementation at heights1..4.
