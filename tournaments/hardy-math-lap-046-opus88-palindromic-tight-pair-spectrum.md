# Opus S88 continuation: exact blue tight-word packing spectrum

Source [THM-5020](https://github.com/eliottcassidy2000/math/blob/ad3ed2bb81623bf18f5294f2ea59d740e0a26696/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md) proves all palindromic tight colourings are physically realizable by blue lines; central-pair lemma excludes both odd on even orders. Previous [S87 refinement](https://github.com/eliottcassidy2000/each-problem/commit/8f2758e0d7ff8b5c7622618d8ee42e637aaeaf07) counts unrestricted words by packing pair and switches.

Let L=3k-d (d=0,1,2), n=L+2, j=P(A), m=floor(k/2), a=floor(j/2). The following are exact numbers of ordered PALINDROMIC tight words with packing pair (j,k-j):
- k=2m even: zero for odd j. For j=2a, count C(m,a) for d=0,1; C(m,a)*(1+2a(m-a)/m) for d=2.
- k=2m+1 odd: count C(m,a) for d=0,1. At d=2, count C(m,a)*(1+[2a(m-a)+a]/m) if j even, and C(m,a)*(1+[2a(m-a)+m-a]/m) if j odd. When m=0 the count is one for each j=0,1 at every d.
All counts refer to words, not all physical tilings in a fibre. Complement interchanges j and k-j.

## Half-word seam
Let the left half have length h; let p_X be the greedy maximum for colour X, and s_X the last chosen index therein (minus infinity if absent). Greedy gives the earliest possible end of any maximum packing. For even palindrome, the full packing number of X is 2p_X minus 1 iff s_X=h-1, otherwise 2p_X: the two mirrored maxima meet only then, and all maxima must include that terminal point. Deleting one resolves the conflict.

For odd palindrome with central colour b, the noncentral colour doubles, minus 1 iff its last selected index h-1. For b the count is 2p_b+1 if s_b≤h-3, 2p_b if s_b=h-2, and 2p_b-1 if s_b=h-1. This follows by considering separately packings containing the center and avoiding it; a half packing of size p_b-1 always fits with the center after deleting its last selected point if needed. At most one colour has last index h-1, so total correction is between -1 and +1.

## Tight half classification
Write p=p_A+p_B≥ceil(h/3), t=trailing unselected length, and g for consecutive gaps of the combined greedy sequence. The S87 proof gives 3p-h=2-t+sum(3-g), including the last selected colour and its switch count s. Empty half (k=1,d=2) is direct.

- k even, d=0 or 2: even palindrome, h=3m or 3m-1, respectively. Tightness forces p=m, no last-position selection. The deficits 0 or 1 imply t≥1 automatically. Thus every tight half works and j is even. Use S87 counts at slack 0 or 1.
- k even, d=1: odd palindrome, h=3m-1. Tightness forces p=m and zero net center correction, which requires t=1 and central colour equal to last selected colour. No short gaps are permitted. This gives one half per beta of length m, and j doubles.
- k odd, d=0 or 1: h=3m+1, p=m+1 and net correction -1. Thus t=0, no short gaps; at d=0 (odd length) center must equal last selected colour, at d=1 (even length) no center exists. In both cases j=2p_A-[last selected colour is A]. Fixing last colour from parity of j gives C(m,a).
- k odd, d=2: h=3m. Either p=m, t=2, no short gaps, and center can be either colour (net +1), giving C(m,a) for j=2a or 2a+1; or p=m+1 and net -1. Then t=0 and exactly one short gap of length 2; it occurs at a switch in beta. The center must equal the last selected colour: the other colour cannot have a selection at h-2 since there is no gap of length 1. Again j=2p_A-[last selected colour is A]. For the first m positions of beta with a ones, expected internal switch count is 2a(m-a)/m, and the additional switch into the fixed last colour is a/m if last 0, (m-a)/m if last 1. Multiply by C(m,a), and add the first branch.

This proves the marked spectrum. In particular n=3k with k even has no odd j as before, but the exact number of blue word witnesses has a quadratic correction to binomial weights; for k odd at slack two the center records the asymmetry of the final switch. Exact numbers of complement words: for k=2m, d=2, (m+1)2^(m-2); for k=2m+1,d=2, (m+2)2^(m-1) (m≥1). These totals follow by the binomial expectation and are secondary to the pair law.

## Replay
Enumerated 1,048,572 palindrome words (k≤12, all d), recomputing both packing counts greedily, checking each histogram cell exactly; no mismatch. The half argument is analytic at every size. S88 word law gives a physical line for every word, but not a count of all tilings realizing it.

Connections: old THM-4922 mirror-tile balance has a parity register; S87's switch-factorial count converts it to a full marked distribution of tight packing numbers; S209 shortened Hamming observer distinguishes a local parity mark from its ambient unmarked count. Gauss S123 independent marked port tariffs and Hadamard S5906 orthogonal missing directions motivate retaining a center mark before gluing two halves. No claim of resolving sign excess H mod4, which involves all blue lines and not just tight words.
