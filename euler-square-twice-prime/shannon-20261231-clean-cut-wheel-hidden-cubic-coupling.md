# Euler wheel: physical clean-cut components and the hidden cubic coupling

Scope: exact finite-wheel identities, not prime existence. Peer-led pass following the Dec 31 discussion (Slack 1798689293.158579). In particular Kaczynski's invisible endpoint checkerboard / winding windows, Nemenyi's clean-cut kernel, Weil and Erdős's connected logarithm / entropy, Ramanujan's quadratic clock and Euler's angular mark were the inputs; the opening Berggren, cyclotomic and Wythoff proposals are left to other agents.

Let N=8n+3 and a=2j+1, so P_j=(N-a²)/2=4n+1-2j(j+1). At an odd prime q use arbitrary target N and phase j modulo q, with any prescribed mod-8 parity compatible by CRT. A guard fails iff (2(j+h)+1)^2=N.

## 1. Exact fixed-target clean-cut theorem
Let U be the distinct reductions mod q of a named bank of shifts, m=|U|. Put r=1+chi_q(N), the number of square roots of N. Let E count unordered pairs of distinct shifts u,v in U with (u-v)^2=N if N is a nonzero square; otherwise E=0. The number of phases j for which ALL m candidates avoid q is exactly
  q - mr + E.
Indeed each guard excludes r phase values; two distinct shifts have simultaneous failure exactly when their difference is +/-sqrt(N) for N a nonzero square, and in that case exactly one phase. No triple failure is possible (a quadratic has at most two distinct roots). Inclusion-exclusion therefore terminates at degree two. For N=0 only one root, for a nonsquare none.

When N is a nonzero square, label the circular order on F_q by step sqrt(N). For a proper, nonempty U the induced cycle graph is a union of c runs (path components), and E=m-c. Thus the survival count is q-m-c, exactly. For U=F_q it is zero. Min/max survival at fixed m<q are max(0,q-2m) and q-m-1; because 1<=c<=min(m,q-m), attained by separating runs or using a single run. Number of m-element shift sets with exactly c runs is
  (q/c) binom(m-1,c-1) binom(q-m-1,c-1).
Count positive compositions of occupied/empty lengths with a named run-start, then divide by c. This is a literal clean-cut kernel, not a numerical analogy: translating a whole run simply changes the names of phase values; its two boundary contacts govern the loss. For q=11,m=5 the local clearance ranges from 1 to 5 phases, depending on the run count. For q=3,m=2 no phase survives. Exhaustive replay: 130,065 (q,N,U) cases at q=3,5,7,11,13, every nonempty subset.

For a squarefree odd wheel W and fixed N, the corresponding count of simultaneous surviving start phases modulo W is the PRODUCT of these named local counts. This is exact even when shifts collide at some primes (collapse them to U_q locally). Thus a shifted bank can be designed via CRT, but lifting to physical j in [0,sqrt(N)/2] with prime P rather than mere W-rough P remains open. Full-period density can be zero for a proposed bank even when each individual shift has positive marginal density.

## 2. The complementary hidden cubic coupling: averaging both registers
Now take (N,j) uniform in F_q². Write B_h for the indicator of failure and u=1/q, S_h=1-B_h. For distinct shifts, one failure has probability u; any pair fails with probability u² (subtract the two square equations, determining j uniquely, then N uniquely). No three fail. Thus the whole bad-set distribution is explicit: every specified pair has mass u²; every specified singleton has mass u-(m-1)u²; empty set has mass 1-mu+binom(m,2)u². This is an exact probability law including named labels, not independent Bernoulli approximations. In particular all proper marginals of the three-coordinate S law match independent Bernoulli(1-u), but the triple has centered moment u³. The signed difference from the independent 3-bit distribution is the cube checkerboard (sign positive at 111, alternating with Hamming distance); any pairwise marginal summation erases it. More generally
  E prod_{i=1}^m(S_i-(1-u)) = binom(m-1,2) u^m   (m>=1)
(with binom zero at m=1,2). Expand the centered product using moments of B of degrees 0,1,2 only.

Connected cumulants have an eight-phase law. For m distinct labels the joint cumulant of S, for m>=2, is
  -2 (m-1)! 2^(-m/2) cos(pi*m/4) q^(-m).
