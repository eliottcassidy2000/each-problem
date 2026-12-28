# Golden three-step correction: exact joint dyadic/pentadic clock

Randomized corpus pass C020, lines 7601–8000, coverage 18/120. The source compares 89=4*21+5 with the five-address affine clock modulo 25 and explicitly distinguishes decimal from binary observations. This extends that particular arithmetic seam to every precision. It does not claim an implication for Collatz or prove the Fano cubic extremum for new parameters.

## 1. The complete Fibonacci family behind 84 -> 89

Put A=[[1,1],[1,0]], F_0=0,F_1=1 and L_n=F_(n-1)+F_(n+1). Since A³=4I+A^(-3),
[
F_{k+3}=4F_k+F_{k-3}.
]
To have the starting address 4F_k in the five-clock fiber 4 mod 5, and the correction divisible by five, one needs k=8 mod 20. Indeed the Fibonacci pair repeats modulo 5 at period 20; the only allowed k among 3,8,13,18 is 8. These conditions repeat exactly. For k=8+20t, t>=0, set X=4F_k, Y=F_(k+3), D=Y-X=F_(5+20t). The initial t=0 is (84,89,5).

The golden companion B(n)=floor((n+1)/phi) gives B(X)=4F_(k-1), B(Y)=F_(k+2): the Fibonacci approximation error F_(k-1)-F_k/phi=phi^(-k) for even k, and the opposite sign for odd k. Here phi^(-1)-4phi^(-k) is in [0,1) and phi^(-1)+phi^(-k-3)<1. The norm x²-xy-y² is -16 on X's golden row and +1 on Y's golden row, for every t. Thus the residue crossing never erases the norm distinction.

## 2. Pentadic clock isometry, including both endpoints

For t != u,
[
v_5(D(t)-D(u))=1+v_5(t-u).
]
Moreover X and Y individually satisfy the same formula. In units modulo 5 their difference slopes relative to D are 3 and 4 respectively:
[
\frac{X(t)-X(u)}{D(t)-D(u)}\equiv3,\qquad
\frac{Y(t)-Y(u)}{D(t)-D(u)}\equiv4\pmod5.
]

Proof: A^20=I+5M with M=[[2189,1353],[1353,836]], M mod 5=[[4,3],[3,1]]. If t-u=5^a w>0, 5 does not divide w, binomial expansion gives (I+5M)^(t-u)=I+5^(a+1)wM mod 5^(a+2). This follows by iterating fifth powers, then taking a unit power. Also A^(20u)=I mod 5. The (1,2) entries of A^5 M,A^8 M,A^11 M mod 5 are respectively 4,3,1. Multiplying the middle by four gives slopes 4,2,1; their ratios to 4 are 1,3,4. All are units. Reverse t,u for the negative difference.

In particular t -> D(t)/5 is an onto isometry of Z_5: at every finite precision it is injective on all residues of t and hence bijective. Likewise (X-84)/5 and (Y-89)/5 are onto isometries. These are exact endpoint laws, not a pseudorandom assumption.

## 3. The dyadic clock has three distinct fibers -- no pure five rotation

Split t=r+3u, r=0,1,2. Then the difference formula is
[
v_2(D(r+3u)-D(r+3v))=\begin{cases}
3+v_2(u-v),&r=0,1,\\
5+v_2(u-v),&r=2 .
\end{cases}
]
The three images on Z_2 are precisely
[
5+8\mathbb Z_2,\qquad 1+8\mathbb Z_2,\qquad 2+32\mathbb Z_2.
]

Proof: for indices n=5+20r+60v and u>v, let m=30(u-v). The identity F_(n+2m)-F_n=F_m L_(n+m) holds for even m, by the Binet formulas (or addition identities). Write u-v=2^a w with w odd. For j=15w (odd multiple of 3), F_j has valuation 1 by the Fibonacci pair period 6 modulo 4; L_j has valuation 2 by the Lucas pair period 12 modulo 8. Doubling via F_(2j)=F_j L_j gives v_2(F_(30w))=3. Further doublings each add 1 because an even multiple of 3 has L congruent to 2 mod 4. Thus v_2(F_m)=3+a. The other index n+m is odd and divisible by 3 precisely for r=2; its Lucas number has valuation 2 in that case, zero otherwise (check the same short periods). This proves the formula. The initial F_5,F_25,F_45 are 5 mod 8, 1 mod 8, 2 mod 32. Division of each difference by its stated power of two yields an isometry, so all residues in each claimed class occur. They are disjoint.

Combining Sections 2 and 3 by CRT on u (multiplication by 3 is invertible mod every 5-power) proves the exact all-precision joint image: an integer d occurs as D(t) modulo 2^b 5^a, a>=1, b>=0, iff d=0 mod 5 and its dyadic reduction is in the reduction of one of those three classes. This is a residue occurrence theorem, not an assertion every such integer is a Fibonacci number.

For b>=5 the dyadic image has 9*2^(b-5) classes, hence the joint image has 9*2^(b-5)*5^(a-1) classes. The product of the dyadic and pentadic image densities is 9/160. The three branch masses under uniform time are equal, not proportional to their image sizes.

In particular, for the +5 step modulo 25, the only possible decimal corrections modulo 100 are 5 and 30; the pure pentagonal rotation 80 (which preserves mod 4) never occurs anywhere on this whole Fibonacci family. This proves a genuine obstruction to realizing the corpus's decoupled pentagonal translation by golden three-step transport. The norm, the binary phase, and the pentadic phase are distinct observers.

## 4. Replay and archive links

Exact BigInt calculation compared every pair 0<=t<u<120 (7,140), checking the pentadic valuation and the dyadic valuation when t,u share a branch. Finite residue image replay checked all 32 combinations 1<=a<=4 and 0<=b<=7 with period 3*2^max(0,b-3)*5^(a-1). At b=7,a=4 the exact image is 4500 residues of the 80000 possible. No extrapolation of those finite tests is needed in the proof.

- [Residual cut-cycle factorization](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe) suggests pricing the correction separately from the main dilation; here both endpoint slopes and correction slopes are explicit.
- [Genuine-wide slack-floor failure](https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf) warns that a larger sample is not a proof of compatibility; the different dyadic depths 3 and 5 arise from the Lucas factor.
- [Saturated deep-well 182 and far-peel distinction](https://github.com/eliottcassidy2000/math/commit/3e2daea6ef925fe8cff7bd21aadbdef1b670540d) is a parallel for the separation by scales: the exact image is three local balls, not a uniform single-scale bank.

There is a concrete connection to the preceding [physical clock code](https://github.com/eliottcassidy2000/each-problem/commit/c5b54b451af1c251c59e61297ace56c76b9b3f72): a named branch is required before treating the observed correction as an invertible time coordinate. Its ramified 2-adic depth differs by two bits of binary precision, although all three branches have the same 5-adic precision tariff. Euler's next nilpotent rung concerns a separate error-correction problem.

Next: extend this exact joint law from the three-step Fibonacci/Lucas transport to odd shifts j (trace L_j and reciprocal correction F_(k-j)), with restricted congruence classes at their ramified primes. In particular, identify shifts admitting a genuinely pure mod-4 pentagonal rotation rather than the obstruction proved here.
