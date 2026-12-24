# Shift-free anchor differencing removes the logarithm in one-apex energy
Rotation 131/5413, opus 2026-11-06 S83. Source [THM-4886/4887 audit](https://github.com/eliottcassidy2000/math/commit/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2). THM-4887 gives E_n(Delta) <= (1.39n+19) 2^(4n/3) for Delta<=2^floor(n/3). Its strip proof pays a harmonic denominator sum. A single actual anchor per nonempty strip removes the log, even for arbitrary adversarial row shifts, and sharpens the all-X spectrum lower bound. The exponent 2/3 is not improved; linear exact energy remains open.

## Theorem
Let N=2^n, n>=12, g(v) the one-apex count, E_n(Delta)=#{v,v' in [N/2,N):|g(v)-g(v')|<=Delta}.
1. E_n(Delta) <= (27/4) N^(4/3) for 0<=Delta<=2^floor(n/3).
2. E_n(0) <= (15/4) N^(4/3); for n>=15, E_n(0)<=3 N^(4/3).
3. Consequently the full Hamilton spectrum A(X) satisfies A(X)>= X^(2/3)/24 for X>=4096 and A(X)>=X^(2/3)/20 for X>=32768. This improves the former denominator 13 ln X+121 to a constant. It is a lower support bound, not a density theorem.
4. For Delta>=2^floor(n/3), E_n(Delta)<=54 N Delta. This has the correct order until saturation at N^2; use min(54 N Delta,N^2/4). The central Fourier-window integral is <=27 N on |theta|<=2^(-floor(n/3)-2), removing the old logarithmic energy loss.

## 1. Abstract anchored strip lemma
For integers P,C>=1 and W>=0 with P>2W and 4W<=P, for h,h' in [P,2P) take any real shifts D_(h,h'). Define
Z(h,h')=#{0<=c,c'<C : |h c-h' c'-D_(h,h')|<=W}.
Then
sum over h != h' Z(h,h') <= P(P-1) + P sum_(d=1)^(C-1) (d+2)(4W/d+1).
No assumption of coherence, periodicity, or randomness on D is needed.

Proof: if the strip is empty charge zero; otherwise choose an actual point (c0,c0') with c0 minimal. There is at most one c' for each c since h'>2W. Every other point gives d=c-c0 in [1,C-1] and j=c'-c0', with |h d-h' j|<=2W. Since h>2W, j>0; also j<=C-1. For fixed h,h', each d corresponds to at most one actual point; it can be charged to a pair (d,j) in this centered strip. The intercept D has disappeared **exactly**, because the anchor is chosen from the actual strip, not from a real-valued proxy.
Now fix h' and d. As h ranges in [P,2P), admissible j belong to an interval of length <= (P d+4W)/h' <=d+1, containing <=d+2 integers. For each such j, the interval of h has length 4W/d, containing <=4W/d+1 integers. Sum over d,h'. This pays at most one base anchor per ordered h,h' and all translations directly, without the sum over rational-approximation denominators. QED.

This is a discrete difference injection, not an approximation of the whole strip by its volume. The possible translated displacement set may overcount, but no original feasible point is lost.

## 2. Apply the exact digit law
Write v=h C+l, C=2^m, h in [P,2P), P=2^(n-m-1). The S83 concatenation law is
g(h C+l)=g(h)+h c+gamma_h(l), where c is complemented bit reversal of the m-bit l and gamma_h(l)=g(l)-1+(h mod2)[l<C/2] is in [0,C].
For h=h', only identical l contribute if P-C>Delta. For h!=h', near equality implies |h c-h' c'-(g(h')-g(h))|<=W=C+Delta. Thus whenever P>=8C and 0<=Delta<=C,
E_n(Delta) <= P C+P(P-1)+P[(4W+2)(C-1)+C(C-1)/2+8W H_(C-1)].
Here H_j is the harmonic number; harmonic dependence is now in the strictly smaller remainder PC log C, not in PC^2 divided by denominator bins.

For C>=16, H_(C-1)<=C/4: true for C=16, then the increment 1/C<=1/4 preserves it. If W<=2C, the bracket plus C is at most (8.5+4)C^2+3C<=13 C^2; if W=C, at most (4.5+2)C^2+3C<=7 C^2. Therefore
E_n(Delta)<=P^2+13 PC^2 and E_n(0)<=P^2+7 PC^2.
With n=3t+r, r=0,1,2, take m=t, so C>=16 and P>=8C. Ratios P^2/N^(4/3)=2^(2r/3-2), PC^2/N^(4/3)=2^(-1-r/3). The maxima across r are 27/4 and 15/4, both attained in the bound at r=0. For exact energy and n>=15 choose m=t-1 for r=0,1, and m=t for r=2. The three factors are 2.75, 2^(2/3)+(7/4)2^(-1/3)<2.977, and 2^(-2/3)+(7/2)2^(-2/3)<2.835. Hence <=3. The support bound follows by Cauchy-Schwarz: N^2/(4E_n(0)) is at least N^(2/3)/15 or N^(2/3)/12; take N the greatest dyadic <=X and use g(v)<=v+1<=N. Since 15*2^(2/3)<24 and 12*2^(2/3)<20 this gives the stated all-X constants.

## 3. Coarse energy and central Fourier
Partition scalar outputs into consecutive integer intervals of length C0+1, C0=2^floor(n/3). If counts are b_i, their sum of squares is <=E_n(C0). For Delta>=C0, any two output intervals contributing have index separation at most floor(Delta/(C0+1))+1. By Cauchy-Schwarz on each shift, E_n(Delta)<=(2 floor(Delta/(C0+1))+3) E_n(C0) <= 5(Delta/C0)(27/4)N^(4/3) <54 N Delta. The elementary interval-pigeonhole lower bound is order N Delta for C0<=Delta<=N, so the coarse estimate is order-sharp without a log.
For the Fourier sum S_n(theta)=sum_v exp(2 pi i theta g(v)), use the S83 Fejer kernel with Delta=C0. It is >=4(C0+1)/pi^2 on |theta|<=1/(2(C0+1)). The triangular weighted energy is <=E_n(C0). Thus on the smaller named window the integral is <=pi^2 E_n(C0)/(4(C0+1)) <27N. This is square-root mean-square size in the sense of integrated energy and does not imply pointwise square-root cancellation.

## 4. Literal replay
20,000 deterministic sampled worst-strip comparisons, C=8,16,32,64, P=C^2, W=C or 2C. All pass; max ratio actual largest strip/anchor bound =1. For each h,h' enumerate C^2 integers hc-h'c', sort, and find the largest count in a closed interval of length 2W. Compute A=1+#d in [1,C-1] for which some j in [1,C-1] satisfies |hd-h'j|<=2W. The observed largest strip never exceeds A. (For the sample, nearest integer j already sufficed.)
Exact recurrence arrays also check energies n=12..21, two of the resulting columns:
|n|E_n(0)|E_n(C0)|
|--:|--:|--:|
|12|6000|43718|
|13|12392|89166|
|14|25044|178322|
|15|51484|676588|
|16|104464|1354860|
|17|210280|2735320|
|18|422808|10584028|
|19|848388|21263648|
|20|1699928|42535072|
|21|3415652|167341112|
No independence inference from these data. The structural injection establishes the bounds.

## 5. Three mined source roots and forward program
* [March14 KP S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3): complement/reversal grid reflection kills odd Fourier levels; linear-forest component multiplicity distinguishes actual support from the coarse level. Likewise the centered displacement and named anchor distinguish the actual feasible strip from its intercept class.
* [June30 mac-mini S56](https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e): lonely-runner binding pair {1,182} vs the separate covering property; use an actual extremal endpoint, not an arbitrary approximating rational, to eliminate a global unknown offset. The lowness conjecture in that source is not used.
* [July20 opus S434](https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81): triangle-maximal and Hamilton-maximal criteria differ; the slope-strip calculation similarly compacts information enough for coarse energy but not for exact collisions.
* Heraclitus's present 629-class balanced seam quotient and actual multiplicity register 6p/|Aut| illustrate why the *first actual representative*, as opposed to a guessed aggregate location, makes a quotient counted faithfully. Weil's all-partition 5:4 result likewise requires one universal marked test. Euclid's true erosion audit separates intersection from interval trimming; the above counts the strip's true translation set before applying its width bound.
* Next: instead of discarding both gamma differences inside the centered strip, exploit their exact dependence on complemented reverse digits and the parity shores. This must reduce the effective width or use arithmetic of the actual anchor incidence to go below N^(4/3). The current log removal is uniform and does not prove positive density or Chan-Pak.
