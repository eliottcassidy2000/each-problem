# Sharp modulus ceiling for blind-return clocks

Source: [signed modular blind probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_signed_modular_blind_probes_20261202/README.md). Transfer 648/7425, base 1881.

For an odd m>=3 and a length ell>=1 word with a odd bits, write the affine map (3^a r+epsilon c)/2^ell. Return from the blind residue r=-epsilon/2 is exactly m | N, N=2c+2^ell-3^a. The source bounded |N|<2*3^ell. The sharp upper bound is instead 0<N<=3^ell-2^ell. For every ell>=2 the odd modulus m=3^ell-2^ell has shortest blind-return length exactly ell. Thus the uniform bound is attained at every length >=2, not only isolated small moduli.

Proof. The intercept c is a weighted sum of powers of 2 at the ordered odd positions, with weights 3^(a-i). Earliest consecutive odds yield c_min=3^a-2^a; latest consecutive odds yield c_max=2^(ell-a)(3^a-2^a). N_min=3^a+2^ell-2^(a+1)>0: for a=0 it is 2^ell-1, for a>=1 use 3^a>=2^a and 2^ell>=2^a with strictness. N_max=(2^(j+1)-1)3^(ell-j)-2^ell where j=ell-a. The inequality 2^(j+1)-1<=3^j holds by induction (equality j=0,1), proving the upper bound. All odds achieve equality. For m=3^ell-2^ell, any smaller length h has N<=3^h-2^h<m and cannot return. The all-odd ell word returns, hence exact. The derived shortest clock is independent of sign. CRT realizes arbitrary finite repetition as parity classes, not necessarily indefinite on a positive seed.

This directly refines the source modular-table seam, with Hadamard's weighted bridge language and Lagrange's actual bounded clock kept distinct from congruence reachability. Examples ell=2,3,4,5 yield m=5,19,65,211. No Collatz proof.