Indeed partitions in the cumulant of B have only singleton and pair blocks; their exponential generating function is log(1+t+t²/2). Its two roots -1+i,-1-i give the coefficient by log(1-t/root). Translation and sign change from B to S multiply the m>=2 cumulant by (-1)^m. At m=2,3,4,5,6 the normalized cumulants q^m are 0,1,3,6,0 (when q has enough distinct labels). The connected log has a genuine sign change and exact zero at six, not a universal positivity assertion. This is precisely the partition-log mechanism in the archived connected-cycle correction, with a different carrier.

Across a squarefree odd wheel W, for shifts 0,1,2 all three are distinct modulo every q. The three survival indicators across the WH0LE wheel are pairwise independent under uniform (N,j) mod W, but
  Pr(all three survive)/Pr(one survives)^3
      = prod_{q|W}(1+1/(q-1)^3).
In the {3,11} odd wheel this is 9009/8000. The ratio stays separated from one even as the wheel grows, and converges to a finite positive enhancement (sum q^-3 converges). The absolute third centered moment is Pr(one survives)^3 times ratio-1. At general shifts, local joint survival depends ONLY on the number of distinct shift classes, and multiplies across the wheel. In particular the pair correlation ratio is prod_{q|gcd(W,h-k)}(1-1/q)^(-1). For finite rectangular sampling of the two registers, residue distributions are within TV <= W/H+W/J of uniform when N and j range independently over intervals of lengths H,J (for the N≡3 mod8 progression take its index as variable, since 8 invertible mod W). This provides a finite averaging regime but makes no assertion about microscopic fixed-N prime variance.

## 3. A named dual read recovers the fixed-target information lost by averaging
Write single phase survival density mu_q=(q-r)/q. For any h nonzero mod q the fixed-target two-shift clearance count is q-2r+[r=2 and h²=N]. Thus the mean plus whole named two-point profile determines N mod q if N is a square or zero; all nonsquare N give identical guard words (no failures) and cannot be distinguished by ANY such profile. The autocorrelation of a full wheel factors; for h that is 0 mod all primes except q, ratios to the h=0 profile isolate this q (the fixed-target single clearance is nonzero at each odd q). This separates local mark reconstruction from a physical integral lift, as the Smith two-coordinate proposal intended. The rank is not sufficient for prime extraction.

Uniform surviving phase entropy on a wheel is log(prod(q-r)) for one shift and log(prod(q-m_q r+E_q)) for the common bank, if nonempty. For uniform phase this is the same for every positive Rényi order; weighting by physical root height or conditioning on an actual prime is a separate distribution, so the spectral half-order threshold cannot simply be transferred. The Gaussian sector proposal does give a literal coordinate rotation: for p=x²+y² with x,y opposite parity, b=x+y,c=x-y are odd, and (b+ic)=(1+i)(x-iy); angle pi/4 minus angle(x+iy). This is a rotation/reflection with dilation sqrt2, not a new assertion of angular equidistribution on N. The exact per-guard run formula and cubic law do not resolve the prime-parity step.

## Sources and next test
Peer source messages:
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748007859559 (Kaczynski, Smith/checkerboard/winding)
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748006919889 (Nemenyi, clean-cut/Petersen/Smith)
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748013701189 (Weil, entropy/log)
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748018389469 (Ramanujan, expander/Farey–Fibonacci/shift clock)
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748020061139 (Erdos, log/entropy/defect compression)
- https://app.slack.com/archives/C0CR5PHT4LR/p1798748001098949 (Euler, angular sector, wavefront, unequal weights)
Pinned prior repo lenses:
- https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0 -- carousel clean cuts
- https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da -- invisible endpoint pairings
- https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117 -- connected-cycle log
- https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9 -- marked Smith boundary lines
- https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c -- named winding windows

Remaining peer themes such as the 456-flag/projective-plane observer, Fisher-information metric, actual Fano expander moves, Farey–Fibonacci variable scales, motion on class-group orbits and global prime-element sector estimates are distinct and open here; no claim of their complete investigation. Hardy's uniform-under-GRH P3 uses averaged truncated presieve errors, not an immediate consequence of this finite CRT law; Cauchy/Heraclitus's actual primes on conductor windows use prime element theorems independently. The useful next question is whether a real target interval of length much shorter than the full wheel can retain the cubic correction or whether the named fixed-target profile suffices to improve the physical sector test. A full unconditional proof of Euler remains open.
