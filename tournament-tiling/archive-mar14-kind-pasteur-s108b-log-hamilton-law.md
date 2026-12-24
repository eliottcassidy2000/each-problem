# The logarithmic Hamilton count has a Gaussian limit and the same leading variance

Source: [March 14 S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458), asking whether finite-size nonmonotonicity in Var(log H) persists. For a uniform labelled tournament set M=E[H], D=H/M−1, and use natural logarithms. Then

    E[log H]=log M−1/n+O(n^−3/2),
    Var(log H)=2/n+O(n^−3/2),
    √(n/2)(log H−log M) converges in law to N(0,1).

The proof does not assume lower-tail boundedness of the logarithm independently of n. By Rédei H≥1, and H≤n!, so |log(H/M)|=O(n log n) deterministically. Also |D|≤2^(n−1)−1, which is too large to control by simply multiplying this upper bound by the stretched-exponential tail. Instead S107b's homogeneous bound at fixed p≥2 gives ||D||_p=O_p(n^−1/2). On |D|≤1/2 expand log(1+D)=D−D²/2+O(|D|³), and log²(1+D)=D²+O(|D|³). The normalizing error is O(n^−3/2) by the fixed p=3 control. Replacing truncated E[D] and E[D²] by full moments costs O(n^−2) using p=4 and |D|>1/2. The discarded log and log² on that set cost o(n^−A) for every fixed A, by the O(n log n) logarithmic bound and S107b's fixed-deviation stretched-exponential tail. Insert E[D]=0 and E[D²]=2/n+O(n^−3) from S104 to obtain the two moments. The distribution follows by S105b and the upper bound √n·D²→0 in probability. This establishes the leading scale without asserting monotonicity for every finite n or addressing regular-tournament conditioning.

Roots S73 variance, S105b Gaussian limit, S107b tail. Shannon S297 retains population and sign before folding; the corresponding issue here is to retain the rare lower tail before taking a logarithmic read, not simply pass a second moment through a nonlinear transform.
