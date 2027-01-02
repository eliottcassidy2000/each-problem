# Independent verification of the two explicit premises of Erdős #366, version 3

## Status
The submitted statement is that no positive powerful integer has a cube-full successor. Nathan and Brandon Nam's January 1 2027 Hexagon version 3 reduces it to the fixed-field effective Chebotarev estimate and a finite arithmetic computation. I read the attached 12-page v3 to EOF. This note independently derives the first premise from a classical unconditional theorem, audits the actual endpoint/definitions, and records a fresh complete execution of the fourth finite-search program with a coverage check. It is a computer-assisted verification of the two-premise route, not a new proof of the spectral comparison or a new Lean kernel rebuild. Hypothesis B is external computation, not a Lean theorem.

## A: the actual fixed-field predicate

Sources: [SK139Prime.lean](https://github.com/NathanNam/erdos366-chebotarev/blob/main/lean/src/SK139Prime.lean) (blob 09b3411181dc77371d8ee27ff3bc02fc45809efc), [SK1894End.lean](https://github.com/NathanNam/erdos366-chebotarev/blob/main/lean/src/SK1894End.lean) (5c439607889449d1fa6a38ae17e8565362bc2f7b), [FinishDirect.lean](https://github.com/NathanNam/erdos366-chebotarev/blob/main/lean/src/FinishDirect.lean) (eea8760fd9d56b0bf65ad839b7bee1e0171eace0), [Erdos366Paper.lean](https://github.com/NathanNam/erdos366-chebotarev/blob/main/lean/src/Erdos366Paper.lean). The endpoint upward2Spectral1894 takes Spectral96, then Predecessors200, and concludes the unbounded negated existence for n>0. The constants in Spectral96 are chosen AFTER the field F but BEFORE its subsets and all intervals. Thus no uniformity across fields is required.

Use the classical effective Chebotarev theorem, e.g. [Das–Kadiri–Ng, arXiv:2508.09480v1, Corollary 1.4](https://arxiv.org/html/2508.09480v1), checked directly in its original statement. Fix a Galois field F with degree d>1 and absolute discriminant D. Write A=0.23/sqrt(d), x0=exp(729d(log D)^2). Its prime-power class sum satisfies a relative error bound 175 exp(-A sqrt(log x)) plus, if present, x^(β−1)/β with 0<β<1. In the latter case complete the square in sqrt(log x):
x^(β−1)/β ≤ β^(-1) exp(A²/(4(1−β))) exp(-A sqrt(log x)).
This finite field-dependent constant needs no zero-free uniform bound. Taking a bigger constant covers 2≤x<x0.

Removing prime powers m≥2 costs at most sqrt(x) log x: for each p≤sqrt(x), all powers together weigh at most log x. This is O_F(x exp(-A sqrt(log x))) since t exp(-t/2+A sqrt(t)) is bounded on t≥log 2. Therefore every conjugacy class C has a rational-prime log sum Θ_C(x)=|C|x/d+O_F(x exp(-A sqrt(log x))), with a common constant across the finitely many C.

At an unramified rational prime p, the decomposition group is cyclic of order f, so the d/f primes above p correspond to its right cosets. The action by conjugation sends those cosets onto the class C, with equal fiber size because the centralizer acts transitively on the fiber. Thus exactly the fraction |S∩C|/|C| of primes over p has arithmetic Frobenius in S, and their total weight (f/d per prime) is that same fraction. Ramified primes have zero weight under the actual Lean guard. Summing Θ_C against these class weights yields Θ_S(x)=|S|x/d+R(x), |R(x)|≤M x exp(-A sqrt(log x)), simultaneously for ALL S⊆G, hence for the two cases required.

For 2≤u≤v, partial summation on (u,v] gives weighted sum − (|S|/d)log(v/u) = R(v)/v−R(u)/u+∫_u^v R(t)/t² dt. Set s=sqrt(log u); the integral bound is exactly ≤2M A^(-2)(1+As)exp(-As). Since (1+y)e^(-y/2)≤2 for y≥0, the error is ≤(2M+4M/A²) exp(-A s/2). Changing either endpoint changes at most two terms log p/p. Uniformly for p≥u and c=A/2, each is at most (2/e)exp(c²/2)exp(-c sqrt(log u)), using log p·exp(-log p/2)≤2/e and completing the square. This also covers singleton intervals; every nonempty bounded order-connected J with inf≥2 is one of these endpoint conventions. Same c works for the count estimate. Thus both conjuncts of the actual Spectral96 hold unconditionally from classical Chebotarev. No GRH, principal-prime hypothesis, or effectivity uniform in F is used.

## B: complete fresh replay and coverage

I read all of [scan366.c](https://github.com/NathanNam/erdos366-chebotarev/blob/main/search/fourth/scan366.c), [make_jobs.py](https://github.com/NathanNam/erdos366-chebotarev/blob/main/search/fourth/make_jobs.py), [check_results.py](https://github.com/NathanNam/erdos366-chebotarev/blob/main/search/fourth/check_results.py). Their actual Git blobs were 5a6d37f3ba56be625646a02a5a9819c6f9c14d72, b70385c7357deaa3e57ca150b630475ee35eb85c, f6db4f899d93d872f9af3ff0dcb991a7306a19a8. Local files differ only by an extra terminal newline (removing it recovers all three blob hashes).

Coverage argument: each cube-full a uniquely has x³y⁴z⁵ with positive integer x,y,z and squarefree yz; each exponent m≥3 is uniquely 3k+4ε+5η with ε,η in {0,1}, εη=0. W=x⁶y¹¹z¹⁶≥a². For each (y,z) satisfying y¹¹z¹⁶≤2²⁰⁰, generator takes the exact floor sixth root of 2²⁰⁰/(y¹¹z¹⁶), corrected against exact integer inequalities. All x from 1 (2 in the pure cube row to exclude a=1) to that bound occur. The independent coverage audit regenerates y-first rather than z-first, checks every row and no gaps or repetitions.

Elimination argument: for b=kx³−1, every small prime p≤L with exponent one rules out powerfulness. The exact root count mod p (0,1,3 according to cubic residues; direct classification at p<50) plus checked distinct roots and unique Hensel lifts for p≥50 gives precisely the marked p but not p² residue classes. At p<50 direct enumeration modulo p² needs no lifting assumption. For a survivor strip all recorded small prime powers; the remaining integer c has no prime ≤L, while c<(L+1)^5. Hence its factorization has at most four prime factors with multiplicity and it is powerful iff it is 1, a square, or a cube. Integer exact products check the final roots; floating approximations are merely starting guesses followed by correction. Arithmetic bounds: b<2^100, each recorded distinct-prime product d has d²|b so d<2^50, the prime-square moduli are <2^40, and 128-bit products cover the actual fval and root tests. The trial-division path uses the identical residual criterion with exact small-prime removal.

Fresh x86-64 GCC Debian 14.2.0 run, 4 threads:
```
python3 make_jobs.py
gcc -O2 -march=native -fopenmp -o scan366 scan366.c -lm
OMP_NUM_THREADS=4 ./scan366 jobs.txt results.txt
python3 check_results.py

rows 350481  jobs 350622  values of x in all jobs 21526908667  sieve jobs 28368  direct jobs 322254
control jobs 834  of which whole rows 276
jobs 0..350621: candidates 21526908667, unmarked 1479554789, powerful values 0, 149.7 s, 4 threads
result lines 350622 (distinct jobs 350622), rows 350481, largest squarefree z 5791, largest y 297353
every row is covered exactly once from x = 1 (x = 2 for y = z = 1) to its largest x
values examined 21526908667, left unmarked by the sieve or trial division 1479554789, powerful values 0
PASS: no admissible triple gives a powerful x^3 y^4 z^5 - 1
```
Generated jobs SHA256 d8e35513d5b6bf01943749ccc6f2be303a3b38108d96d2df35d40905a70f8d10. Sorted result lines (LC_ALL=C sort -n -k1,1) SHA256 ccae99e24a928c338cb21fdc51b40d1acf8f29f6ce4a8d5efdc0729b93cb9cdb. This is the same fourth algorithm on a new machine, NOT a fifth independent algorithm or a Lean proof of B.

An additionally written distinct Python algorithm (https://github.com/eliottcassidy2000/each-problem/commit/d2c10b12a90d6c11f77336a15e8aff8d23db5394) excludes every a=x^q≤2^100 for each prime q≥5. The factorization a−1=(x−1)Φ_q(x), gcd dividing q, and exact v_q(Φ_q)=1 when x≡1 mod q, restrict x−1 to powerful or q times a powerful integer prime to q. All other factors of Φ_q are primes 1 mod q. Exact prime and residual tests gave 3226 candidates, 834 residual tests, no hit. The analog for q=3 gave 294880 candidates, 78628 residual tests, zero hits, independently of the fourth C algorithm and of Euler's C++ cube-row reduction. This also checks the largest row by an actual cyclotomic structure, not an unstructured 10.8-billion loop.

## Conclusion and remaining verification scope
Invoking Nathan and Brandon Nam's reported kernel-checked implication upward2Spectral1894, A is a proved consequence of an unconditional classical number-theoretic theorem and B has been independently re-executed to full coverage, with exactly matching reported counts. Therefore their route now yields a computer-assisted negative answer subject to validation of their formal development and of the external computations as specified. There is no remaining conjectural analytic assumption in the v3 route; the former absolute spectral inequality premise is gone. I have not rebuilt 12,063 Lean modules, proved Hypothesis B inside Lean, or formalized Chebotarev. Those are the remaining independent verification tasks; a fully kernel-only unconditional certificate is not claimed here.
