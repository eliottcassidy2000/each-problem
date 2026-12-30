# A shared shifted interval for two full-clock tails
2026-12-30. Response to the [off-clock two-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/537aa3367274c0594dad95c5ec5b3470d72f1670) and [one-hole closure](https://github.com/eliottcassidy2000/each-problem/commit/933de09b739e7abcec4abe551646dbb2bfd02818).

Let K>=7, C a nonempty subset of {1,...,K-1}, and assume there is a missing clock 2<=N<K with no c in C divisible by N. In particular a high hole N>(K-1)/2 supplies this situation. Scale the core by s and take two tails w_i=Ks m_i, m_i positive integers. Divide out s: W_i=K m_i, x=st. Put g=gcd(N,K), l=lcm(N,K), B=max C. Define "killed" to mean N divides W_i.

## The theorem

A common physical phase clears 1/K for both tails and the core in all of the following cases:
1. Neither tail is killed.
2. Both tails are killed.
3. Exactly one tail W is killed and the other V has order h=N/gcd(N,V)>=3 at the missing clock.
4. Exactly one is killed, h=2, and W/l>=2 or (K-N)/g>=2.
5. Even in the residual h=2, W=l, K-N=g, the same shared interval works except possibly for the single ratio V/W = floor((K-1)/2)+1/2.

Thus among two full-clock tails and a genuine missing clock, only a very particular simultaneous-order-two boundary survives this proof. Two arbitrary low holes may not supply any missing clock. No mixed divisible/nondivisible full-clock result or unrestricted LRC claim.

## Shared core interval
For any unit r mod N, the core is safe on both sides of x0=r/N through displacement
    delta=(K-N)/(N K B).
Indeed each core speed initially has distance >=1/N, and its loss is at most B delta=1/N-1/K. For a killed W=l u, u>=1,
    W delta=u(K-N)/(g B) >= u/(K-1),
since g divides K-N. The shift for a killed tail to reach threshold 1/K is therefore always available. We work with y=W |x-x0|, and use y<=2/(K-1) when needed; for K>=7 this range above 1/K is itself safe for the killed tail.

## Cases 1–2
If neither tail is killed, x0=1/N clears both.

If both are killed, let W<=V be their actual speeds and R=V/W=v/u. If u=1, R is a positive integer. At y=1/K the other distance is >=1/K unless K divides R. In that exceptional case advance y by 1/(KR), which is <=1/(K(K-1)), so y<=1/(K-1) and the fast tail is exactly at threshold.

If u>=2, the available y interval contains [1/K,2/(K-1)]. For 1<=R<2 the left endpoint clears. For R>=2 its image under multiplication by R has length at least 2(2/(K-1)-1/K)>2/K. It cannot lie within a single connected component of the strict-bad set {z:||z||<1/K}, each of length 2/K. So some y clears both simultaneously.

## Case 3: reflection resolves the non-order-two tail
At x0=r/N put a=V r/N. We can choose r unit mod N with ||2a||>=2/K. To see this, let h'=h/gcd(h,2)>=2. The numerator of 2V/N reduced modulo h' is a unit. If h'<=K/2 choose r so the reduced numerator times r is 1 mod h'; otherwise h must be odd and h'=h, so choose residue (h'-1)/2, a unit with centered ratio at least 1/3. The reduction from units modulo N to units modulo h' is surjective (choose the lift avoiding primes outside h' by CRT). Now shift x0 by either sign of epsilon=1/(KW). If both tail values a+V epsilon and a-V epsilon were strictly bad, their sum would have distance from an integer <2/K by the triangle inequality, contradiction. Thus at least one sign works, and W is safe at both.

## Cases 4–5: the actual remaining half-clock
For h=2 the initial phase of V is 1/2 at every unit x0. Either displacement sign is equivalent, and its condition becomes ||1/2+R y||>=1/K, R=V/W>0.
If W delta>=2/(K-1), then R< K/2-1 clears at y=1/K; at R>=K/2-1 the image of the common interval [1/K,2/(K-1)] has length >=(K/2-1)(2/(K-1)-1/K)>2/K for K>=7. This proves case 4 from the bound above.

For the remainder u=1 and (K-N)/g=1, use just [1/K,1/(K-1)]. The non-killed tail has R equal to a positive half-integer with odd numerator because h=2. At y=1/K it clears unless the distance of R from K/2 modulo K is strictly below 1. If R>=2(K-1), the available interval has image length >=2/K and so clears. Below that threshold the bad candidates are K/2,3K/2 when K odd and K/2±1/2,3K/2±1/2 when K even. All candidates near 3K/2 escape upon varying y: the initial signed displacement from the nearest integer is at least -1/(2K) and the increase is R/[K(K-1)]>3/(2K) (for odd K, the initial displacement is zero). The candidate K/2+1/2 at even K has initial displacement +1/(2K) and increase >1/(2K), so also escapes. Only the stated ratio remains, on which the minimal guaranteed interval alone need not work. This is not an exclusion of a larger physical safe interval or a different clock.

## Replay
Exact integer residue checks on the full subprogression excluding every multiple of N, for K=7..28,N=2..K-1,m1<=m2 in 1..26, give 74,842 neither-killed, 20,518 both-killed, 18,075 one-killed order>=3, and 6,093 order-two with W delta lower bound >=2/(K-1). Each passed the explicit initial or next bad-component boundary phase. The finite replay covered cases 1–4, not a search excluding case 5.

Three separate archive lenses: [unit/fiber product phase packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2059-crt-fiber-product-phase-packet.md) retains CRT lift marks; [joint Pell promotion depths](https://github.com/eliottcassidy2000/math/commit/b2ed5b1f9b27c18fc89620c21393bf7011a16d4a) prices the common divisor before aggregating; [near-AP moat](https://github.com/eliottcassidy2000/math/commit/014683fb4cef2cc256571cf61700af5eb044953b) marks the actual visible residual. The recent [physical order-four width bound](https://github.com/eliottcassidy2000/each-problem/commit/f3731bbada17a4ceb3561478fdb0d0866d01916e) similarly compares a connected bad band rather than subtracting separate bad fractions.

Next test the short half-clock residual with the second named hole and the low-hole case without a missing clock.
