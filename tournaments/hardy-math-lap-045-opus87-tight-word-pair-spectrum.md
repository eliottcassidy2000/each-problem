# Opus S87 continuation: exact packing-pair multiplicities of tight words

Source [THM-4951](https://github.com/eliottcassidy2000/math/blob/a3267e1c21a4a9129ee5c91f126e15874374d676/01-canon/theorems/THM-4951-packing-number-lines-tight-boundary-staircases.md). Historical priority: immediately following Opus S88 (THM-5020/5021) already proved the all-order tight word law and univariate count. Here is a marked refinement by the two packing numbers, via a short greedy-gap proof.

For a binary word of length L=3k-d, d∈{0,1,2}, choose greedily the earliest available position of each colour, maintaining separation ≥3 independently. The total number of selections is P(A)+P(B); tight means k. Let beta be the colour sequence of these k selections and s its number of colour switches. EXACT number of words with given beta and length L is
d=0: 1;
d=1: 1+s;
d=2: 1+3s+binomial(s,2).

Consequently the number of ordered tight words with P(A)=j,P(B)=k-j (write l=k-j) is
d=0: binomial(k,j);
d=1: binomial(k,j)*(1+2jl/k);
d=2: binomial(k,j)*(1+jl*(5k-6+2jl)/(k(k-1))) for k≥2.
For k=1 each colour has one word at each d.

Proof. The first selection is at position 0, and subsequent selection gaps g are at most 3; the final unselected tail t≤2. Hence d=2-t+sum(3-g). After a selection of colour A, the other colour is either available at the next position or was just selected immediately before A (and then remains unavailable at the next position). In the ordinary state, a gap of 3 has exactly one filling for either next selected colour: the two intervening positions must be A; a gap of 2 or 1 requires switching, with unique filling. A gap of 1 leaves both colours unavailable at the next position and the first intervening position has two choices, followed by a forced A if the next selected gap is 3. A final tail of length 2 likewise has two choices in this exceptional state. With total d≤2, at most one gap of 1 appears; every other gap is 2 or 3 and in case of a gap of 1 all other gaps must be 3. Counting: no short gap gives one word; a single gap of 2 gives s choices; two gaps of 2 give binomial(s,2); one gap of 1 gives 2s choices. Tail length is forced by the budget. This proves the stated multiplicities.

For fixed j, a uniformly sampled beta has E(s)=2jl/k. Two adjacent switch indicators are simultaneously 1 with probability jl/[k(k-1)], and two disjoint indicators with probability 4j(j-1)l(l-1)/[k(k-1)(k-2)(k-3)]. Counting adjacent and disjoint pairs (omitting nonexistent pairs at k=2,3) gives E binomial(s,2)=jl*(k-2+2(j-1)(l-1))/[k(k-1)]. Substitute. Total count at d=2 is the historically proved (k²+9k−2)2^(k−3). Ordered counts divide by two for complement-orbits; the table of j and l is symmetric, and when j=l the single row itself halves.

These are counts of DISTINCT TRIPLE WORDS, not counts of tournament lines. By S88 word realisability each word is witnessed by a tight line; multiple tilings can share it. For n=12, k=4, d=2 the ordered packing histogram is (1,24,50,24,1), giving 50 complement words, not 563609 lines. This is the scalar-word histogram, not the much larger number of line representatives.

Independent replay: 4,194,302 word cases, k=1..7 and all three d, greedy counts and each histogram entry checked. All pass.

Archive links: THM-4951 staircase tiling, S221 Rule184 optimal greedy particles, S228 falling-factorial collar (the two-switch term is a second factorial moment). Hadamard S5905 primitive Fourier collision fibers and Fermat S5983 suffix residue banks motivate preserving the full colour-selection word instead of only its two scalar totals. Next: palindromic-word pair counts, not unrestricted Chan–Pak.
