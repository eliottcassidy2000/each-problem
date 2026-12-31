# The nonvanishing dth jet lowers the local quadratic horizon

[Gauss's short-window estimate](https://github.com/eliottcassidy2000/each-problem/commit/9edeace61767f8f7375c98015af17c6765bc2f7e) asks whether the generic J² close-pair charge can be reduced for power phases. Yes, when the dth derivative is nonvanishing on the physical window. In the notation of that note (compact (d+1)/2<t<d), the sharper absolute charge is

    B ≪ M + D J²,   D=N^(t−d), J=floor(N^(1−t/(d+1))).

The [generic pure-power obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467) fails its added hypothesis. This is a bound for Wang's pair count, not a global discrepancy theorem.

For the proof, write λ=D/N≍J^(-(d+1)), δ=J^(-(d−1)), and let x₀ be the left end of the physical interval of length M. For each gap 1≤h≪J, let g_h(x)=A_(d−1)(x+h)−A_(d−1)(x). Reverse sign if necessary. The nonvanishing dth derivative gives g_h(x)≍Dh>0, and δ=o(D) excludes the zero winding. An occupied winding k is therefore positive with h≍k/D and k≪DJ. Also the derivative of g_h(x) in x has size O(λh), so an occupied pair (h,k) must satisfy

    |g_h(x₀)−k| ≪ δ+λhM ≪ δ+kM/N.

As a function of the real variable h (within the physical interval), g_h(x₀) has derivative of one sign and magnitude ≍D. Consequently, for a fixed k there are at most O(1+δ/D+kM/(DN))=O(1+kM/(DN)) possible integral h. For each such (h,k), the third-jet integer shear bounds the number of starts by O(1+J^(3/2)/sqrt(h)), which is O(1+J^(3/2)sqrt(D/k)).

If any k occurs then DJ is bounded below by a positive constant. Summing the product of these last bounds over 1≤k≪DJ costs

    O(DJ + D J² M/N + DJ² + D J³ M/N)
     = O(DJ²+M),

since D J³/N≍J^(2−d). Add the diagonal. The proof uses only [Wang v2](https://arxiv.org/html/2611.41762v2)'s existing close-pair boxes, with no stronger decoupling input.

For f(x)=mX/x with X=N^(49/10), fixed m=1 and d=4, one has t=39/10, J≍N^(11/50), D=N^(−1/10), and DJ²≍N^(17/50); the generic quadratic horizon would instead be N^(11/25). This single frequency illustrates the saving. To improve an arc discrepancy bound one still has to optimize and sum over the relevant Fourier frequencies.
