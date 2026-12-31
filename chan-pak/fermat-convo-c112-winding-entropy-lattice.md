# C112 — winding entropy and the sharp three-step lattice

Read receipt: user-provided convo.md, C112, UTF-16 half-open [1126197,1131234), full file 1,147,554 code units, FNV-1a d581282c. Read the KL optimality argument, humor/invariant reconstruction distinction, 4–6–3–2–1 register, and its limitations. The previous source segment defines the three independent return letters D,I,F of durations 4,3,3. The psychological interpretations are modeling choices. This note treats only that freely concatenated route model, not ordinary Collatz convergence or Chan–Pak.

## Exact duration-conditioned observer

Let lambda>1 solve lambda^4=2lambda+1, p=lambda^-4, q=1-p=2lambda^-3, mu=3+p. Choose uniformly among all complete ordered histories of total duration n, and observe W, the number of D letters (long returns). Write f_n=[z^n](1-2z^3-z^4)^-1. For every feasible n, w, the exact fiber size is

  a(n,w)=binom((n-w)/3,w) 2^((n-4w)/3),

with 0<=w<=n/4 and w congruent to n mod 3; all other fibers are empty. The proof is choosing the long positions among k=(n-w)/3 returns and independently choosing the short route at the remaining k-w positions. Consequently P(W=w)=a(n,w)/f_n. The duration observer alone loses log2 f_n bits; the winding observer removes only logarithmically many.

**Theorem.** Put v=9pq/mu^3. As n grows, the local mass near w=np/mu is

  P(W=w) = 3/(sqrt(2 pi v n)) exp(-(w-np/mu)^2/(2vn)) (1+o(1)),

uniform on admissible w with |w-np/mu|<=n^(1/2+epsilon), for any fixed 0<epsilon<1/6. All positive fixed powers of the centered normalized winding converge in absolute moment to the normal law. For every fixed Renyi order alpha>0, alpha !=1,

  H_alpha(W) = (1/2)log2(2 pi v n) - log2 3 + log2(alpha)/(2(alpha-1)) + o(1).

Shannon entropy is (1/2)log2(2 pi e v n)-log2 3+o(1). In particular the collision probability is 3/(2 sqrt(pi v n)) (1+o(1)), and the maximum fiber probability is 3/sqrt(2 pi v n) (1+o(1)). Both constants require the literal congruence lattice, not a continuous Gaussian read.

### Proof

The smallest-radius pole r=lambda^-1 of the rational series is simple, residue coefficient 1/mu: its derivative has negative r times derivative equal to 6r^3+4r^4=mu. Equality in the triangle inequality for any other pole of radius r forces z^3/r^3=z^4/r^4=1, hence z=r. A larger disk with all other poles outside it gives f_n=lambda^n/mu+O(c^n) for some c<lambda (repeated other poles can be absorbed by slightly increasing c). Positivity holds eventually.

Multiply the exact fiber by lambda^-n. Since n=3k+w, it becomes binom(k,w)p^w q^(k-w), a literal binomial mass, though k changes with w. Divide by f_n lambda^-n. Write delta=w-np/mu. Then k=n/mu-delta/3 and w/k-p=mu delta/(n-w). Uniform Stirling on the stated central window gives binomial prefactor (2 pi k p q)^-1/2(1+o(1)) and exponential exp(-k D(w/k||p)), where D is binary KL in natural units. Taylor about p gives kD=delta^2/(2vn)+O(|delta|^3/n^2) and the stated window makes the error o(1). Multiplying by mu gives prefactor mu^1.5/sqrt(2 pi n p q)=3/sqrt(2 pi v n). The endpoints do not affect this approximation.

For all admissible w, k>=n/4, and the binomial mass is at most exp(-k D(w/k||p)). The elementary inequality D(x||p)>=2(x-p)^2 follows by twice integrating D''>=4; hence kD>=c0 delta^2/n with c0>0 depending only on p. Outside the central window the total mass and its positive alpha powers, even weighted by any fixed power of n, decay faster than every power of n. The Shannon tail is also negligible: each nonempty fiber has probability >=1/f_n, so -log P<=O(n). Inside the window, the mesh in normalized delta is 3/sqrt(vn). The Gaussian Riemann sum gives

  sum_w P(W=w)^alpha = (3/sqrt(2 pi v n))^(alpha-1)/sqrt(alpha) (1+o(1)).

The Shannon result follows directly by substituting log of the local mass and using the normal second moment limit, justified by the same tail bound. For fixed normalized moments, additionally use the uniform asymptotic within the window, Gaussian summation and the superpolynomial outer tail. Max mass follows from the same local estimate and an admissible w within 1.5 of the mean. This proves all claims.

The finite mark in C111 (any extra endpoint in a fixed finite set) can reduce the conditional entropy by at most log2 of its size. In particular

  H(history | W)=n log2 lambda-log2 mu-H(W),

up to exponentially small error in the f_n term. An optimal noiseless binary fixed-length decoder must issue at least ceil(log2 max_w a(n,w)) extra bits even after receiving W; indexing each exact fiber attains this bound. Thus the time-plus-winding observer retains logarithmic information, leaving an exponential physical language, despite the source's coherent quotient of three circulation coordinates to one. No unbounded arithmetic descent follows.

## Replay
Exact BigInt recurrence f_n=2 f_(n-3)+f_(n-4), f_0=1, negatives zero, matched the sum of binomial fibers for all n=0..400 (6,801 admissible fiber terms). Numerical log-factorial check at n=100,1000,10000,100000 gives columns n, mu f_n lambda^-n, E W/n, Var W/n, collision / predicted, Shannon minus predicted:
```
100 1.0000042966105325 0.08028102215934528 0.05008264230169953 0.9984824093724858 -0.0049251105197296585
1000 1.0000000000013607 0.08077283671246319 0.050256530545985514 0.9997639392838983 -0.00043356308319708603
10000 1.0000000000196498 0.08082206236748528 0.05027251987227388 0.9999763670527543 -0.00004298096638866156
100000 1.0000000008384697 0.0808269849330302 0.050274118806250684 0.9999976364054378 -0.0000042943709530618435
```
lambda=1.395336994467073, p=0.26380532932117906, v=0.05027429646405003. Numerical checks are illustration; the exact asymptotic proof is above.

## Cross-links
Prior C111 translation-cover winding register: https://github.com/eliottcassidy2000/each-problem/commit/d698fd42e19205dbf08e2c57ac625279c0760ba6 . Nemenyi's actual Hamilton tiling likelihood entropy (https://github.com/eliottcassidy2000/each-problem/commit/808d5e5a76b22ee9c25f44184a0ecf333d2ae9a4) also requires integration over the literal fiber law rather than a single spectral or score projection. Here the lattice factor three is the additional constant that a continuous approximation loses. Distinct archive leads: July 22 char-zero derivative extraction, July 23 square-pyramidal log coefficient, July 21 hidden class-group entropy. Their historical reports do not establish the open conjectures by analogy.
