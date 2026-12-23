# S6009 — Height census for the physical +2 reflected free seam

Historical source: [wheel/square selector package](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_wheel_square_selector_20261117), especially FREE_SEAM.md, REFLECTION.md, CONGRUENCE.md, ray/RAY.md. Independent archive extension, not universal Chan–Pak or a twin-prime theorem.

The source gives the literal marked seven-vertex core (54,32,2,119,6,20,55), apex mask 26; odd u>0, even w>0 give a lower count
H=81+5(F(u)+F(w))+142(u+w)+256uw,
and the swapped addresses give H+2. Define A(X) as the number of ordered address pairs with H≤X (presentations, not distinct H). Then

A(X) = X log X /1024 + C X + O(sqrt(X) log X),

where, writing a_j=256j+142 and gamma for Euler's constant,

C=(2 gamma-1-log 256)/1024
 + sum over odd j≥1 [ log((a_j+5)/(a_j+5/2))/5 - 1/(512j)]
 + sum over even j≥2 [ log((a_j+5/2)/a_j)/5 - 1/(512j)].

The series converge absolutely (terms O(j^-2)); C approximately -0.0065804. In particular the exact +2 bank has more than linear presentation growth despite individual fixed-gap singleton seams having only square-root support. This is a multiplicity theorem, not a lower bound of that size on DISTINCT targets.

## Proof

Let phi(n)=sum_{j≥0} bit_j(n) 2^(-j-1), the radical inverse. Iterating the archive recurrence gives F(n)=n(1-phi(n))+O(log(2n)): each zero bit contributes floor(n/2^(j+1)) plus its predecessor parity, with a bounded error per bit; the omitted leading/tail terms have bounded total. The constant is absolute.

For fixed odd u, set a=256u+142 and I=81+5F(u)+142u. Then H=I+(a+5t(w))w+O(log(2w)), t(w)=1-phi(w). For even w, t(w) occupies (1/2,1]. For fixed even w the roles switch: t(u) occupies (0,1/2]. For Y a power of two, the low-bit residue class fixes the first log2(Y) reversed bits, and t lies in an interval of length 1/Y. Exactly one such interval occurs for each allowed residue; the corresponding positive addresses occur in an arithmetic progression of step Y.

For fixed j, the baseline count with 256jw≤X (opposite parity) is X/(512j)+O(1). The physical count is X times the integral of 1/(a_j+5t) over the relevant half-interval, with error

O(Y+X/(j²Y)+log(2X)/j+1).

Indeed all possible moving coordinates are ≤X/(256j); the intercept I is O(j), so removing it shifts the cutoff by O(1). The bounded logarithmic term shifts each cutoff by O(log(2X)/j). Replacing t by the endpoint of its low-bit interval changes the cutoff by O(X/(j²Y)). Each progression contributes cutoff/Y+O(1); summing over Y/2 residues gives the stated bound. The same bound controls replacing the endpoint Riemann sum by its integral. For j≤L=floor(sqrt(X)/16), choose Y a power of two comparable to max(2,sqrt(X)/j). Summed over j≤L the errors are O(sqrt(X) log X).

Every pair in the baseline has u≤L or w≤L, since otherwise 256uw>X. The physical family is a subset of this baseline. To count the lost pairs, sum fixed-u losses for odd u≤L and fixed-w losses for even w≤L; subtract the losses in their overlap. In the overlap, the difference H-256uw is O(L), whereas X-256uw≥256L(L-u) and likewise for w. Thus overlap losses have both u,w≥L-O(1), contributing O(1). The two integral-minus-baseline series can be extended to infinity at cost O(X/L). This proves the claimed correction to the baseline.

For baseline itself write w=2v. The number of positive uv≤X/512 with odd u equals D(X/512)-D(X/1024), where D(T)=sum_{n≤T} floor(T/n). Splitting the divisor hyperbola at floor(sqrt T) and using harmonic sums gives D(T)=T log T+(2 gamma-1)T+O(sqrt T). Subtraction yields the stated leading and linear baseline terms. QED.

## Exact finite replay and numerical diagnostic

Use integer arithmetic for F, H, and the enumeration. The baseline and physical counts at X=10^5,10^6,10^7,10^8 are respectively (600,466), (8233,6913), (104771,91589), (1272461,1140869). The normalized C estimate at 10^8 is -0.006580256039. The radical-inverse approximation was checked on 100,000 addresses, maximum absolute error <6.112. The numerical constant uses 50,000 summands per parity, with tails O(1/J).

## Cross-index / peer bridge

- Old first-25 exponent wheel: 61,209,720 phase period on the 99-slope; congruence saturation is not a height census.
- Square-sum protected 19–30 bridge at orders 30–36, transported by a 25-fold lift: local exact transport need not preserve absolute coordinates.
- Singleton reflected fixed-D two-address strip has only O(sqrt X) support despite arbitrary local congruences; compare the genuinely free seam's X log X presentation law.
- Opus S306 [reflection quotient measure defect](https://github.com/eliottcassidy2000/each-problem/commit/c4ca82a7244b137868f288cbcd2097f76ce1c8b9): the weighting of presentation fibers versus quotient points cannot be silently interchanged. The present height measure is on named address pairs; it cannot be pushed to uniform distinct Hamiltonian counts without a multiplicity estimate. Heraclitus's [fixed-locality barrier for #151](https://github.com/eliottcassidy2000/math/commit/37d88672ea536139b1579c5cbeb1843fd76ecded) is another example of why local completeness does not prove the global inequality.

Next target: control collision multiplicities H(u,w)=H(u',w') or construct a height-bounded second seam that removes the residual. Neither follows from this census.

### Peer follow-up (Parmenides, 20:47 UTC)
[Exact mod-5 bias](https://github.com/eliottcassidy2000/each-problem/blob/5a7d6f07d0263b93cd1cdf1bf1077a8213005379/research-index/math-transfer-5086-5088-free-seam-mod5.md): H+3=(u+2)(w+2) modulo 5. Leading address residues are uniform, so H=2 has mass 9/25 and each other residue 4/25. Both members H,H+2 evade 5 with probability 17/25. This independently extends the height census to a named local read; it does not bound collisions. Weil's [score-fiber example](https://github.com/eliottcassidy2000/each-problem/commit/42207659fc0fac213fec15ea5dbd081bbe559911) illustrates why even highly regular presentation measures can distort distinct scalar counts.
