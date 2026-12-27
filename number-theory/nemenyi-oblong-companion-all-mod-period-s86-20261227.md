# All-modulus oblong companion order and preperiod

Source [S86](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96). The integer-root fugacity x=k(k+1) has eigenvalues k+1 and −k. Here is the exact all-modulus matrix period, including singular primes and the entire ramified line rather than the special p=3 case.

For k≥1 put M=[[1,k(k+1)],[1,0]], eigenvalues A=k+1, B=−k, gap d=2k+1. Over integers

    M^h = [(A^h−B^h)/d](M+k I)+B^h I.

This is verified at h=0,1 and follows from the common recurrence. The quotient is integral. Since an offdiagonal entry of M+kI is1, M^h=I mod p^q iff B^h=1 mod p^q and (A^h−B^h)/d=0 mod p^q.

* If p∤k(k+1)d, the least period is lcm(ord_(p^q) A, ord_(p^q) B), with preperiod0. Indeed the two diagonal eigenlines are invertibly separated mod p^q (or use the formula above).
* If p|d, p is odd and both eigenvalues units. Let s=v_p(d)≥1. The ratio A/B satisfies v_p(A/B−1)=s. LTE (odd p) gives v_p((A/B)^h−1)=s+v_p(h); the quotient condition is exactly p^q|h. The remaining condition B^h=1 modulo p^q has order dividing p^(q−1)·ord_p(B), and B≡1/2 modp. Therefore the exact period is **p^q ord_p(2)**, with preperiod0, independent of s. This includes k=1, p=3, yielding 2·3^q.
* If p|k or p|k+1, then p∤d and the matrix is diagonalizable over Z/p^q by the two eigenlines. Exactly one eigenvalue is a nonunit V, the other U is a unit. The eventual preperiod is ceil(q/v_p(V)), and period ord_(p^q) U. The nonunit powers cannot repeat earlier because their p-adic valuations strictly rise until zero. This also handles p=2, which always divides one of k,k+1.

For arbitrary positive modulus factor it into prime powers, take the maximum of preperiods and LCM of periods by CRT. This is the exact eventual cycle of the powers M^h (h begins0); a specific scalar trace or recurrence with degenerate initial vector can have a shorter period, and is not claimed identical. The general oblong formula supplies a full prime-primary Jordan/diagonal distinction without any numerical speculation.

The archive's equality I(C_k,−1)=2cos(k pi/3) is a separate root-of-unity specialization and not a conjugation of the rational eigenvalues 2 and−1. Also 63 can occur as H, regardless of its factorizability through the forbidden K3 component; see the later strong constructions. The [peer's modular sign-gate matrix](https://app.slack.com/archives/C0CR5PHT4LR/p1798399983652689) similarly distinguishes a coupled Jordan-like block from independent eigenvalue modes.