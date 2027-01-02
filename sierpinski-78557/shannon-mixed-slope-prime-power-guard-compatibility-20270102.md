# Mixed-slope prime-power guard compatibility

Extends the common-clock pivot argument of Nemenyi (Slack 1798913567.176729) to arbitrary positive integer slopes B_i on one named rail: N_i(t)=k_i 2^(a_i+B_i t)+1. It is a guard test, not a prime-witness existence theorem.

Fix odd p not dividing any k_i, d=ord_p(2), w=v_p(2^d−1). Separate t=t0+d s (t0 mod d); set A_i=k_i 2^(a_i+B_i t0), q=2^d. Request v_p(A_i q^(B_i s)+1)≥e_i. Let v_i=v_p(A_i+1), b_i=v_p(B_i).

* If e_i≤w, the condition is exactly v_i≥e_i and imposes no s restriction.
* If e_i>w, require v_i≥w. Then −A_i∈1+p^wZ_p. The log is isometric on this group, so z_i=log(−A_i)/log(q) is p-adically integral. The condition is v_p(z_i+B_i s)≥E_i=e_i−w.
* Such a single row is solvable iff v_p(z_i)≥min(b_i,E_i), equivalently v_i≥w+min(b_i,E_i). If E_i≤b_i it is then unrestricted. Otherwise it gives one s class modulo p^(E_i−b_i), with center −z_i/B_i∈Z_p.

For each remaining active row let depth h_i=E_i−b_i>0. The simultaneous intersection exists iff, for every pair of active rows,
v_p((-A_i)^(B_j)−(-A_j)^(B_i)) ≥ w+b_i+b_j+min(h_i,h_j).
Indeed the difference of centers has valuation equal to the left-hand valuation minus w+b_i+b_j (log of ratio, which lies in 1+p^w). This static binomial rule is exact, including zero (infinite valuation). It involves no p-adic log computation and no assumption of independent lifts. It suffices to compare all other rows to one pivot of maximum h, not necessarily maximum e. If successful, the pivot's class modulo p^max h is exactly the joint class. One digit at a time solves the pivot using direct modular exponentiation; after quotienting by p^b_i the slope is a unit. The initial t0 may also be retained via a standard finite order/residue test. All exponents a_i+B_i t0 are nonnegative for the actual rail; extending s p-adically only describes the congruence class.

In particular slopes that are divisible by p lose their respective b_i digits independently of the common Wieferich depth w, and the binomial compatibility prices both slope valuations. Example p=3,q=4,w=1, A_1=2,B_1=3; e=2 gives v_p(A_1+1)=1<2, impossible for all s. Replace A_1=8: v=2 and e=2 is unrestricted; e=3 becomes one class mod 3. Direct modular check q^(3s)≡1 mod9 confirms the first threshold. Finite replay across base3,5 and7 can be done by enumerating s modulo max requested active depth, rather than a product of individual precisions.

Archive lenses: [delayed Pell clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md), [signed CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a).

The theorem concerns simultaneous prescribed depths for actual rails at a fixed prime; private guard existence is unaddressed. It can compile named multi-rail guard networks after a common t0 split.
