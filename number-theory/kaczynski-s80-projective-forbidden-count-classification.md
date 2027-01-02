# S80: the projective-count coincidences 7,21,63 are exhausted

Actual source read to EOF: math/04-computation/forbidden_sequence_geometry.py at 7aa86d85a019c1b5744e217af7c38e608234b470. The archive lists Fano 7, PG(2,4) 21, PG(5,2) 63 and a finite Mersenne check; its numerical speculation needs two corrections: the q=3 repunit at length3 is 13, not 7; exclusion of just the K3-plus-isolates conflict graph does not exclude all graphs or tournaments with the same numerical independence evaluation.

## Exact projective classification
For every finite field size q≥2 and projective dimension d≥1,
   |PG(d,q)|=7·3^k, k≥0
iff (q,d,k)=(2,2,0),(4,2,1),(2,5,2).
Proof entirely elementary, no Zsigmondy hypothesis. Write r=d+1≥2. Every nontrivial cyclotomic factor Φ_m(q), m|r, has prime factors only in {3,7}. For any prime ℓ≥5 dividing r, Φ_ℓ(q) is not divisible by 3 (nontrivial order ℓ impossible in F3^*) and not by 7 unless ℓ=7 and q≡1 mod7. In that exceptional case v7(Φ_7(q))=1 by the binomial expansion/LTE. Thus Φ_ℓ(q) would be 1 or7, impossible as q≥2 and ℓ≥5. Therefore r is a 2,3-smooth integer. If 4|r then Φ4(q)=q²+1 has no prime divisor 3 or7 (−1 is nonsquare modulo both), impossible. If 9|r then Φ9(q)=q^6+q³+1 has no divisor7 (q³ is 0 or ±1 mod7), and its 3-adic valuation is at most1 (apply Φ3 to q³). It is >3, impossible. Consequently r∈{2,3,6}.

For r=2, q+1 is odd, hence q=2^a because q is a prime power. If a≥3, q+1≡1 mod8 but 7·3^k≡7 or5 mod8. For a≤2 the value is≤5. Thus no projective line qualifies.
For r=3, Φ3(q)=q²+q+1 has v3 at most1 by Φ3 expansion; hence k=0 or1. The only positive solutions are q=2 (value7), q=4 (value21).
For r=6, Φ3(q) divides 7·3^k and is>1, so again it is 7 or21 and q=2 or4. q=4 has q+1=5, impossible. q=2 gives63. This exhausts every field order and dimension.

## Mersenne and third cyclotomic checks
The equation 7·3^k+1=2^m has exactly k=0,m=3 and k=2,m=6. For k≥1, modulo3 implies m even. Then (2^(m/2)−1)(2^(m/2)+1)=7·3^k. The two odd factors differ by2 and are coprime. The prime 7 and all 3 powers must either be in one factor (the other 1, impossible since then the larger is3), or separated, making the factors 7 and 3^k. The difference-two condition forces 3^k=9 (5 is not a power of3). For k=0 check directly. Thus the source's finite Mersenne check does have an elementary complete proof; Mihăilescu is unnecessary. Likewise the Φ3(q) intersection is exactly q=2,4 even for integer q not necessarily a field size.

## Scalar independence count is not a unique carrier
For arbitrary finite simple graphs, I(G,2)=7 implies K3: at most3 vertices, at least3 to reach7, and no independent pair. But for k≥1 the value 7·3^k has other carriers besides K3⊔kK1. On six vertices take G as the complement of any graph with exactly two edges. Its independent pair count is2, independent triple count0, hence I(G,2)=1+2·6+4·2=21. It has six vertices rather than four. Adding k−1 isolated vertices gives 21·3^(k−1)=7·3^k for every k≥1. This refutes the inference from the forbidden K3 carrier to numerical H exclusion; it does not assert that these new graphs are realizable tournament conflict graphs. Any Chan–Pak numerical theorem still needs a tournament-specific argument.
