# Two independently sized nontransitive-base modules preserve an exact +2 switch

Extend Fermat's single-module dyadic rail https://github.com/eliottcassidy2000/each-problem/commit/7b577fd0a421e193c5c10b9eb42a11d67816ae46 and Hadamard's transitive-base sparsity https://github.com/eliottcassidy2000/each-problem/commit/0590e17622aa43b89bcd17d131756b0e938cdbc7. New: two genuinely distinct growing modules, one with up to two visits and the other up to three. Both nonconstant visit coefficient banks agree before/after.

Seven-site founder adjacency (out-neighbor lists):
0: 2,3,4,6
1: 0,5
2: 1
3: 1,2,5,6
4: 1,2,3
5: 0,2,4,6
6: 1,2,4
Take apices 5,6 and reverse 5→6. Sites 0 and 1 have opposite apex contacts. Replace sites 2 and 3 by transitive chains of lengths m,k respectively. They have different external contacts, not a disguised single module. The base on 0..4 is strong (0→2,3,4→1→0), and both apices have positive in/out contact to it, so all expanded boards are strong before and after the flip.

Compress visits to letters 2,3. Because 3→2 and the other five sites are fixed, every gap between fixed sites can contain at most one run of each growing type, in order 3 then 2. Hence at most six visits to either. The following full nonzero quotient coefficient bank enumerates all legal words; columns are visit counts r,s, before, after:
1 1 89 91
1 2 91 91
1 3 24 24
2 1 44 44
2 2 44 44
2 3 12 12
All others through 6×6 are zero. Exhaustive recurrence: f(M,r,s,last) counts suffix words given used fixed-site mask M, remaining occurrences r,s and prior letter last; sum f after appending any unused fixed site or available growing type with a legal founder arc, decrementing corresponding count. Start (0,r,s,−1), last −1 accepts all; terminal f(31,0,0,last)=1. This has at most 32·7·7·8 states per table entry. No adjacent copies allowed since diagonal is zero. These counts may be independently checked via that recurrence.

For a transitive module length l, P1=1, P2=2^l−2, P3=3^l−3·2^l+3. Substituting:
H=89+91P2(k)+24P3(k)+P2(m)[44+44P2(k)+12P3(k)]
 =2^m(12·3^k+8·2^k−8)+3·2^k−5.
The only changed coefficient is the one-visit-each entry 89→91; therefore H′=H+2 exactly for all positive m,k, with both boards strong. DP controls (m,k,H,H′):
1, 1, 89, 91
2, 1, 177, 179
1, 2, 271, 273
2, 2, 535, 537
3, 1, 353, 355
1, 3, 779, 781
3, 3, 3059, 3061
4, 2, 2119, 2121
2, 4, 4411, 4413.
For arbitrary inserted tournaments X,Y the same response is 2H(X)H(Y), so the +2 property is special to transitive inserts. The family has O((log X)^2) parameter possibilities through height X; fixed k while m grows gives an exponential rail, and the k layer includes a ternary term. It is not a dense spectrum. A possible next task is a variable-number of such modules without multiplying the single unit response, or a grammar with a free digit register rather than just two lengths.
