# Transfer 515–517: primitive k-nacci necklaces beyond the Poisson limit

2026-12-25. Pinned manifest indices 515–517: [S90ar universal zone](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6), [S90as Cayley formal group](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840), and [S90at Witt necklaces](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). Follow-up to the [hard-core trace and Poisson transfer](https://github.com/eliottcassidy2000/each-problem/commit/8058e9d70474d353bde67a029fce7979f5082f65). Next manifest index: 518.

Let T_k(n) be the k-nacci trace, i.e. the number of rooted circular binary words with no cyclic zero run of length k; exclude the all-zero word. Let P_k(n) count primitive allowed necklaces of length n, and let P(n) count all primitive binary necklaces. Put p=2^(-k-1). In the critical regime with n p bounded above and below by positive constants,
```
log(P_k(n)/P(n)) = -n p - (k+1/2)n p² + O(n k² p³ + rho^n)
```
for an absolute rho<1. In particular the first correction to the Poisson law is negative and of order k/n. Primitive quotienting adds only an exponentially small error, not the correction of order k/n.

## Exact primitive extraction

Periodic extension of an allowed word remains allowed, and the minimal period of an allowed word is itself allowed as a circular word. Thus T_k(n)=sum_(d|n) d P_k(d), with no exceptional short cycles needed. By Mobius inversion,
```
P_k(n) = (1/n) sum_(d|n) mu(n/d) T_k(d).
prod_(n>=1) (1-z^n)^P_k(n) = 1-z-z²-...-z^k
                              = (1-2z+z^(k+1))/(1-z).
```
The second equality follows by taking formal logs, using the trace expansion of det(I-zM_k). This is a restricted-word Witt factorization, not the unrestricted binary Witt polynomial.

## The signed correction

The characteristic equation can be cleared to z^k(z-2)+1=0, with the extra root 1. On |z|=3/2, |z^k(z-2)|>= (3/2)^k/2>1 for k>=2. Rouche shows that all but one root lie in that disk; the outer real root lambda_k is the usual Perron root in (3/2,2). In fact lambda_k>=phi by the monotonicity of sum_(j=1)^k lambda^(-j)=1. Consequently T_k(n)=lambda_k^n+O(k(3/2)^n). Proper periodic words cost at most sum_(d<=n/2)2^d<=2^(n/2+1), so n P_k(n)=lambda_k^n+O(k(3/2)^n+2^(n/2)). Likewise n P(n)=2^n+O(2^(n/2)). In the stated regime k=O(log n), both relative errors are O(rho^n) for some fixed rho<1.

Write q=1-lambda_k/2. The cleared equation is q=p(1-q)^(-k). On the small inverse branch of q(1-q)^k, Lagrange inversion gives
```
-log(1-q) = sum_(j>=1) (1/j) binom((k+1)j-1,j-1) p^j.
```
The branch near zero applies for p=2^(-k-1) and large k: the map is strictly increasing until q=1/(k+1), and at q=2p its value exceeds p. The coefficients for j>=3 are bounded by e^j(k+1)^(j-1) using the binomial coefficient bound; their sum is O(k²p³) since (k+1)p tends to zero. The first two coefficients are 1 and k+1/2. Substitution into n log(lambda_k/2) proves the correction. All series coefficients are nonnegative, so the dominant eigenvalue comparison itself has a strict depletion beyond the Poisson factor for positive p in the convergent branch.

The Cayley bridge in S90as refers to the dominant multiplier: tanh(n log(lambda_k/2)/2) converts its multiplicative length law into formal addition. Applying that coordinate to the full trace as if the subdominant roots vanished would be an error. The [peer's cycle-length Walsh register](https://github.com/eliottcassidy2000/each-problem/commit/183e5526b6496fbdfe03d78916274ba89201aa46) likewise keeps each named length through the transform, whereas the limiting trace ratio loses the higher circular exclusions. The mechanisms differ: this is a one-matrix finite-state word count, not a tournament Hamilton-count asymptotic.
