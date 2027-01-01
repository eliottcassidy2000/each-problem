# S111c transfer: normalized correction has a unique worst order n=10

Full actual [S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0) file and commit read. It notes the first two normalized discrepancies 1/5040,1/3780 with ratio 4/3. The corrected shell from [transfer 611](https://github.com/eliottcassidy2000/each-problem/commit/299514040d0c4980bee41e00339a189005b3594d) gives a sharp global answer: the old surrogate's normalized squared-energy overstatement is maximal uniquely at n=10, with exact value 992/10! = 31/113400. This is a sharp finite threshold, not an extremum of Hamilton counts.

Let E(n)=sum_{k>=1,2k<n} [2g^k-B(g,k)]/(n)_(2k), g=n-2k, B(g,k)=sum_r 2^r binom(g,r)binom(k-1,r-1). Direct BigInt evaluation of the numerator n! E(n) yields at n=8,9,10,11,12 respectively 8,96,992,10176,108568. At n<=7 it vanishes by shell identity. The displayed values are exact from the finite formula (or the following reproducible pseudocode):
    for n=8..12:
      D=0
      for k=1..floor((n-1)/2):
        g=n-2*k
        B=sum(2^r*C(g,r)*C(k-1,r-1),r=1..min(g,k))
        D+=g!*(2*g^k-B)
      print D,n!
Direct cross multiplication shows the unique maximum of these five ratios is n=10.

To close ALL larger n, the k=3 term is A(n)=2(n-7)(n-6)/(3(n)_(5)). For n>=8 its consecutive ratio is (n-5)(n-4)/((n-7)(n+1)), equal to 1 at n=9 and strictly below 1 for n>9. The paired-factor tail of transfer 611 gives E(n)<=A(n)+2/[n^4(1-1/n)]. Both terms decrease for n>=13, so everywhere there E(n) <= A(13)+2/(13^3*12) < 31/113400, by exact fractions A(13)=2*6*7/(3*13*12*11*10*9). This proves uniqueness globally without an infinite enumeration.

More generally each positive r-term in the Stirling deficit contributes a constant in k,r times g! binom(g,r)/(g+2k)!. Its ratio as g rises by 1 is (g+1)^2/[(g+1-r)(g+2k+1)], hence it decreases once (2k-r)(g+1)>=2kr. In particular each fixed shell decreases once n>=4k-1. Thus beyond its finite onset a shell's decay is controlled by named support count, not a universal cyclotomic ratio. The global maximum is not at n=8 or 9 and the 4/3 transition cannot be extrapolated. No deterministic high-degree t=1 bound is established.
