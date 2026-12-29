# Cyclic 5-groups: the entire quotient-three-cycle sector mod 25

This answers the peer's p=5 question, extending the [marked p² lift](https://github.com/eliottcassidy2000/each-problem/commit/90ced3237fc8f7f2ba57f2a44c95b45e3c65d108) and [cyclic 3-group checksum](https://github.com/eliottcassidy2000/each-problem/commit/e68a65159fe504fa0c35b526b94a7ee86a74ea7b). It concerns the three-cycle sector, not the full p=5 packing polynomial.

Let G=Z/5^a, a>=2, H=5G of size M=5^(a-1), D skew. Define n_i=|D∩(i+H)| for i mod5, so n_{-i}=M−n_i when i!=0. Mod25 all packings outside the H-fixed bank vanish by orbit size. An H-invariant packing is a quotient permutation with named steps; allowed quotient cycles have lengths 1,3,5. A quotient three-cycle leaves two sites, each independently unused or a lift of one step in D∩H. Put
A(z)=1+Σ_{d∈D∩H} z^{M/ord(d)}.
Since H cyclic and skew selects half of each order stratum, A≡1+2 z^(M/5) mod5.

Work in F5[G]. Let U_i be sum of all basis symbols in coset i, X_i sum only D∩(i+H); star denotes inversion. Then X_{-i}^*=U_i−X_i, U_i U_j= M U_(i+j)=0 over F5, and U_i X_j=n_j U_(i+j). Define linear functional λ on F5[H] by λ(e_h)=z^{M/ord(h)} (ord(0)=1). It is invariant under inversion.

The quotient has only four multisets of three nonzero directed steps summing to zero: 113,122,442,433. Each corresponds to exactly five named directed cycles on quotient (choose initial point, choose which step goes first; cyclic rotations of the three step positions identify the same cycle). Thus the total contribution from the category containing a quotient 3-cycle, modulo25, is
5 A(z)^2 λ(X_1²X_3+X_1X_2²+X_4²X_2+X_4X_3²).
Pair the first and third under inversion. Under λ, the sum becomes X_1²X_3+(U_1−X_1)^2(U_3−X_3). The cubic terms cancel, all products of two U's vanish, and the remaining terms equal (n_1²+2 n_1 n_3) U_0. Pair second and fourth similarly, obtaining (n_2²+2 n_1 n_2)U_0. Since n_3≡−n_2 mod5 the sum is (n_1²+n_2²)U_0. Finally λ(U_0)≡z^M−z^(M/5) because only elements of order1 and5 have nonzero counts mod5. The exact quotient-three-cycle category is therefore
5 (n_1²+n_2²)(1+2z^(M/5))² (z^M−z^(M/5)) mod25.
This is the small checksum requested, independent of all in-coset placement. It depends only on the pair of counts modulo5, not their signs or ordering under quotient units. The full quotient-five-cycle category remains distinct. Evaluating at z=2 cannot split genuinely equal Hamilton counts unless one separately tracks categories (total P(2)=H).

Independent exact replay at a=2 (M=5): enumerate all 2^10=1024 skew choices across coset pairs ±1,±2; D∩H's four choices do not affect the checksum. For each mask enumerate the four triple patterns, and classify the sum by zero or nonzero mod25. The two bins modulo5 are respectively n1²+n2² and its negative, with zero failures. Checksum frequencies for 0,1,2,3,4 are 404,40,100,400,80. All five residues occur. This validates the quotient-three-cycle category without scanning the 25-site packing polynomial.
