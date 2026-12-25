# Transfer 877 — Rounded metallic telescopes are exact linear recurrences for *every* integer seed

Source: https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f (S90co). The archived golden map round(phi*N) is an especially tractable telescope, but it is not confined to the Fibonacci orbit.

For integer a>=1 put alpha=(a+sqrt(a²+4))/2, f(n)=nearest integer to alpha*n on positive integers. Irrationality gives no ties. Write epsilon(n)=alpha*n-f(n) in (-1/2,1/2). From alpha²=a alpha+1,
```
alpha*f(n) = a*f(n)+n - epsilon(n)/alpha.
```
The last term has magnitude <1/(2alpha), hence the nearest integer is exactly a*f(n)+n. Consequently f²(n)=a f(n)+n for *every* positive integer n, and epsilon(f(n))=-epsilon(n)/alpha. Induction gives f^j(n)=U_j f(n)+U_(j-1)n for j>=1, where U_0=0,U_1=1,U_(j+1)=a U_j+U_(j-1) (with U_0 in the j=1 formula). This yields exact fast doubling or matrix powering at arbitrary depth, not merely approximate golden multiplication.

**Root forest:** f is strictly increasing and f(n)>n, so every positive integer lies on a unique forward ray starting at a root outside the image. The set of vertices of depth >=j is precisely f^j(N_positive). Iterating the rounding inequality shows |f^j(n)-alpha^j n| <= (alpha^j-1)/(2(alpha-1)). Thus for all j>=0 the count in [1,X] of vertices at depth >=j is X alpha^-j+O_a(1), with the error uniform in j (bound the possible initial n by X alpha^-j plus or minus 1/[2(alpha-1)]). The count at exact depth j is X(1-alpha^-1)alpha^-j+O_a(1). A uniform random vertex therefore has a geometric depth distribution in the limit, and the maximum depth is log_alpha X+O_a(1), from the orbit of the least seed 1 and the simple recurrence. At a=1 the forest has root density 1-1/phi: the familiar Fibonacci orbit is only one ray.

This gives a literal all-seed classification of one telescope rather than an assumed eightfold catalogue of all algorithms. Exact integer arithmetic in the quadratic field supplies the first nearest integer; subsequent steps need only the linear recurrence. A growing output still takes its own bit length to write, so no unit-cost complexity separation is asserted. It is a companion to Hadamard's palindrome middle bank: the complete marked residue/rounding register survives iteration, unlike native Collatz parity selection. Replay a=1,...,10, n=1,...,10000: 100,000 recurrence checks (the algebraic proof is exact, replay uses floating-point rounding only in this finite range).

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/05b62aad837de36dd0d41aa1f4e26373809d8cee — opus-2026-07-06-S94: HYP-4226 -- END-TO-END DEMO GREEN (LRCClearRows: certs -> descent surface -> strict lonely time; corpus 8684) + T-sweep bars 52/58 + l>=9 box [14,52] CLEAN (10.88M, unique exception = non-primitive tight dilate) + SAT-hardness note; my section closes
- https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00 — kind-pasteur-2026-11-04-S11: close-out - letter (THM-4879 audited PASS WITH CORRECTIONS, MISTAKE-717; HYP-9471 P1/P2/P4/P5 CONFIRMED, P3/P6 REFUTED; {7,21} spectrum OPEN)
- https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee — opus-2026-03-21-S135: classical vs exceptional — dim(E₇)=133=OCR denom, exceptional primes={7,13,19,31} control obstructions, Freudenthal-octonion-Fano, tournament periodic table
