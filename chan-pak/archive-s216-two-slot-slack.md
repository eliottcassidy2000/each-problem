# The two-slot excess decomposes over strong components

Source: [math Session 216](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/README.md), particularly its eleven rooted contexts with counts 36 Q_U(2)+d H(U), d=−7,−5,…,13. Here the two-slot excess makes separation of their centers explicit.

For a tournament U on n vertices let E(U) count ordered spanning covers (P,R) by two nonempty directed paths such that the terminal vertex of P does not beat the initial vertex of R. Then
Q_U(2)=(n+1)H(U)+E(U).
The valid concatenations, including empty slots, are exactly a Hamilton path together with one of its n+1 cuts. This defines the excess without subtraction in enumeration.

For a nonempty ordinal sum U=A=>B on a+b vertices, H and Q(2) each multiply: both slots restrict to each factor and concatenate back independently. Writing h_A=H(A) and h_B=H(B) gives the positive excess formula
E(U)=ab h_A h_B +(a+1)h_A E(B)+(b+1)h_B E(A)+E(A)E(B).
The ab term has a physical interpretation: both slots are formed by concatenating the two parts of cuts internal to spanning paths of the factors, with the 'cut at the end' as a choice and excluding 'cut at the beginning' in A, and with the 'cut at the beginning' as a choice and excluding 'cut at the end' in B. Equivalently, among the (a+1)(b+1) pairs of cuts, exactly a+b+1 give a valid global cut, and all ab others have both terminal(P) in B and initial(R) in A.

**Consequence for the eleven contexts.** At fixed seed count h and size n, their entire menu is contained in
[ (36(n+1)−7)h+36E(U), (36(n+1)+13)h+36E(U) ];
the step within the menu is 2h. Two seeds of the same size and count with |E(U)−E(U')|>5h/9 have strictly disjoint intervals, regardless of which contexts are chosen. More generally, for strong components of orders n_i, Q_U(2)/H(U)≥∏(n_i+1), so transitive padding by t singleton components doubles this ratio t times while preserving H. This explains why equal scalar counts are not interchangeable across this compiler. The test is for disjoint menus, not an interlacing or coverage theorem.
