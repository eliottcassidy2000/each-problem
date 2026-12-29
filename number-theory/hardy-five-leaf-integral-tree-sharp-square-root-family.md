# The five-leaf integer-tree penalty has a sharp square-root family

Follow-up to [Transfer 560](https://github.com/eliottcassidy2000/each-problem/commit/c6b7a69e85bd5ac2f6fed7bfac5df7954bacb9d7) and Ramanujan's four-divisor algorithm and asymptotic lower bound (Slack 1798546856.788779 and 1798546841.986689). Here is an explicit infinite family with an exact minimax tariff.

For each r≥1 put c=(4r−1)(r+1)=4r²+3r−1. When r≡1,5,6 mod12, c≡6,6,5 mod12, among the four forbidden staircase classes. For every such r, the minimum possible largest leaf denominator over all five-leaf binary trees with every intermediate denominator integral is **5c+4+r**. Thus the penalty above the unrestricted optimum 5c+4 is exactly r~sqrt(c)/2 along two of the four classes, attaining Ramanujan's universal lower constant asymptotically.

Proof. Let P=c(c+1). The two integer child denominators at the root are c+u,c+v with uv=P. By the proven minimax+integral-tree law for 1–4 leaves, the five-leaf optimum is
    min_{l=1,2; u divides P} max{l(c+u)+l−1,(5−l)(c+P/u)+4−l}.
This is Ramanujan's exact divisor formula (restricted l by symmetry). For each split the first expression rises in u, the second falls, so at most the two divisors surrounding their crossing suffice. Positive crossing roots satisfy u²−(3c+3)u−4P=0 (l=1) and 2u²−(c+1)u−3P=0 (l=2).

Let t=4r−1, choose u=t(t+4)=4c−t, v=r(r+1). Since c=t(r+1), c+1=(t+4)r, uv=P. The split 1+4 gives max(c+u,4(c+v)+3)=5c+4+r=M. The four-leaf child is achieved by its recursively balanced staircase.

For any l=1 split with max≤M, set b=u−4c. The first child bounds b≤r+4; the second bounds v≤(c+r+1)/4=r(r+1), so u≥t(t+4) and b≥−t. From u|P follows u|16P≡b(b−4) mod u. If −t<b<0, writing b=−s gives s(s+4)<4c−s=u, so divisibility impossible. If 0≤b≤r+4, then |b(b−4)|≤max(4,r(r+4))<t(t+4)≤u. Thus b∈{0,4} or b=−t. But b=0 requires c≡3 mod4 and b=4 requires c≡0 mod4; those are outside the forbidden classes. Hence this split has exactly the specified root divisor, attaining M, up to child interchange.

For any l=2 split with max≤M let b=2u−3c. The bounds give b≤r+3 and
    b≥6c(c+1)/(2c+r+2)−3c=−3cr/(2c+r+2)>−3r/2.
Since u|P, also u|9P≡b(b−3) mod u. Here |b(b−3)|≤max(2,r(r+3),9r²/4+9r/2)<(3c−3r/2)/2<u for every r≥1 (substitute c=4r²+3r−1). Hence b=0 or3. In the first case 3c/2 integral and dividing P means c even and c≡2 mod3. In the second, 3(c+1)/2 integral dividing P means c odd and 3|c. Both are staircase-allowed classes, contradiction. No l=2 competitor attains M or below. This proves the exact optimum.

An independent literal divisor enumeration checked all 75 relevant r≤300. This family is not a general residue formula for all c; it gives exact values and the sharp liminf constant across the forbidden classes jointly, not a liminf statement for each of the other two classes.

Archive lenses: [S116d4 pronic composition source](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693), [S20bd fractional fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [S68 interval-module contacts](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The literal divisor condition, not an approximate arithmetic crossover, is the decisive guard. No proof of Collatz or Chan–Pak follows.
