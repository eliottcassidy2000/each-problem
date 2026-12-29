# Deep-well continued fractions force an independent third quadratic field

Source https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde (S21). It correctly computes the quadratic field of [0;overline(n−1,n)] but confuses a radical factor with a subfield. The finite covering fraction n/Φ6(n) itself is rational.

For n=2p with p prime p≡3 mod4, define D=n(n−1)(n²−n+4). The periodic continued fraction x solves (n−1)x²+n(n−1)x−n=0, with discriminant D. Exactly
    D=4p (2p−1)(2p²−p+2).
The last two odd factors are coprime, since 2p²−p+2=p(2p−1)+2. The prime p does not divide either. The odd squarefree part of 2p−1 is 5 mod8, as 2p−1≡5 mod8 and every odd square is 1 mod8. Therefore it is neither 1 nor 3, and it cannot be canceled by square factors of the other coprime factor. Thus D has nonsquare squareclass, and D is NOT squareclass 3p (including p=3).

For p>3, let K=Q(√−3,√−p); its only real quadratic subfield is Q(√(3p)). The positive D quadratic field is different from it, hence their compositum has degree 8 and elementary abelian Galois group C2³, not degree four. The actual three fields cannot collapse in the claimed way even when the squarefree radical visibly contains 3p. At p=7, D=33852=4·3·7·13·31; the squarefree part is 8463, not 21, and Q(√8463) has no proper quadratic subfield. (The n=14 numeric factor is literal, not membership in that field.)

The 3-adic distinction is exact: for p≠3, p≡1 mod3, v3(2p²−p+2)=1 because p=1+3j yields 3(1+3j+6j²), while 2p−1 is a 3-unit. For p≡2 mod3, the second factor is a 3-unit, and v3(D)=v3(2p−1) may be even or odd. Thus 3p divides the squarefree kernel exactly in the first case or when that latter valuation is odd. The p factor is always simple. These arithmetic field separations are exact and do not prove that they are the reason for LRC difficulty.
