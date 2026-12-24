# Exact self-converse multiplicity inside exponentially large equal-slot fibers

Pass 305, KPS 2026-11-13 S28. Source [THM-5153](https://github.com/eliottcassidy2000/math/blob/10f8bd797e6d0563567f4b952144a842c557c861/01-canon/theorems/THM-5153-exact-slot-pairings-of-merged-tournament-classes-and-self-converse-structure-to-order-nine.md). This concerns multiplicity inside an explicit subfamily, not the support of distinct Q profiles or the entire Q fiber.

## Two-letter family

The singleton S and cyclic triangle C are both strongly connected (singletons by convention), rigid as types under converse. Fix a≥0 singletons and b≥0 triangles. All ordered sums of these pieces have order a+3b, H=3^b and identical full slot polynomial Q_S^a Q_C^b by multiplicativity over ordinal joins. Distinct words are distinct ordinary isomorphism classes because strong components and their order are intrinsic. Converse reverses the word. Therefore inside this family the exact counts of ordinary U, self-converse V and merged M are
U=binom(a+b,b),
V=0 if a,b both odd, otherwise binom(floor((a+b)/2),floor(b/2)),
M=(U+V)/2.
Indeed a palindrome is determined by its first half and (if necessary) its uniquely forced middle. This is not just a phase obstruction: the middle and both halves are realizable as actual components. Checked every binary word for 0≤a,b≤8 (81 inventories), including zero cases.

At a=b=2r, a single Q profile of order 8r contains binom(4r,2r) ordinary classes, binom(2r,r) self-converse classes, and their half-sum merged classes *in this family*. Its self-converse fraction asymptotic to sqrt(2) 2^(−2r) by Stirling. Thus even a scalar Q with many self-converse members can have exponentially vanishing conditional self-converse fraction on the ordinary classes.

A sharper general rate: let x be the positive root x+x³=1, alpha=1/x=1.465571231876... . The sum of U over inventories of total order n equals w_n=w_{n−1}+w_{n−3}, with w_0=1 and negative indices zero. Its generating function is 1/(1−z−z³), with unique smallest-modulus pole at x by triangle equality (equality forces z and z³ both positive real). Thus w_n=Theta(alpha^n). There are O(n) inventories, so max U is between w_n/(floor(n/3)+1) and w_n. The nth-root limit of the largest ordinary subfiber is alpha exactly. The same exponent holds for merged subfibers. For fixed order n, H=3^b identifies the inventory, so these are genuinely different Q profiles across inventories.

## A stronger internal ambiguity at the same SCC budget

THM-5153 gives an order-eight self-converse strong A, H=45, and its slot-equivalent ordinal partner B=C3⇒Y5' with component orders 3 and 5. B is not self-converse, by reversed unequal component order. Let D=B^op. Both B,D have Q_A. Any word in {A,B,D} of length m produces order 8m and Q_A^m. Decode using SCC sizes: an initial 8 means A, 3 followed by 5 means B, and 5 followed by 3 means D. Removing the decoded two or one SCCs and repeating proves injectivity and ensures converse reverses the word and exchanges B,D while fixing A. The exact subfamily counts are consequently U=3^m, V=3^floor(m/2), M=(3^m+3^floor(m/2))/2. For odd m the central letter must be A; all other letters can be chosen freely on the first half. The conditional SC share equals 3^(-ceil(m/2)). This includes genuinely strong-versus-decomposable ambiguity, absent from the singleton/triangle positional law. These counts rely on the certified source equal-Q pair, not a new census of all order-eight classes.

Generalization: any equal-order SCC-decodable letter bank closed under converse with k ordinary letters and f fixed letters yields U=k^m, V=k^floor(m/2) f^(m mod 2). Its conditional SC fraction can vanish exponentially even while that Q profile is always SC-supported. This complements the strong-inventory monoid rank law, which counts distinct profiles and does not weight them by class multiplicity.

Historical connections: S257 named matching gluing (involution fixed-word census), S268 C3/Paley7 parity-code inverse (SCC words recoverable even when aggregate Q erases them), S282 dyadic carrier normal form (fixed scalar can have many histories), S27's source-normalized chart (gauge retains all named cut bits). Chan–Pak remains open.