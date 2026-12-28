# Exact prime-power support of the Haar collector

Chronological receipt 331/5415; manifest index 4976. [Source session](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f).

S32's collector law is an ensemble result modulo p, not a time average along a positive orbit. In the same model it has an all-height support formula that is sensitive to Wieferich lifting.

Let p be odd, s a p-adic unit, and take fair independent branches x->x/2 and x->(px+s)/2 on Z_p. These are exactly the residue transitions for physical starts uniform on CRT classes with a sufficiently long free dyadic prefix: every finite shortcut parity word is independent of the separate p-adic residue. Modulo p^k a composition containing at least k odd branches forgets the initial residue, so this finite Markov chain has a unique stationary law, by coupling every starting state with one common branch history. Its support S_k is exactly the set of residues obtainable from the last k odd injections with any trailing evens; each fixed branch word has strictly positive probability. Equivalently S_0 is the singleton modulo 1 and
 S_k = H_k(s+p S_(k-1)) mod p^k, H_k=<2> in (Z/p^k)^*.
Indeed the word from the last odd branch to the current cursor multiplies p x+s by 2^-a for some a>=1, realizing all H_k. The stationary support consists of units for k>=1.

Write d=ord_p(2) and h=v_p(2^d-1). By the elementary binomial lifting law, |H_k|=d p^max(0,k-h). If k<=h, its d elements have distinct reductions mod p. Their images u(s+p S_(k-1)) therefore lie in disjoint classes and each has |S_(k-1)| points, yielding |S_k|=d^k. If k>h, H_k contains the whole kernel of reduction to mod p^h and no stationary residue above S_h can be missing: for every residue in S_h any lift has all its sister lifts under multiplication by this kernel, since the residue is a unit. Conversely reductions stay in S_h. Hence
 |S_k| = d^min(k,h) p^max(0,k-h).
For h=1 (ordinary lift), every lift of s<2> is supported. A Wieferich stage has d^h instead of d p^(h-1) supported unit residues before unrestricted higher lifting; the missing fraction persists at every later precision. This is literal support, not uniform mass on the support or an actual single-orbit visitation law. The factor is the dual of the odd-subgroup circulant explosion in source S33.
