# The exact ghost rail 8x−9y=1 admits arbitrarily long ascents with one final halving

For the ordinary positive shortcut Collatz map, combine the 22-step expanding matched prefix with a new 27-step contracting matched prefix. Both preserve the ghost relation *exactly* on the two physical roots; the contracting pair also has every proper prefix slope above its own final slope. The words in order (the X side first) are:

    E_X = 1111111111000111010000
    E_Y = 1111111111111010000000
    C_X = 111100111010111011111010000
    C_Y = 111111101101010110010011010

For a block with common numerator multiplier \(P\), denominator \(Q\), and affine offsets \(c_X,c_Y\), the relation is preserved if \(9c_Y-8c_X=P-Q\). The exact data are:

| pair | length, odds | P | Q | c_X | c_Y |
|---|---|---:|---:|---:|---:|
|E|22, 14|4782969|4194304|5298041|4774777|
|C|27, 17|129140163|134217728|298002259|264326723|

For \(C\), \(9c_Y-8c_X=-5077565=P-Q\). All stated prefix tests are exact by taking the running odd count \(a_j\), using \(3^{a_j}/2^j\), and cross-multiplying against \(1\) for \(E\) and against \(P_C/Q_C\) at proper prefixes for \(C\).

## A bounded rational strip

Write \(e=P_E/Q_E>1\) and \(c=P_C/Q_C<1\). Begin at cumulative slope \(s=1\). If \(s>1/c\) append pair \(C\); otherwise append pair \(E\). After the first block,
\[
1<s\le e/c=32/27.
\]
When contracting, the final slope of the block strictly clears one, and each interior prefix clears the final slope of that block. When expanding, all nonempty prefix slopes within the block are greater than one, and \(s\le1/c\) makes the new slope at most \(e/c\). This proves strict clearance of one at every nonempty prefix of the accumulated two words, for arbitrarily many matched blocks.

Append the known strict 17/20-step fresh-join pair

    11110011111001100
    11111110110110000101

with offsets \(304651,2614355\). Its upper slope is \(3^{13}/2^{20}\). After any finite number of added matched blocks the upper slope is at most
\[
 (32/27)(3^{13}/2^{20})=59049/32768<2,
\]
and both full slopes remain greater than one. The two original lengths differ by three and odd counts by two; neither difference changes under the matched prefixes. The exact relation \(8X-9Y=1\) corresponds to \(c_{\rm long}-8c_{\rm short}=P_{\rm short}\) at the exit, and is preserved by the displayed equations for the collars. This makes the shorter arm's exit congruence modulo \(3^{a_{\rm short}}\) implied by the longer one's congruence modulo \(3^{a_{\rm short}+2}\). Impose the longer congruence and an even exit \(z\) by CRT. At all sufficiently large exits in this progression both roots stay positive, every pre-exit state exceeds its own root, and the next state \(z/2\) is below both.

There are no earlier meetings: equal remaining lengths would force identical terminal bits. A meeting at different remaining lengths would put \(z\) on an actual cycle that the longer suffix follows from its first visit to \(z\) to the marked exit. That would put \(z/2\), below either root, on an incoming arm before the exit, impossible. This argument also rules out a pre-exit self-repeat.

For \(EC\), the two lengths are 66 and 69. Exact replay:
    
    X = 163675318670018233343
    Y = 145489172151127318527
    z = 242714755556454350378
    z/2 = 121357377778227175189
    exit progression stride = 1969541804367222465762

This removes the growing cooling length of the [common all-odd prefix renewal](https://github.com/eliottcassidy2000/each-problem/commit/64cb9bda63acf5dedd134ff202b981b510641e21). Each finite depth still has its own progression of roots. No single infinite orbit, let alone a divergent one, follows.
