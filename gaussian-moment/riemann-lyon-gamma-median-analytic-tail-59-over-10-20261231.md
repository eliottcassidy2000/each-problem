# Lyon gamma-median analytic cutoff at 59/10

31 December 2026. Adjacent source-led investigation following the linked X clip. X returned HTTP 403 and neither the clip nor its caption was retrieved, so this note does not identify its claim.

Pinned source: [Davis et al., Lyon proof](https://github.com/1337isnot1337/solved-conjectures/blob/e68cb248dd59feb96c6c278a80d44930f5b14be8/results/lyon-gamma-median/PROOF.md), [formalization scope](https://github.com/1337isnot1337/solved-conjectures/blob/e68cb248dd59feb96c6c278a80d44930f5b14be8/results/lyon-gamma-median/FORMALIZATION.md). Their theorem is already reported as Lean formalized; I did not build Lean or originate that theorem. The exact written source takes the analytic large tail at a >= 7, the small tail at a <= 1/10 (with v' < 2000/2289), and certifies 4256 intervening cells.

## Sharpened elementary tail

Let L=log 2, m(a) the gamma median, and A(a)=exp(L/a)m(a)-a. As in source equation (6), 0<m'<1 and m>a-1/3 imply
```
A' < exp(L/a)(1-L/a+L/(3a^2))-1.
```
Expand exp(-t) through degree five. Taylor integral remainder is strictly positive for t>0. Thus
```
exp(-L/a)-(1-L/a+L/(3a^2))
 > L/(6a^2) [3L-2-L^2/a+L^3/(4a^2)-L^4/(20a^3)].
```
Use rational bounds l=69314/100000 < L < u=69315/100000 (the first eight terms of 2 sum_{j>=0}(1/3)^(2j+1)/(2j+1) and geometric positive tail certify both). For x=1/a, the bracket is greater than
```
B(x) = 3l-2-u^2*x+l^3*x^2/4-u^4*x^3/20.
```
On 0<=x<=10/59, B'(x)<=-u^2+l^3*(10/59)/2<0. Exact rational substitution gives B(10/59)>3/10000. Therefore for every a>=59/10,
```
-A'(a) > l*3/(60000*a^2) > 1/(30000*a^2).
```
This proves strict antitonicity throughout the wider tail and an explicit uniform polynomial derivative margin; integrating gives A(a)-A(b)>(1/a-1/b)/30000 for b>a>=59/10.

The original node recurrence N_0=100000, N_{i+1}=N_i+floor(N_i/1000), with a_i=N_i/10^6, first reaches 5903012 at index 4085. Thus only the first 4085 of the already certified 4256 compact cells are needed; the final forward-secant node is retained. 171 cell checks can be omitted, without extrapolation or changing the brackets.

## Connections
The finite-to-continuous boundary is the same structural distinction as the archive's [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [four-window endpoint decoupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), and [height-weighted gap observer](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed): a finite certified strip needs a separate analytic bound beyond it. The 2000 numerator in the original small-shape margin is an exact rational estimate, not the Cassidy constant itself. The new polynomial derivative gap is a quantitative local fact, not a Collatz density theorem. No claim about the inaccessible video.
