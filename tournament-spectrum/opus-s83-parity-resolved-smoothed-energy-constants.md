# Opus S83: exact parity-resolved smoothed collision constants above the square-root scale

Source [THM-4887](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md) proves coarse smoothed energy upper bounds. Here we determine the leading constants for windows above the square-root scale, retaining the named parity of both physical parameters.

Let N=2^n and E_{ab}(Δ) count ordered pairs of n-bit parameters v,w in [N/2,N), v mod2=a,w mod2=b, with |g(v)-g(w)|≤Δ. For every Δ/sqrt N→∞ and Δ/N→0, the limits E_{ab}(Δ)/(Δ N) are
```
00: 3-4 ln 2 = 0.2274112778...
01,10: (3/2) ln 2-1 = 0.03972077084...
11: 1-ln 2 = 0.3068528194...
total: 2(1-ln 2)=0.6137056389...
```
In every entry the error is O(Δ/N+sqrt N/Δ), uniformly for 1≤Δ≤N.

Proof. The S82 source's digit identity g(v)=v rho(v)+O(n) uses rho equal to the reversed complement-binary fraction below the leading bit. Split the free digit string into two nearly equal chunks. Its first chunk fixes an interval for v/N of length O(N^-1/2); its last chunk fixes an interval for rho of length O(N^-1/2). For each fixed parity these chunks are independent and uniformly distributed on their allowed cells. Fill each cell with independent uniform jitter. Then g(v)/N differs by O(N^-1/2) deterministically from U V_a, where U is uniform on [1/2,1], and V_0,V_1 respectively uniform on [1/2,1] and [0,1/2], independently of U. This is a coupling with a genuinely continuous pair, not just convergence in distribution.

The two product densities are
```
f0(y)=4 ln(4y) on [1/4,1/2], 4 ln(1/y) on [1/2,1], zero elsewhere;
f1(y)=4 ln 2 on [0,1/4], 4 ln(1/(2y)) on [1/4,1/2], zero elsewhere.
```
Both are bounded and of bounded variation. For independent products P_a,P_b, use the convolution identity and the L1 translation estimate for a BV function to get
P(|P_a-P_b|≤δ)=2δ integral f_a f_b + O(δ²).
Changing either endpoint by O(N^-1/2) changes this probability by O(N^-1/2), because the convolution density is bounded. There are (N/4)^2 ordered word pairs with the specified parities. Multiplying and dividing yields E_{ab}/(Δ N)= (1/8) integral f_a f_b+O(δ+N^-1/2/δ), δ=Δ/N.

Compute the Gram entries directly. f1 is twice the all-parity density at doubled argument, hence integral f1²=8-8ln2. The all-parity density f=(f0+f1)/2 is 2ln2 on [0,1/2] and 2ln(1/y) on [1/2,1], so integral f²=4-4ln2. The only overlap of f0 and f1 lies in [1/4,1/2]; substituting t=ln(4y) gives integral f0 f1=4 integral_0^ln2 e^t t(ln2-t) dt=12ln2-8. Consequently integral f0²=24-32ln2. This proves all constants.

Exact integer controls, n=22, ordered-pair counts by two-pointer scans (entries divided by Δ N):
```
Delta     00          01          11
4096      .22747986   .03973001   .30670456
16384     .22741520   .03973167   .30592561
65536     .22717942   .03987878   .30294590
```
The limiting statement is only above the square-root scale; the first sample Δ=4096 is twice sqrt N and unusually close. The argument does not reach the S83 thinner windows, linear unsmoothed energy, nor positive-density Chan-Pak.

Structural links: S183 reversed-mask continuum coupling, S191 nested random Hamilton path fluctuation covariance, and S204 exact two-endpoint reversal response. Here the lower address bit survives in the collision Gram despite a scalar total that obscures it.
