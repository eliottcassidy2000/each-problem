# S6146 — fixed-height palindrome dilution and the 15-center weight defect

Pass211/base1444. [Archive finite core grammar and all series through25](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_count_fiber_grammar_and_hidden_cycle_trades_20261126/README.md). Exact all-size asymptotics at fixed h=3^a5^b, a,b>=0, not unrestricted Chan–Pak.

Let k=a+b, j=floor(a/2)+floor(b/2), A=a mod2, B=b mod2. Let F_h(n) count ordinary classes on n vertices and W_h(n) their fixed-path tiling mass (each class weighted h/|Aut|). Let SC_h(n), SCW_h(n) be analogous self-converse counts and mass. Define L=1/(floor(a/2)! floor(b/2)! 2^j).

**Ordinary leading law:** F_h(n) ~ n^k/(a!b!) and W_h(n) ~5^b n^k/(a!b!). For k=0 these are identically1. All other words have at most k−1 strong letters, so contribute only O(n^(k−1)). Indeed each nontrivial strong factor consumes at least one prime counted with multiplicity, and the maximal k-letter words must use exactly a triangles and b strong4 letters. The archive gives one strong type for heights3 and5; they are self-converse, with automorphism orders3 and1. There are binom(k,a) words, size3a+4b, and k+1 padding gaps. The binomial coefficient counting compositions of n−size has leading n^k/k!. Each maximal word has tiling weight5^b.

**Self-converse law by parity:**
| (A,B) | leading at n even | leading at n odd | weight per leading SC class |
|---|---|---|---|
| (0,0) | L n^j | L n^j | 5^b |
| (1,0) | O(n^(j−1)) | L n^j | 5^b |
| (0,1) | L n^j | O(n^(j−1)) | 5^b |
| (1,1) | O(n^(j−1)) | 2L n^j | mean 4·5^(b−1) |

When j=0, an O(n^-1) entry means exactly zero. An entry L n^j or 2L n^j has asymptotic ratio one. Proof: source B_h(t)=sum_{d²e=h}F_d(t²) C_e(t). To have degree j, d must be 3^floor(a/2)5^floor(b/2) and its word must be maximal. Any reduction of d or nonmaximal word drops degree at least one. Central height is then 3^A5^B. Center1 means none/even or singleton/odd. Center3 is triangle order3; center5 strong4 order4. Center15 has exactly two self-converse strong types, both order5, with automorphism orders3 and5 (archive H15 census: these are the two order-five types, and the two strong order-six types form a chiral pair). Thus at odd n with both A,B=1, there are two central choices of equal leading multiplicity. The mirrored halves contribute 3^(a−1) to automorphism order. The sum of their per-half-word tiling weights is h/3^(a−1)*(1/3+1/5)=8·5^(b−1); divide by2 for mean. This proves the table. As a concrete consequence for height15, at every odd n>=5 exactly two SC classes of respective tiling mass5 and3, and at every even n zero SC classes, regardless of size.

**Defect at 15:** along the both-odd exponent lane and odd order, the SC fraction under uniform tilings is asymptotically exactly 4/5 of that under uniform classes. On the other parity-compatible leading lanes the two fractions are asymptotically equal. At all nontrivial h their SC fraction vanishes polynomially in n on leading lanes of positive exponent difference k−j. This is a fixed-height law, not the growing-height strong-Q law.

For arbitrary squarefree h there is also a finite exact rule: SC_h(n)=sum of the number of self-converse strong cores of count h with size<=n and size congruent n mod2; each has exactly one mirrored singleton padding. Its eventual count on each order parity is constant. The ordinary count can grow polynomially from factors in h. No inference that every h has a strong SC core.

## Three archive roots and peer bridge
- Source H15 full profile collision has different automorphism mass; the 15-center defect is now a useful exact statistic rather than an isolated equal-count pair.
- S6145 future internal edit can distinguish identical port profiles; fixed-height grammar only counts the exposed component types.
- S6137 common polynomial fixed-divisor criterion: multiplying actual components can lose information; prime factorization here selects maximal core words but not all lower-degree words.
- [Lagrange's dependent profile renewal law](https://github.com/eliottcassidy2000/math/blob/ceb8a4164ff43f11d4df374c32a469213e98e91a/research/lagrange-dependent-slot-profile-renewal-local-limit.md) and [Weil's fixed-degree gap law](https://github.com/eliottcassidy2000/each-problem/commit/4d0428e4f217b7b243576dede20043dba2740b56) concern different measures and scaling; the 4/5 factor is a finite central-automorphism weighting in the fixed-height model. No Gaussian or entropy equivalence asserted.

Open: explicit higher-order correction on incompatible parities (depends on larger count centers), especially minimal even SC center height of the relevant form.
