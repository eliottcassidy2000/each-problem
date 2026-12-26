# One minimum-order hidden third-slot seed for all three CRT primes

This gives an alternative to the [joint strong equal-score \(2,3,5\) construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798249913302619). One nine-site twin, rather than a cross-trade at order sixteen, suffices for **all higher digits at all three primes**. The result remains modular: for positive \(a,b,c\) every unit modulo \(2^a3^b5^c\) occurs as an actual Hamilton count of a strong tournament at one shared order \(O((a+b+c)^2)\), with identical named scores across the bank. This gives no exact absolute-count realization.

## The first hidden third-slot order

Let \(P_j\) count ordered \(j\)-path covers allowing empty slots; \(P_1=H\). Color the blocks by slot and expand their Hamilton counts by the odd-cycle packing identity. A pack of \(q\) disjoint directed odd cycles on \(\ell\) vertices contributes \(2^q j^{n-\ell+q}\): contract each named cycle to one atom, then assign the resulting atoms independently to slots.

At orders \(n\le8\), the only possible exponents below \(n-2\) are \(n-4,n-6\) (omitting unavailable exponents). Scores fix the coefficient of exponent \(n-2\) because that exponent reads triangles. Therefore equal scores, \(P_1\), and \(P_2\) determine the entire profile \(P_j\) through order eight. At \(n=9\) the new exponent one has coefficient \(2c_9\). If two boards agree in scores, \(P_1,P_2\), the differences at exponents \(5,3,1\) are in ratio \(1,-5,4\); hence \(\Delta P_3=60\Delta c_9\).

A literal pair has lex forward masks **19763775528 and 43912365728**, first bit least significant; named outdegrees \(2,3,4,4,4,4,5,5,5\), common \(H=2429,\ P_2=38572\), and \(P_3=318903,318663\). Their \(c_9\)'s are 163 and 159. Thus the first possible order nine is attained with \(H\) a unit modulo 30.

## A reusable switch formula

Define \(W_u(A)\) as \(A\to X\to y\to A\) with \(X\) transitive of size \(u\) and \(y\) a singleton. Then
\[
 H(W_u(A))=(2^u-1)P_2(A)+(3-2^u)H(A),\quad
 P_2(W_2(A))=-6H(A)+4P_2(A)+10P_3(A).
\]
For the first identity, when \(y\) is first or last there are \(2H(A)\) paths. When interior, a nonempty subset of the transitive \(X\) comes before \(y\), and \(A\) is split into two nonempty runs (count \(P_2-2H\)) or into only the right-side run (count \(H\)). This gives \((2^u-1)(P_2-H)\) interior paths. For the second identity split both ordered slots into maximal shore runs. There are at most three \(A\)-runs: without the singleton \(y\) each slot has at most one, and only the slot containing \(y\) can have two. For each number of \(A\)-runs the outer arrangement count is independent of the interior \(A\) and multiplies the number of ordered covers of \(A\) by that many nonempty paths. Thus the answer is a fixed linear combination of \(P_1,P_2,P_3\), determined by transitive \(A\) of sizes 1,2,3. Exact subset DP gives respectively \(32,100,296\) two-covers on these wrapped charts, which uniquely determines the stated combination.

To the nine-site twin append \(s\) copies of \(C_3\) and \(t\) of \(C_5\) by ordinal sum, with
\[
 (H,P_2,P_3)(C_3)=(11,100,465),\qquad
 (H,P_2,P_3)(C_5)=(11,200,1395).
\]
Here \(C_3\) is order five colex mask 145 (bit \(\binom j2+i\) on \(i<j\)), and \(C_5\) adds one transitive sink. The \(P_j\)'s multiply under ordinal sum, because each slot reads its path sections in the fixed component order. Apply \(W_2\), append \(w\) transitive singleton sinks, and apply \(W_4\). The two resulting Hamilton counts differ in absolute value by
\[
 36000\cdot2^w465^s1395^t,\qquad
 (v_2,v_3,v_5)=(5+w,2+s+2t,3+s+t).
\]
Indeed the first wrap keeps \(H'\) identical and exposes \(10\Delta P_3\) in \(P_2'\). The final wrap reads its difference multiplied by \(15\cdot 2^w\). Both final counts are units mod30: \(H'\) is a unit mod3, and mod5 it is \(-H\) if any \(C\) is present and \(3\cdot38572-2429\) otherwise, both nonzero. The final wrap multiplies \(H'\) by \(-13\) modulo 15. Each switch preserves scores and order.

