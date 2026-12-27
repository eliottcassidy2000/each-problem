# Coast-free capped Collatz blocks form a disjoint ternary predecessor code
2026-12-27. Conditional on a physical tail having all complete zero/odd runs in the three-letter bank A=01, B=011, C=0011 (odd-run cap two and no coasts). We do not certify that cap or exclude arbitrary Collatz trajectories.

At complete block boundaries immediately after the last odd shortcut step, x is positive even and x≡2 mod3. Put y=x+1 (odd and divisible by 3). A block 0^z 1^r acts as
y' = 3^r (y+2^z-1) / 2^(z+r).
Consequently
A: y'=3(y+1)/4;
B: y'=9(y+1)/8;
C: y'=9(y+3)/16.
On y in 3Z_3, denominators are units and these maps shrink 3-adic distances by 3^-1,3^-2,3^-2 respectively.

**Exact disjoint predecessor theorem.** Their images of 3Z_3 are the three *disjoint cylinders*
A: y'≡3 mod9;
B: y'≡18 mod27;
C: y'≡0 mod27.
In particular the named last block is fully recovered from the 3-adic valuation of y': valuation one identifies A, valuation two B, valuation>=3 C, provided its unit digit passes the indicated test. The inverse formulas are respectively y=4y'/3-1, y=8y'/9-1, y=16y'/9-3. The uniform fraction of 3Z_3 having any permitted predecessor is exactly 1/3+1/9+1/9=5/9. The image of a word of j blocks is a single cylinder with valuation-depth one plus its total odd count; distinct length-j words have disjoint images, by recursively reading the last block. Consequently the union of all j-block-past images has exact Haar fraction (5/9)^j in 3Z_3. At depth 2j+1 the number of permitted residue classes modulo 3^(2j+1) is exactly 5^j. This is an exponential predecessor-shell restriction for the capped coast-free language, not a heuristic independence assumption.

Proof of cylinders: write y=3u, substitute each affine map and use that division by powers of two is a unit on Z_3. A image has y' divisible by3 and y'/3≡1/4≡1 mod3, i.e. 3 mod9; B has y'/9≡1/8≡2 mod3, i.e.18 mod27; C has y'/9=3(u+1)/16, i.e.0 mod27, with all higher ternary digits free by invertible affine substitution. Disjointness follows immediately, and each cylinder has relative Haar fraction 1/3 or1/9. Every composite affine map scales Haar volume by its contraction factor. Sum over all words, products of three possible weights, gives (5/9)^j. The common modulus 3^(2j+1) has 3^(2j) classes inside 3Z_3, giving 5^j.

For actual odd positive y' in a permitted cylinder, the indicated inverse is integral, odd and divisible3. It is positive (A smallest y'=3 gives y=3, B smallest positive odd y'=45 gives y=39, C smallest y'=27 gives y=45). In exact parity, A predecessor x=4u-2 gives one even step and one odd; B predecessor x=8u-2 gives one even and two odd, and C x=16u-4 gives two even and two odd, where u=y'/3 or y'/9 is odd. The terminal x'=y'-1 is even. Thus the inverse really realizes the named complete block. There is no additional branch ambiguity on this domain. For a finite physical tail after j coast-free blocks, its boundary y_j must lie in the corresponding depth-j predecessor cylinder; in particular it belongs to the sparse union of 5^j classes modulo 3^(2j+1). But these moduli grow exponentially in j; the smallest positive representatives and compatible forward height remain uncontrolled.

**Weighted refinement.** If an allowed past has specified count b_A of A and b_B+b_C=j-b_A, its relative residue fraction is binomial(j,b_A)*2^(j-b_A)*3^(-2j+b_A). Summing over a constrained block profile retains the exact ternary cost of the drift/density obligation, rather than replacing the finite word count by independent prime marginals. A necessary expanding rate near the critical odd density can therefore be intersected with an explicit predecessor census, although sparsity alone does not establish nonexistence of an infinite compatible positive sequence.