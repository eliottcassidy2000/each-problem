# March 6 S25g: closed four-edge coefficient at every order

[Source session](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) found formulas at order seven and asked for the general coefficient. Let W_T(r) be the raw signed path polynomial of [S25f](archive-mar06-s25f-signed-forest-trace.md), with no factors of one half. Write c_j for the number of directed j-cycles and a_33 for the number of unordered pairs of vertex-disjoint directed triangles.

For n≥5, the coefficient of r^(n−5) is

Proof. Four selected edges surviving S25f's reversal sum must form one four-edge path or two two-edge paths. The first case is local to a set of five vertices. On that set, W(1)=16 H, and the top two coefficients are 120 and 12(4c_3−10). The odd-cycle packing identity gives H=1+2(c_3+c_5) there (two disjoint odd cycles cannot fit). Hence its constant coefficient is 16−16c_3+32c_5. Summing over five-sets gives 16 C(n,5)−16 C(n−3,2)c_3+32c_5.

For the second case pick an unordered disjoint pair of triples A,B. Its total orientation weight is 4(4I_A−1)(4I_B−1), with I the indicator of a directed triangle. Summing gives 64 a_33−16 C(n−3,3)c_3+40 C(n,6), since any six-set has ten partitions into two triples. Contracting the chosen paths accounts for (n−4)!. The resulting law is:

    (n−4)! [ 16 C(n,5) + 40 C(n,6)
             −16 (C(n−3,2)+C(n−3,3)) c_3
             +32 c_5 +64 a_33 ].

At seven the raw coefficient is 3696−960c_3+192c_5+384a_33. With the archive convention W_archive(r)=2^−(n−1) W_T(2r), the coefficient is 231−60c_3+12c_5+24a_33, recovering the reported result. At Paley(11), c_3=55 and [coefficient r^6]=13,305,600 from the independent subset calculation; the formula therefore constrains c_5+2a_33 to 1584, not the two quantities separately. Direct enumeration independently gives c_5=594 and a_33=495, reproducing the coefficient. The named triple-pair compartment, like the terminal-block distinction in the reflection-fixed word count, must be kept until the last specialization.
