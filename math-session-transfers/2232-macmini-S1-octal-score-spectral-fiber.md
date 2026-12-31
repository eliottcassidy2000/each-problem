# Transfer 2232: octal gap correction and full dyadic H-residue ambiguity with fixed spectrum AND scores

Pinned [mac-mini June16 S1](https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3) and [actual octal reflection](https://github.com/eliottcassidy2000/math/blob/7a3a1884dc42ea1329dc9576cd78a0aece4917b3/07-reflections/the-octal-H-spectrum-and-the-triangular-tilecount-mac-mini-S1.md) read. Odd squares lie in residue 1 mod8, but not every number in that residue is a square. The source's finite n≤6 observation of gap-free residue1 does not persist at the next order. We also establish a stronger all-precision blindness statement for fixed adjacency spectrum and named score vector.

## 1. Exact n7/n8 octal gap replay

Reuse the exact isomorphism-extension and Held–Karp census from [transfer2222](https://github.com/eliottcassidy2000/proven-conjectures/commit/cab8c9995bdb65845707ad0e15bf78cbc96c5132). It enumerates 456 and 6,880 isomorphism classes of orders 7 and 8, respectively. The maxima H are 189 at order7 and 661 at order8, distinct H counts 77 and 320. For each order form the set of actual H, then scan h=1,9,17,... through the maximum. The missing residue-1 integers are exactly
- n7: 161,169,177,185;
- n8: 617,625.
The source's observed n≤6 gap-free class is therefore not a general fixed-size phenomenon. Source padding means actual H sets are nested with order, not that a high gap stays missing forever. This is a census of finite-order spectra, not a claim of globally forbidden H values.

## 2. First spectrum with all four odd residues, even keeping scores

Here is a strong order-seven class with the SAME adjacency characteristic polynomial and full score multiset (1,2,3,3,4,4,4). Four witnesses, rows coded as outneighbor bitmasks, with lex-upper bit1 i→j masks:

| H | mask | rows |
|---:|---:|---|
|89|1130544|[96,1,67,39,15,86,26]|
|91|536616|[80,1,51,7,74,27,46]|
|109|656904|[16,97,3,71,78,29,37]|
|95|1131040|[64,33,67,39,15,85,26]|

All have char f=x⁷−10x⁴−15x³−20x²−12x−4, exact traces of powers2..7 (0,30,60,100,372,1078). Independently verified by exact path counting and matrix multiplication/Newton, also reachability. Their H residues mod8 are respectively 1,3,5,7. Relabel each by its sorted outdegree to make the entire *named* score vector the same. The n≤5 H is spectral; at n6 the independently enumerated varying-H spectral classes only have H sets {25,29,33},{13,17},{33,37}, so none sees all four residues. Thus order7 is the first such even without fixing scores. Equal spectrum alone or with scores cannot even constrain the residue1 question in general.

## 3. Arbitrary dyadic precision: all odd residues in one characteristic/score class

Fix k≥3 and work in G=(Z/2^k)^×. Let A={1,91/89,109/89,95/89} as residues (denominators units). The element r=109/89≡5 mod8 generates the cyclic subgroup of units ≡1 mod4 (order 2^(k−2)); s=91/89≡3 mod4 represents the other coset. Hence G=⟨A⟩ and any element equals r^j or s r^j, 0≤j<2^(k−2). With 2^(k−2) copies of the seven-site founder class, use ordinal join: adjacency polynomial is f to this many powers, H is the product of block H's, and scores in each block receive a fixed shift of its later block sizes. So each product equals 89^N times an arbitrary desired group element for some selection of founders in the N positions (pad ratio1). All products retain the same complete named score vector after sorting within each block. This yields all odd residues of H mod2^k in one adjacency-spectral and score fiber at order≤7·2^(k−2), and at every sufficiently large order by padding universal sources. For k=3 the one-founder witness is optimal in order. We do not assert the padded/ordinal joined boards stay strong.

The number of copies for this fixed four-founder architecture can be improved to O(2^k/k²). Let b=floor(k/(4 log₂109)) for sufficiently large k, and B=bA the b-fold product set (identity in A). Different multiplicity vectors for the four positive integers h_i=89,91,109,95 have different integer products, by distinct prime factors (89,7,109,5). Such products x,y are ≤109^b. For distinct x,y the nonzero integer x²−y² has valuation ≤2b log₂109≤k/2, so they are different modulo2^k and every distinct ratio in B has multiplicative order ≥2^(k/2) by the elementary odd-unit lifting identity v₂(u^(2^j)−1)=v₂(u²−1)+j−1 for j≥1 (apply to odd integer unit ratios by clearing denominators). Consequently |B|=binom(b+3,3) and, for sufficiently large k, every distinct ratio has order>|B|.

For additive notation on this finite group, Kneser's sumset theorem states with H the stabilizer of jB that |jB|≥j|B+H|−(j−1)|H|. If jB is proper and |H|<|B|−1, distinct elements of B lie in different H cosets, giving growth≥|B|−1 per block. If |H|≥|B|−1, since B contains A and generates G, B meets at least two cosets of the proper H (it contains the identity), again |B+H|−|H|≥|B|−1. Thus a proper jB has |jB|≥j(|B|−1)+1. Taking j=ceil((2^(k−1)−1)/(|B|−1)) forces full G. This uses b·j=O(2^k/k²) founder copies and gives the stated improvement. For this architecture alone a counting lower bound binom(N+3,3)≥2^(k−1) forces N=Ω(2^(k/3)); no matching upper or optimal order lower is claimed.

Exact finite ratio-set iteration for this four-founder class gives minimum number of copies at k=3..15:
1,3,3,5,8,11,18,23,26,33,41,54,81.
Iteration starts product set {1}, and at each step replaces it by all residues after multiplying by the four H values; multiplication by 89 merely changes the group translate. This is a minimum within THIS architecture only, not across all tournaments.

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates physical omission from residue coincidence; [order-two/three edge orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) preserves actual symmetry rather than scalar residues; [weighted overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) explains why full score and spectrum can forget higher named packing contacts. Independent proof audit checked founder polynomials, Hamilton counts and multiplicative growth. The result is a strong obstruction to spectral residue reconstruction, not unrestricted H realizability or a proof of the two Chan–Pak exclusions.
