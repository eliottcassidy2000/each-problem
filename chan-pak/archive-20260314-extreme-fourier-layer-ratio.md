# Exact ratio on the top even Fourier layer

Source: [S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093).

The archived 4/3 ratio at n=8 is exact, but 967680 is the true energy and the larger number is the overcount. For the whole even-order top layer n=2k+2 (k≥1), the surviving forests have one or two nontrivial components. Their relative counts by the run-size census, after squaring signed responses, are 1:(k−1). Equivalently [z^k]((1+z)/(1−z))²=4k. The proposed-to-actual energy ratio is exactly 2^(k−1)/k, attaining 4/3 at k=3 and diverging exponentially. At odd order n=2k+1 the corresponding numerator is exactly 2: the single unused block forces a spanning path, with the two reversals.

A direct paired-completion count explains the 1:(k−1): every unoriented full path has k+1 legal cuts separating two even-length runs. The two endpoint cuts leave one isolated vertex; each resulting one-run forest occurs in two unoriented completions. The k−1 interior cuts yield two nontrivial runs; each resulting two-run forest occurs in four completions. The square weights are respectively 16 and 64, so the mass ratio is 1:(k−1). No additional signs or interleavings are missing. This calculation is special to the free-block count two, not an estimate based on truncating higher components.
