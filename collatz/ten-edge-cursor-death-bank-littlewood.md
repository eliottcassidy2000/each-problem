# Ten-edge cursor death bank: the first short heptagon joins extend to a 5.97% birth stratum

We extend the [complete seven-side fresh-join classification](https://github.com/eliottcassidy2000/each-problem/commit/99dac9bb67e32149e06ba25420389c4ea58a23d2) to total shortcut length ten. The shape is a common target on two deterministic physical arms, not a closed Collatz cycle. The first eight-edge family uses a long **reverse** arm and therefore complements the long-forward unit-ascent family.

All conventions are as in the earlier note: A>1 is a cursor birth, both A and B are odd positive units, B<A, the meeting C is odd, every forward image T^j(A)>A through C, and the last incoming edges at C differ. The word notation is shortcut parity bits, from each source to C.

## 1. A long reverse arm with only one forward edge

Let r>=5. Suppose A≡3 mod4, 3^(r−1)|(2A+1), and m=(2A+1)/3^(r−1). Set

    B=2^r m−1=(2^(r+1)/3^(r−1))A+2^r/3^(r−1)−1.

Then B<A since 2^(r+1)/3^(r−1)<1 at r>=5; B is positive odd. It is a unit exactly when 2^r m is not 1 mod3. Since r>=5, A≡4 mod9; A≡3 mod4 gives actual k=1, so A is a cursor birth.

From B=2^r m−1 the first r−1 shortcut inputs have odd successors (their values are 2^(r−j)3^j m−1). The rth odd step yields 3^r m−1=2(3A+1), which has 2-adic valuation exactly two. Two ensuing halvings reach

    C=(3A+1)/2.

Thus B has shortcut word 1^r00, reaching the same C as the ONE forward step from A. The last edges differ in parity, so this is fresh without any forward height drop. For example, at r=5,

    283 → 425 ← 850 ← 1700 ← 1133 ← 755 ← 503 ← 335 ← 223.

The accelerated/cursor path through B has largest value 2·3^(r−1)m−1=4A+1 (the last odd input before the k=3 step). Consequently A dies by cursor height 4A+1. The r=5 class has density 1/486: one binary residue mod4, one ternary residue mod81, and two of three choices of quotient modulo3. Equivalently it is A≡283 or607 mod972. For r>5 the class is contained in this r=5 class, since then 3|m_5 and the r=5 predecessor is automatically a unit; longer reverse arms give even smaller endpoints but no new birth residues in this family.

## 2. Complete fresh-join classification through length ten

The same exact parity-word and affine-congruence exhaustion used in the seven-edge note gives precisely the following eight word pairs, and no others:

|total length|A arm|B arm|period in A|allowed A residues in that period|
|---:|---|---|---:|---|
|7|111100|1|1152|79,463,847,1103|
|8|1|1111100|2916|283,607,1255,1579,2227,2551|
|9|1|11111100|8748|607,2551,3523,5467,6439,8383|
|10|1|111111100|26244|2551,5467,11299,14215,20047,22963|
|10|111100|1101|1152|79,463,847,1103|
|10|111101100|1|9216|1903,4975,5999,8047|
|10|110111100|1|9216|1435,4507,5531,7579|
|10|111011100|1|9216|487,3559,6631,7655|

The length-ten d=6,e=4 case reaches B=(3A−1)/4 (rather than the length-seven B=(27A+11)/32): it proceeds to the earlier smaller predecessor along the same seam, so adds no birth classes. The three new d=9,e=1 cases have smaller endpoints (243A+163)/256, (243A+223)/256, (243A+187)/256, respectively. In their accelerated/cursor description the forward maximum is (243A+c)/64 with c=227,287,251 respectively, as seen by direct prefix substitution. In all three cases this is less than 4A+1 for the displayed positive classes. All paths therefore give barcode deaths by at most 4A+1.

For reproducibility, in the earlier seven-edge verifier change the first loop bound to L<=10 and the finite cutoff to A<39366, d<=9 and e<=10−d. The large-start justification is unchanged: a forward prefix of length j<=9 has constant c_j<=3^9−2^9=19171, so a nonpositive slope test cannot hold for A>=39366. A positive coefficient in the inequality B<A has right side at most 2^d3^e<=2·3^9=39366. Keep the constant inequality when the coefficient vanishes, as before. Once a word pair passes the slope test, the possible A values are exactly the reconstructions from its compatible meeting congruence and h mod18; the period is 18·2^d·3^(max(s,t)−s). At the least positive representatives in the table, the reconstructed B is positive and smaller and the prefix inequalities are strict; their slope signs make the same true for all further lifts.

The extended finite check gives 4,097 word pairs and 135 slope/fresh candidates. The direct small-height check counts 298,991 inverse path states. It finds the following joins (counts are of paths, not distinct A) and every one belongs to the table:

    d,e:  6,1   6,4   1,7   9,1   1,8   1,9
    count:137   137    81    51    27     9

No extra joins occur at small height. These integer checks merely exhaust the finite parity/residue proof bank; they are not numerical trajectory guesses.

## 3. Exact density of the length-ten birth certificate

The length-seven bank and three new length-ten forward banks are disjoint, as their initial shortcut parity words differ. They occupy 44 classes modulo9216. The three long reverse-arm rows have union exactly the r=5 bank, as proved above, with density1/486. The forward bank and reverse bank may overlap. There is exactly one residue A=4 mod9 among the four classes of each forward word type, and of its 27 ternary surjections from mod9 to mod243 exactly two satisfy the r=5 reverse certificate. Thus their intersection density is (44/9216)(1/4)(2/27)=11/124416. Independently, the complete residue check at lcm(9216,972)=248832 gives

    forward 1188, reverse 512, intersection 22, union 1678.

Equivalently the total density is 839/124416 among positive integers. Using the [exact cursor birth density](https://github.com/eliottcassidy2000/each-problem/commit/94dbde55e1c38495fb4836ca74b6bf9ef6f33c79) of 64/567, this proves that a proportion

    (839/124416)/(64/567) = 5873/98304 ≈ 5.9743%

of all births admit an explicit odd-meeting fresh join within ten shortcut edges, dying by cursor height 4A+1. This proportion is a genuine arithmetic certificate, not a random-model prediction. It does not bound other death heights, prove every birth mortal, handle all even meetings, or improve the low-k1 harmonic estimate by itself.