## Joint steering

The low base is a constant stock, since only digits below level five are needed at each prime. There are equal-score colex pairs with ratios \(13/11,23/19,29/23,37/23\): their ordered mask pairs are \((136,145)\) at order five and \((4160,4354),(8328,8728),(1152,8728)\) at order six. Relabel each member by nondecreasing score. These ratios generate the unit group modulo \(2^53^55^5\). For verification the four binary characters (two on the unit group mod8, plus Legendre signs at 3 and 5) read the independent bit masks \(13,14,11,7\). The ratio \(13/11\) has square not 1 mod9 and fourth power not 1 mod25, so its projections generate both cyclic higher odd-prime parts. The finite abelian group decomposes into its primary parts, and generation on the 2-primary Frattini quotient suffices on that part. Stocking at most one full group exponent of each pair realizes the entire fixed low modulus. The constant stock here is intentionally not numerically optimized.

For each dyadic level \(k\ge5\) take one copy of the reusable switch with \(w=k-5,\ s=\max(b,c),t=0\); it leaves both odd-prime residues already fixed. For simultaneous odd levels \(k\ge5\), take two ternary copies with \(s=k-2,t=0\), and four quinary copies with \(s=0,t=k-3\); in both cases choose \(w\ge a\). The ternary choice has valuations \(v_3=k,v_5=k+1\), the quinary choice \(v_5=k,v_3=2k-4\ge k+1\). Thus at each level the other prime's digit already set at that level is preserved. Skip a prime once its precision is reached. Independent choices of multiplicities give every target by ordinary unit lifting, at a common ordinal-sum order \(O((a+b+c)^2)\). Add enough fixed \(C_3\)'s that \(P_2(A)\equiv0\bmod2^a5^c\).

For the final strong wrapper use a fixed connector \(B\). Construct it with \(H_B\) a unit mod30, \(P_B\equiv0\bmod2^a5^c\), and \(P_B/H_B\equiv1\bmod3^b\), where \(P=P_2\). Use sufficiently many fixed-prefix \(C_3\) pads (their ratio \(100/11\) toggles mod3); then use \(W_2\) of the nine-site twin with \(k-1\) old singleton sinks to get an equal-\(H'\) \(P_2'\) switch of valuation \(k\) for every \(k\ge1\). Two copies per level compensate the padded baseline. The pads ensure the divisibility and all \(H'\)'s are units mod30. The connector is fixed before choosing the target digits. The strong three-shore graph \(A\to B\to y\to A\) has
\[
 H_{\rm outer}=2H_AH_B+(P_A-H_A)(P_B-H_B).
\]
The cases are \(y\) first or last, or interior with a nonempty \(B\)-run before \(y\) and a nonempty \(A\)-run after it. The displayed expression is a fixed unit multiplier of \(H_A\) modulo each target prime power: the multiplier is \(3H_B\) at 2 and 5, and \(2H_B\) at 3. It therefore preserves surjectivity. The same named scores persist after the wrapper because the shores and all cross-arc directions are fixed.

Finite values can be replayed with \(H[\varnothing]=1\), endpoint subset DP for each induced \(H[S]\), \(P_2[S]=\sum_{U\subseteq S}H[U]H[S\setminus U]\), and \(P_3[S]=\sum_{U\subseteq S}P_2[U]H[S\setminus U]\). All comparisons are of actual ordered covers, not missing words in a formal residue chart.
