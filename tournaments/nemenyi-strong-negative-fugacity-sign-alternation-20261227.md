# The negative-fugacity sign conjecture is false even among strong boards

Source: [Opus S71d](https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f), which asks whether I(-1)<0 for all tournaments beyond n=8. Transitive chains trivially contradict the unrestricted wording, but the strong version is also false. In exact enumeration every strong tournament of sizes 4 through 8 has negative I(-1) (1,6,35,353,6008 classes); this small-order behavior cannot persist.

Let I_T(x)=Σ_C x^|C| over disjoint packs of directed odd simple cycles. For a fair random labelled tournament, each prescribed pack using v vertices occurs with probability 2^(−v), since arcs are distinct. The exponential formula for labelled singleton sites and disjoint oriented cycles gives
Σ_{n≥0} E I_T(x) z^n/n! = exp(z+x Σ_{j≥3 odd} z^j/(j2^j))
= exp((1−x/2)z)((1+z/2)/(1−z/2))^(x/2).
This is an exact formal expectation, not an assumption of independence for overlapping cycles.

For x=−a with fixed 0<a≤2 substitute z=−2w. The resulting series is
e^(−(2+a)w)(1+w)^(a/2)(1−w)^(−a/2).
Its coefficient of w^n is asymptotic to e^(−(2+a))2^(a/2) n^(a/2−1)/Γ(a/2). An elementary coefficient convolution suffices: the first two factors have absolutely summable Taylor coefficients O(j^(−1−a/2)) (or exponential times a finite polynomial at a=2). The last factor has positive coefficients asymptotic to n^(a/2−1)/Γ(a/2). For j≤n/2 dominated summation gives the first factor at 1; for j>n/2 the absolute tail is O(1/n), negligible relative to n^(a/2−1). Consequently
E I_T(−a) ~ (−1)^n n! 2^(−n) e^(−(2+a))2^(a/2) n^(a/2−1)/Γ(a/2).
In particular the expected sign eventually alternates with parity, despite the small negative census.

This alternation occurs in the strong sector itself. For a≤2, |I_T(−a)|≤I_T(2)=H(T). Under Hamilton size bias plant a uniformly chosen ordering. If the tournament is not strong, there is a nontrivial initial interval of that path whose cross arcs are all outward: a Hamilton path traverses strong components in their forced condensation order. For each split of size j and n−j, one cross edge is planted and all j(n−j)−1 others must agree. Hence the probability is ≤Σ_{j=1}^{n−1}2^(1−j(n−j))≤(n−1)2^(2−n). Therefore the absolute nonstrong contribution to the expected I is ≤(EH)(n−1)2^(2−n), exponentially smaller than the asymptotic main term. This proves positive I(−a) on some strong tournament at EVERY sufficiently large even order, and negative on some strong tournament at EVERY sufficiently large odd order. It does not give typical signs or exact first positive order.

An explicit expectation certificate already yields a strong positive instance at n=108, without enumerating the orientation cube. At a=1 let b_n=n![t^n] e^(3t)√((1−t)/(1+t))=2^n E I_T(−1). Logarithmic differentiation gives
b_(n+1)=2b_n+n(n−1)b_(n−1)−3n(n−1)b_(n−2), b_0=1,b_1=2,b_2=4.
Exact integer recurrence gives b_108=58969624789747038347012831294468733385346871228424830531880261930460368310912156460292398962038095187459660401988257283079085616757222402419682800743743283311127212064768. Direct integer comparison b_108·2^105>107·108! bounds the entire nonstrong contribution strictly below the positive expectation. This is an existence certificate at 108, not an explicit 108-site mask or a claim of minimality.

Finally the same archive's interpolation determinant ab(b−a) is minimized at (1,2), not (2,3), if all positive integers are allowed. For degree d with known constant coefficient, the general optimal integer-node determinant is ∏_{j=1}^d j!, attained at consecutive nonzero nodes with 0 inserted anywhere in the consecutive bank; this follows from the Vandermonde gaps including node 0. At nodes 1,...,d the integral evaluation matrix after subtracting the constant has Smith factors 1!,2!,...,d!, by the unit triangular change to falling factorials and unit triangular binomial sampling matrix. Restricting to nodes≥2 makes (2,3) optimal in degree two. This interpolation statement is formal and separate from the strong sign existence proof.