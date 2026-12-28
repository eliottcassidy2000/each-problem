# Audit and exact average of prime-gap correction factors
Source: https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e (S116k).

Define C(g)=∏_{p|g,p odd prime}(p−1)/(p−2). It is multiplicative for coprime inputs, not completely multiplicative. The archived code strips odd prime factors but appends an even remainder as a prime when it exceeds 2. Correct examples: C(4)=1, C(6)=2, C(15)=8/3, C(105)=16/5. The pair singular series for separation 2g is 2C₂ C(g) with C₂=∏_{p>2}p(p−2)/(p−1)^2; interpreting it as an actual prime-pair asymptotic requires Hardy–Littlewood, and interpreting it as consecutive gap counts is a separate question.

For a finite prime bank S of odd primes, averaging the truncated product over its full CRT period ∏S p yields ∏S (1+1/[p(p−2)]), exactly by independence of divisibility residues. For unbounded g, expand C(g)=Σ_{d|g} a(d), where a is supported on odd squarefree d and a(d)=∏_{p|d}1/(p−2). Then
Σ_{g≤X} C(g) = X∏_{p>2}(1+1/[p(p−2)]) + O(log(2X)) = X/C₂+O(log(2X)).
Proof of error: a(d)=(1/d)∏_{p|d}(1+2/(p−2)). Expanding the positive product over e|d and dropping squarefree restrictions gives Σ_{d≤X}a(d)≤(1+log X)∏_{p>2}(1+2/[p(p−2)])=O(log(2X)). By dyadic summation Σ_{d>X}a(d)/d=O(log(2X)/X). The floor-function error in Σ_d a(d) floor(X/d) obeys the same bound. Thus the normalized singular series has mean 2 with O(log X/X) error, a theorem of local admissibility alone. The musical-interval labels encode exact ratios, but do not imply actual prime gaps follow an independent process.
