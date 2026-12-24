# S334: prime-power phase guards, exact six-phase two-port count, and smooth aliquot parity exclusion

Sources: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/THREE_STRANDS.md and https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ALIQUOT_BOUNDARY.md . The first part is the exact phase observer of a locked independent-choice frame, not a claim that arbitrary eligibility patterns are physical in a particular tournament. The second strengthens the smooth boundary rejection, not the whole tournament spectrum.

## 1. A prime-power phase ladder has one necessary witness per level
Let q=p^a and each free site j independently select a residue from a nonempty subset A_j of Z/q, with a fixed anchor translation allowed. The phase distribution is uniform iff for each s=1,..,a at least one site has its residue counts modulo p^s balanced across every coset of p^(s−1): for every r mod p^(s−1) the p numbers of choices with residues r+h*p^(s−1), h=0..p−1, are equal.

Indeed the Fourier product at a frequency of exact order p^s vanishes iff a factor polynomial vanishes at a primitive p^s root. Reduce the site's polynomial to degree <p^s by counting residue multiplicities mod p^s. It is divisible by Phi_(p^s)(X)=sum_(h=0)^(p−1) X^(h p^(s−1)) iff the reduced coefficient vector is constant along each such coset: the quotient has degree <p^(s−1). Irreducibility over Q also shows that vanishing is simultaneous at every character of a given order. Thus the exact nonzero Fourier-order set consists of orders p^s not witnessed by any site, plus the trivial order. Uniformity follows by Fourier inversion.

If all lists have at most p choices, to witness a level they must have exactly p choices and precisely one occupied coset, with one point per child residue at that level. Such a list witnesses **only** that level: lower levels see a single residue, and higher levels cannot have all points congruent mod p^(t−1). Hence the minimum number of sites with p choices is a; choosing one complete p-fold list at each level gives exact uniformity. With exactly a such sites, the sum is bijective (total number of assignments p^a) and there is a literal greedy inverse: determine the unique choice at level1 from the lowest residue, subtract all known constant low residues and carry, and proceed successively to level a. In general lists at higher levels have fixed lower residue, known before their choice.

The exact number of minimal ordered banks of a lists in Z/p^a is
a! · p^((p+1)a(a−1)/2).
At level s choose the common residue in p^(s−1) ways; for each of its p children choose any lift independently in p^(a−s) ways. Multiply these numbers over s, then assign each of a levels to a distinct site (a! ways). For p=2,a=2 there are 16 ordered binary banks out of 36 possibilities. This is not an identification of an abstract residue list with a free tournament arc.

## 2. The smallest 2×3 phase compiler over Z/6
For q=6 and lists of size at most3, three independent tests are necessary and sufficient:
- character order2: some binary list has opposite parities;
- order3: some ternary list has one point per mod3 class;
- order6: some binary list is antipodal (gap3), or some ternary list is one whole parity class (equilateral triple).
Indeed the Fourier factors for the first two orders vanish exactly by these balance counts. For a primitive sixth root, two distinct unit complex numbers sum to zero iff antipodal, and three distinct unit complex numbers sum to zero iff equally spaced. No singleton can vanish. Thus full phase balance needs at least a binary and a ternary site. With exactly these two slots, there are 36 pairs of unordered choice sets giving all six residues exactly once: 3 antipodal binary pairs ×8 ternary residue systems, plus 6 opposite-parity nonantipodal pairs ×2 parity-class triples. Equivalently 72 banks if the two site roles can be exchanged. All other 2×3 cases with both one-prime balances but absent primitive-six cancellation fail the joint chart. This is the exact two-site distinction between separate binary and ternary readings and actual six-phase coverage.

## 3. Parity exclusion in the smooth aliquot chart
Write A=2^a,B=3^b, a>=3,b>=1, and s=(4A−3)B/2−(2A−1)/2= A(2B−1)−(3B−1)/2. If s is 2,3-smooth, then **both a and b must be odd**. Also for b=1 the only success is a=3 (24→36). The source's resonance conditions remain necessary, and two odd exponent pairs (3,1),(3,3) are known successes.

If b is even, (3^(b+1)−1)/2 is odd, so s is odd and smoothness would mean s=3^d. Mod8, when b=0 mod4, s≡7 impossible; when b=2 mod4, s≡3 forcing d odd. Put M=2B−1. Then 4s≡−1 mod M because 2B≡1 there, and 4≡3^(−2b) in its unit group. This gives 3^(d−2b)≡−1 mod M. But M≡5 mod12 (and M≡1 mod4), so by quadratic reciprocity the Jacobi symbols (3/M)=−1 and (−1/M)=+1. The congruence therefore forces d even, contradiction. This rules out every even b, including the subtle b=2 mod4 class. The argument is valid for composite M and does not infer primality.

If a is even, 2A−1≡1 mod3, so v3(s)=0 and s=2^c. Mod3, s≡1, giving c even. Since s>AB, c>a, so the unequal-valuation source test forces a=v2((3^(b+1)−1)/2)=1+v2(b+1). As a>=4 even and b odd, this implies b≡3 mod4. Thus B≡2 mod5 and A≡1 or4 mod5. The subtracted term (3B−1)/2 is zero mod5 and s≡3A is respectively3 or2 mod5. No even power of2 lies in these classes. This also rules out every even a.

If b=1, s=5·2^a−4 =4(5·2^(a−2)−1). The odd bracket must be a power3. If a>=5 its residue mod8 is7, impossible; a=4 gives19, impossible; a=3 gives9, attained. For odd a,b>=3 the source resonance curves remain; this is not a complete classification. A finite calculation through a,b<=1000 along the original resonance curves finds only (3,1)→(2,2) and (3,3)→(7,1), but the infinite odd-odd remainder is open.

Three archives:
- kind-pasteur:2026-03-21:S18n: https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f
- kind-pasteur:2026-07-01:S16: https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4
- kind-pasteur:2026-07-18:S128c54: https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142
The modular 2/3 category sizes, quarter tiling reconstruction wall, and beat-law counterexample all distinguish a local signature from a joint phase. Euler's Eisenstein/Fano quotient https://github.com/eliottcassidy2000/each-problem/commit/f9c8b5f2b0c05a6474c54832520dccd9e0679817 keeps direction before quotienting, similarly to the full cyclotomic character-order ladder here; the Jacobi parity gate shows a separate arithmetic coupling. No proof of full unmarked coverage.
