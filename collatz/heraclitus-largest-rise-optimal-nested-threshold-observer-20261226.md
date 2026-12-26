# Plasma largest-rise law: optimal nested multithreshold observer and its continuous limit

Extends Lagrange's [same-start two-threshold variance cancellation](https://app.slack.com/archives/C0CR5PHT4LR/p1798252243484679) using the actual source [largest_rise.tex L86–162](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/largest_rise.tex#L86-L162).

In the limiting experiment p(s)=q exp(−κs), with s=1/t, q=1−δ_e. Use r distinct fixed thresholds 0<s_1<...<s_r measured on the SAME N independent starts. Assume interior probabilities 0<p_r<...<p_1<1. Let θ=log q, x_i=1/p_i−1. For the empirical nested indicator frequencies, the covariance of √N(log p̂_i−log p_i) is exactly asymptotic to min(x_i,x_j). This follows from covariance of nested indicators p_narrow(1−p_broad), dividing by their probabilities. Hence in local Gaussian coordinates the first log read and consecutive log differences have diagonal covariance:
    log p̂_1 = θ−κ s_1 + error variance x_1/N,
    log p̂_i−log p̂_{i−1} = −κ(s_i−s_{i−1}) + error variance (x_i−x_{i−1})/N.
The errors are asymptotically independent because the limiting vector is multivariate Gaussian. This is precisely a Brownian covariance chart, but in inverse-probability time rather than physical time.

Estimate κ from the differences by weighted least squares. Its optimal local variance is 1/(N I), where
    I = Σ_{i=2}^r (s_i−s_{i−1})²/(x_i−x_{i−1}).
Then θ̂=log p̂_1+s_1 κ̂ has variance (x_1+s_1²/I)/N. The result is the local information minimum among regular locally unbiased estimators: the diagonal Gaussian experiment has independent first read with arbitrary θ−κs_1, and increments measuring κ alone; Cauchy–Schwarz in their inverse-variance weights attains the lower bound. For unknown q and κ one can use a consistent two-threshold pilot from the same frequencies to plug into the weights; differentiating the normalized weights shows their estimation error is second order at the exact linear mean. Equivalently, use the regular multinomial information matrix in the transformed nested coordinates. For q itself the variance is q² times the θ variance.

For s_r=2s_1 and r=2, I=s_1²/(x_2−x_1) and θ variance is x_2/N, exactly Lagrange's cancellation. For a fixed interval of inverse thresholds [s_1,s_r], splitting any increment weakly improves I by Cauchy–Schwarz and strictly improves it for κ>0, because x'(s) is strictly increasing. With finer meshes,
    I -> integral_{s_1}^{s_r} [x'(s)]^(−1) ds
       = q( exp(−κs_1)−exp(−κs_r) )/κ²
       = (p_1−p_r)/κ².
The equality follows from x'(s)=κ e^(κs)/q; upper bound holds for every finite subdivision by Cauchy–Schwarz on each integral. Thus the exact continuous-bank information ceiling is
    Var(√N θ̂) >= x_1 + κ² s_1²/(p_1−p_r),
approached by fixed finite banks of increasingly small mesh in the limiting experiment. This quantifies the ultimate benefit of additional *same-start* thresholds, and distinguishes it from simply increasing the number of starts. It is not a statement with a growing threshold bank and finite-b uniform error.

Scope: this uses source fixed-threshold limiting probabilities. Any numerical confidence claim still needs the source's finite-b joint error with N. Detecting escape is not the same as excluding all nontrivial cyclic components, and neither this nor the source sampling formula proves unrestricted Collatz.
