# Exact 3-adic valuation for every feedback size (S174 extension)

Source [S174 mirrored storage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md), where v3(H)=2M was proved for feedback size 1 and 2 only. Use [S175 positive cyclic kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/obstructions/PROOF.md) to prove it for *every* transitive feedback size r>=1, even if r grows with M.

The two mirrored old modules have the common profile F(u)=f(u)^M with f(u)=u^5+6u^3+2u. For integer u, f(u) is divisible by 3: if u is nonzero mod3, u^4=1 there, and otherwise the factor u suffices. Write q_k=Delta^k F(0), the ordered k-path cover count. Every q_k is divisible by 3^M. Modulo 3 write a_k=q_k/3^M. Then
    a_1=0, a_2=1, a_3=(-1)^M.
Indeed f(0)=0, f(1)=9, f(2)=84, f(3)=411. Dividing the finite differences by 3^M gives exactly these values (and the binomial coefficients 3 in the third difference vanish).

For the transitive r-vertex feedback, c_k=k! S(r,k). Thus c_1=1, c_2=2^r-2, and c_k=0 mod3 for k>=3. Substitute the two identical old profiles into S175's exact positive cyclic kernel and divide by 3^(2M). All diagonal terms 3 a_k^2 c_k vanish mod3; all terms with c_k for k>=3 vanish; terms containing a_1 vanish. The remaining terms are
    H/3^(2M) = a_2^2 c_1 + 2a_3 a_2 c_2 + a_3^2 c_2
              = 1+(2u+u^2)(2^r-2) mod3, u=(-1)^M.
For even M this is 1. For odd M it is 1 when r is odd, 2 when r is even. Hence the quotient is *never* zero mod3:
    v3(H)=2M for all M,r>=1.

This closes an entire unbounded constructor's prime lane, not just fixed-r finite clocks. All H are divisible by 9, independently of the hidden word and the transitive feedback size. The 7 and 21 global exclusions are inherited, not targeted for realization. Cross-links: S155 tangent-bank lifts preserve independent residue digits, S162 marked MRB filters preserve a common analytic singular component, and S173 triangular-clock histogram preserves a modulus-independent output count. Here exact valuation survives unbounded feedback even though its geometric recurrence order grows. Peer Fermat-weight fan construction offers a contrast: prime avoidance by design vs forced prime mass through every old module.
