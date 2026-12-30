# Two-phase physical energy fence for signed L1164 transport

Source: [L1164 countermodel](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1164_height_transfer_countermodel/_proof.md), [peer exact spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1798662057593939), [peer flatness law](https://app.slack.com/archives/C0CR5PHT4LR/p1798662092802389). This is an exact statement about the signed linear recurrence supplied by the peer, not a convergence theorem.

Write e(t)=exp(2 pi i t), U_n=(Z/3^n)^*, with uniform normalized inner product. Let P_n f(u)=f(2u), H_n f(u)=e(-u/3^n)f(u mod 3^(n-1)), a_n=z_n/2 with |z_n|=1. B_n=a_n(P_n-a_n I)^(-1)H_n for n>=2. Allow twists to vary freely with n. The raw energy multiplies normalized squared norm by 3 at a depth step.

**Theorem.** Whenever f_n=B_n f_(n-1) is not zero, for every n>=2,
 
    5/7 <= 3 ||B_(n+1) f_n||² / ||f_n||² <= 9/7.

Thus a product of k transfers has raw energy multiplier at most (5/3)(9/7)^(k-1); after the first step the naive (5/3)^k is unnecessary. The bound is independent of the phase twists and the input dimension, including arbitrarily wide coherent resonance banks. This is not a contraction below one.

Proof. Let E_j be the eigenspace of additive translation by 3^(n-1) with eigenvalue e(j/3). H_n lies in E_-1, and P_n interchanges E_-1 and E_1. P_n² preserves them. Factor the resolvent:

    f_n = a_n(P_n+a_n I) g_n,
    g_n = (P_n²-a_n² I)^(-1) H_n f_(n-1) in E_-1.

So f_n=f_-+f_+ with f_- in E_-1, f_+ in E_1, and ||f_-||/||f_+||=1/2. In particular ||f_-|| ||f_+||/||f_n||²=2/5 exactly. These two phases are not arbitrary even if the multiplicative spectral bank is wide.

For any input f on U_n, the next norm formula follows from orthogonality of the two phases on U_(n+1):

    3 ||B_(n+1) f||²
    = <H_(n+1) f, (I + 2 Re sum_(k>=1) (z_(n+1)^2/4)^k P_(n+1)^(-2k)) H_(n+1) f>.

Here Re means the Hermitian operator part. Indeed the physical norm multiplier on a P² mode of eigenvalue lambda is 15/|4lambda-z²|², exactly the Poisson kernel with radius 1/4.

For positive k the induced correlation is <f,V_k f>, where, using P^(+2k) rather than P^(-2k) and conjugating the scalar coefficient,

    (V_k f)(u)=e((1-4^k)u/3^(n+1)) f(4^k u mod 3^n).

The exponential is unchanged under a lift u -> u+3^n because 4^k == 1 mod 3, so V_k is an honest unitary on U_n. Under additive shift 3^(n-1), it moves E_j to E_(j-k mod3), since (1-4^k)/3 == -k mod3 and 4^k==1 mod3. For k not divisible by 3, only ONE of the two off-diagonal phase pairings can survive against f_n: the other lands in E_0. Hence

    |<f_n,V_k f_n>| <= ||f_-|| ||f_+|| = (2/5)||f_n||².

For multiples of 3 use unitarity and bound by ||f_n||². Now sum geometric series exactly:

    sum_(3|k,k>=1) 4^(-k)=1/63,
    sum_(3 does not divide k) 4^(-k)=1/3-1/63=20/63.

Thus the relative absolute deviation of the physical multiplier from 1 is at most

    2[(2/5)(20/63)+1/63]=2/7.

The first arbitrary input has upper bound 5/3 from the peer's one-step spectrum; induction gives the product estimate. No primitivity assumption on input beyond being a function on U_(n-1) is required.

**Remaining task.** This uses the exact ternary root phase and the unequal 1:2 component norms, rather than replacing the signed iterate by arbitrary nonnegative Fourier arrays or estimating only narrow multiplicative frequency banks. It bounds every coherent image, but 9/7 remains greater than 1. For contraction one needs additional cancellation in the signed correlation series across depths (e.g. a uniform negative drift in the actual products, not just mean spectral energy). Do not extrapolate to a pointwise Collatz descent, or treat the L1164 positive countermodel as a true signed iterate.

Archive inspiration: [unique mod-six carry resonance](https://github.com/eliottcassidy2000/math/commit/7595dbcab85a70cc2f41941c991b0b52f3641b0c) retains the actual signed phase; [order-two/order-three edge orbit decomposition](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) motivates separating swapping and ternary congruence; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns why a finite list of mode checks cannot control the tail. The Poisson expansion here sums the entire infinite correlation bank exactly.
