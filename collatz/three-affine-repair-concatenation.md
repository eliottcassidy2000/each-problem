# Arbitrarily many three-affine repairs can occur consecutively

Let A(x)=3x+1, D(x)=x/2, and F(x)=(27x+76)/64. The [three-affine identity](https://github.com/eliottcassidy2000/each-problem/commit/688322fbba81786ce02822101464d48b4d6df34a) replaces AADDDDDDA by DDADADADD at every input x≡28 mod64. This is complementary to [the fixed-macroedge obstruction for failing maps](https://github.com/eliottcassidy2000/each-problem/commit/911e1c551dea9c165938a97bf17a3cfbe1b242b3): here the macroedge passes the strict decoder.

For every j≥1, the starts admitting j successive such blocks are one full residue class s_j mod 64^j. Inductively F(s_j+64^j t)=F(s_j)+27·64^(j−1)t, and F^j(s_j+64^j t)=F^j(s_j)+27^j t. Thus after j valid blocks the next block imposes exactly one residue of t mod64, since 27 is a unit there. Begin with s_1=28. This proves the nested progression, and any positive representative gives j ordinary blocks with exactly the same block endpoints as the relaxed word. For example s_2=1884 and s_3=14172.

Every intermediate block refunds exactly one illegal affine move: if x=28+64t, its endpoint is 13+27t, and admissibility of the following block forces t odd. The final block refunds either one or two, and both occur infinitely often on the length-j progression. Indeed translating the initial seed by 64^j changes the last block's parameter t by the odd number 27^(j−1). Thus the total refund is exactly j or j+1. Every block endpoint decreases since F(x)<x for x≥28, the smallest positive admissible input. The local peak bounds for the two words are increasing functions of the block input, so their global maxima are both reached in the first block, with the strict repair lowering that peak.

The same concatenation argument applies to any exact affine move with odd numerator slope over a power-of-two denominator and one full residue class of eligible starts at that denominator. The proof gives finite families of arbitrary depth; it does not give a single positive integer with infinitely many decreasing blocks, nor a mechanism to repair a decoder-failing entry map.

The nested 2-adic center is the fixed point 76/37 itself: F(x)−76/37=(27/64)(x−76/37), and 76/37≡28 mod64. Consequently s_j≡76·37⁻¹ mod 64^j. If x is a positive integer, the exact possible number of consecutive blocks is floor(v₂(37x−76)/6), since 37x−76 cannot be zero.

## Padded prefixes and first detection

The corrected third seed gives 14172 → 5980 → 2524 → 1066. In fact s_j=(76+k_j·64^j)/37, with k_j cycling 15,17,2,22,20,35 because 64 has order six modulo 37.

On the shortcut map (AD on odd inputs and D on even inputs), the ordinary block DDADADADD reads exactly 001110. Every length-n shortcut parity word is realized on one residue class mod 2^n: after n prescribed steps, replacing the initial seed by x+2^n changes the current value by an odd power of 3 and thus toggles the next parity. This gives the assertion by induction from the empty word.

Allow e_i≥0 extra halvings preceding block i, for i=1,…,j. The marked words 0^e₁001110 … 0^eⱼ001110 are disjoint cylinders: the first differing padding length gives one bit equal to 1 in one word and 0 in the other. At fixed total E there are binom(E+j−1,j−1) choices, each with density 2^(−6j−E). Summing gives 32^(−j). This is also the natural density on positive integers: every successful block and every intervening halving lowers the current value, hence for a seed at most X every padding run is at most log₂ X. Summing the rounding error across candidate vectors in that box costs O_j((1+log X)^j). Conditional on success the extra lengths are independent geometric variables with probabilities 2^(−e−1), so the expected extra halvings are j and the mean unshortened prefix length is 10j. Every nonfinal block still ends even, because either a halving or another block requiring even input follows. It therefore refunds one illegal affine move, and the terminal block one or two as before.

Under uniform 2-adic input, the expected shortcut time to the first completed occurrence of 001110 anywhere is 66. Track its longest matching prefix; the successors on bits 0,1 are (1,0),(2,0),(2,3),(1,4),(1,5),(6,0) in order of states 0 through 5. With state 6 absorbing, the expected remaining times are (66,64,60,58,50,34,0), from h_i=1+(h_left+h_right)/2. This reads the first local decreasing block, not necessarily the first descent below the initial seed. No distribution on a single deterministic trajectory is assumed.

The entire probability generating function is
     
    E[z^T] = 1 / (1+(1−z)((2/z)^6+2/z)).
     
Indeed the only nonempty proper border of 001110 is the single 0. The generating function for an occurrence ending at position n, summed over all n, is (z/2)^6/(1−z). Conditional on a first occurrence ending at time T, the expected future occurrence series, counting time T as offset zero, is 1+(z/2)^5+(z/2)^6/(1−z): shift five is the unique possible partial overlap and shifts at least six have probability 1/64. Decompose by first occurrence and divide the two series to obtain the formula. Differentiation yields variance 3650. This also gives exact finite-time detection probabilities under uniform residue sampling of sufficient dyadic precision.
