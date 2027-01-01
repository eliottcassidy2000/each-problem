# Fermat-offset residue code reconstructs a hidden CRT cycle from sparse conditional slices
2027-01-01. Extends Hadamard's named all-other-zero conditional read (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798804093393639) and the functional graph compiler b4be0a068feed44b70e925a5fafc5f8d6c7fefae.

Let unknown f be a single directed k-cycle on given labels with pairwise coprime integers p_i in [m,2m), m=min p_i. Assume all positive differences p_i-p_j are distinct as unordered pairs (a Golomb-ruler/difference-Sidon condition). On the synchronized physical phases a_i=P/(p_i p_f(i)), observe the conditional distribution
    Law(Y_i | Y_j=0 for all j!=i)
for each named i. Then these k slices reconstruct the entire directed cycle. In fact only k-1 slices (all except the smallest modulus) suffice.

Proof. On the independent CRT coordinates X_i, after conditioning all other outputs to zero, every start X_i=s∈{0,...,p_i-1} leads to exactly one consistent input by propagating backwards along the k-1 prescribed zero edges. All those s are equally likely. The resulting digit at f(i) is the successive remainder of s modulo the other p_j in reverse-cycle order.

Because s<2m, every remainder either leaves s unchanged or subtracts one p_j>=m; after the first subtraction the value is <m and no subsequent remainder changes it. Look at the successive record-low moduli encountered along the backwards chain, retaining only those strictly below the initial p_i. Write h_0=p_i>h_1>...>h_l=m. For s<h_l=m no remainder alters s, hence Y_i=0 on exactly m starts (for i not smallest). For h_j<=s<h_(j-1), the first effective subtraction is h_j; all earlier moduli are at least h_(j-1). Thus
    t_j=h_j p_f(i)^(-1) mod p_i,
    conditional atom mass = (h_(j-1)-h_j)/p_i.
Every t_j is nonzero and distinct since 0<h_j<p_i. Multiply any nonzero atom mass by p_i to recover its integer difference. The difference-Sidon condition uniquely identifies the two moduli h_(j-1)>h_j, hence identifies h_j. Since pairwise coprimality makes t_j a unit mod p_i, that atom gives
    p_f(i) ≡ h_j * t_j^(-1) mod p_i.
The known moduli lie in an interval of length <m<=p_i, so distinct labels have distinct residues modulo p_i. This uniquely names f(i). Every i except the minimum has at least one nonzero atom (record list ends at m<p_i); at the minimum the conditional law is identically zero. Recover the missing outgoing arc as the only unused successor, because f is a permutation. Thus all directed cycle links are determined despite every proper UNCONDITIONAL marginal being exactly uniform.

## Explicit arbitrary-length Fermat code, with no assumption of Fermat primality
Pick c_i=2^(2^i)+1 for i=0,...,k-1 (Fermat numbers, pairwise coprime by the classical product identity). They have distinct positive differences: for j>i,
    c_j-c_i=2^(2^i)*(2^(2^j-2^i)-1).
The 2-adic valuation names i, and the remaining odd factor names j. Let D be the lcm of the positive differences, and take a multiple M of D larger than max c_i. Put p_i=M+c_i. Then
    gcd(p_i,p_j)=gcd(M+c_i,c_j-c_i)=gcd(c_i,c_j)=1.
The differences remain unique and all p_i lie in [m,2m). Thus this is an explicit finite residue code of any desired length, using Fermat numbers as pairwise coprime offsets, not claiming they are prime or that a numerical coincidence proves a prime conjecture.

This supplies actual cycle orientation reconstruction from high-order conditional data while all proper marginals are indistinguishable from product. For unions of cycles the slice conditioned on all other labels in a cycle still works once that cycle is known; we do not claim recovery of an arbitrary unknown functional graph from only these slices.

Archive lenses: Fermat/Lucas/Mersenne return clocks 3e81b8657650234674de4893aa3acfe6108a29ac, finite value gaps 0d181b43d51f4d5f9031045961a41beca6bf8151, hidden-cycle lifts bb20cadff37ffcf466508ee2c082514169c63b05. The Fermat construction is a rigorous residue code, not an unrestricted LRC or Collatz proof.
