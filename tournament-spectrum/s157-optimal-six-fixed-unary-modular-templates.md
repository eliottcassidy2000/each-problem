# S157: six fixed unary strong one-apex templates cover all eligible moduli, optimally in the 001 family

Source [S157](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S157.md). Its general universality theorem chooses a template depending on the modulus, while third/NOTE.md gives two fixed 001 templates covering moduli coprime to 7. We close the exceptional prime for a FIXED finite bank, and prove six templates are necessary within the specific 1^l(001)^n0^s family. This is modular universality, not exact spectrum coverage.

For l,s,n>=1 let F_ls(n) denote H of the strong one-apex word 1^l(001)^n0^s. The same prefix recurrence from S157 gives

    F_ls(n)=(A 8^n+28n+c)/49,
    A=(7*2^s-4)(7*2^l-6), c=123-21*2^l-7*2^s.

Indeed begin with B0=2^l-1, H=2; each 001 block maps B->8B+1, H->H+3B+1; final s zeros add (2^s-1)B_n. Summing the geometric progression gives the formula. All words begin 1 end 0, hence strong.

## Seven-adic local law

Set U_k=(8^(7^k)-1)/7^(k+1). Directly U_1=22 mod49, binomial powering gives U_(k+1)=U_k mod49 for k>=1. Consequently for d=7^k,

    (F(n+d)-F(n))/d = (A*8^n*U_k+4)/7,
    (F(n+d)-F(n))/d mod7 = (A*8^n*22+4)/7 mod7.

The latter fraction is integral since A=3 mod7. In evaluating use 8^n=1+7n mod49. Its slope in n modulo7 is A*22=3, so exactly one of the seven input phases has zero derivative. On each regular phase, every higher 7-adic digit of F is selectable uniquely by varying the next n digit.

For n mod7, F is a quadratic polynomial with leading coefficient A/2 mod7=3/2, since 8^n=1+7n+49 binom(n,2) mod343. Its derivative agrees with the displayed slope law: U_k=22 mod49 makes the constant match the quadratic derivative (22=1+3*7). Thus each template has exactly three distinct regular output residues and one critical output residue mod7. At mod49 the regular residues have every lift; the single critical one has exactly one lift. So the image has exactly 22 residues modulo49, for any l,s. This uses the step formula with k=1 to show the singular base phase has just one lift, and periodicity mod49 follows from k=2.

## Fixed bank

Use the following six templates. The last column lists the three regular output residues mod7, obtainable by checking n=0,...,6 (n=0 may be replaced by a positive congruent integer).

    (l,s)   F mod4   A     c     regular 7-residues
    (1,3)      1     416    25    1,2,6
    (2,1)      1     220    25    2,4,5
    (3,1)      1     500   -59    0,2,3
    (1,1)      3      80    67    1,2,6
    (2,2)      3     528    11    1,3,4
    (4,2)      3    2544  -241    0,1,5

Both parity groups cover all seven regular classes jointly. Given M and an eligible r, choose a template with correct mod4 whenever 4|M and desired regular residue mod7 whenever 7|M. For the two-adic factor choose n mod2^(max(e-2,0)) using (28n+c)/49 for n sufficiently large. For any odd p!=7, the linear coefficient 4/7 is a unit; fix n mod ord_p(8) and the usual step ord_p(8)*p^(j-1) changes F by a unit times p^(j-1) mod p^j. For p=7 use the chosen regular phase and the new derivative proof. Order all needed prime coordinates increasingly, extending each arbitrarily to the extra precision required by later p-1 order factors. CRT joins them, and a large positive representative realizes the target. Repeating a common period gives infinitely many actual strong one-apex counts in each eligible class. This does not depend on changing l,s with M.

**Optimality in this family.** For M=196=4*49 there are 49 eligible targets in either fixed mod4 class. Each template has just one mod4 class for all n>=1 and at most 22 mod49 outputs, so at least three templates are required for EACH class. Six is therefore necessary and sufficient within this family, even if singular phases are permitted. This is not a lower bound for other word families or arbitrary finite automata.

Audit: exact modular powering of U_1 through U_4 mod49 and 49 choices l,s=1..7, each of seven input phases, found all six rows by a finite set-cover DP. The all-order proof is separate. Three historical bridges: S154's singular 13 phase needs a second coordinate, S148's Pell plateaus have exceptional stationary births, S146's wheel windows use CRT without assuming prime adjacency. Peer S78 has the full unary two-coordinate register at every odd modulus; here one can discard that flexibility and still realize all modular targets with a fixed six-word menu. Exact integer coverage stays open; any finite bank of these exponential unary families has only O(log X) distinct counts below X.
