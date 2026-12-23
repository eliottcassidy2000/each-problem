# One composite FUS-defect read recovers the entire named exponent assignment

Source: [S84 guarded unification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/README.md). The source proves a scalar defect with arbitrary named existing-prime promotions distinguishes every integer; this note gives a single additional scalar read from the existing (rad,tau) state, allowing a specified composite multiplier (equivalently a fixed finite word of existing-prime promotions but observing only its endpoint).

Suppose rad(N)=p_1...p_r in a fixed known prime order and tau(N)=T. Write a_i=v_(p_i)(N)+1>=2, so product a_i=T. Define B=2^r T+1, and multiplier M=product p_i^(B^i), i=1,...,r. Then the single defect read delta(NM) determines N completely. Indeed NM is nonsquarefree and has the same radical, so the read gives the exact divisor count
```
tau(NM)=delta(NM)+2^r+r+1=product_(i=1)^r (a_i+B^i).
```
Define integer polynomial P(X)=product (a_i+X^i). Its degree D=r(r+1)/2, leading coefficient one, and all coefficients are nonnegative integers less than B: each is a sum over at most 2^r subsets, each product <=T. Thus the ordinary base-B representation of the read gives every coefficient of P, with no carries.

For i=1,...,r, the coefficient of X^(D-i) equals a_i plus a known sum of products of a_j with j<i: the possible excluded index subsets sum to i, either singleton {i}, or a subset of smaller indices. Recover a_i recursively by subtraction. All named exponents are then a_i-1. This is not factoring a large integer and does not require the distinct subset-sum indices of binary powers. It compresses r named promotion reads into one potentially very tall read, with maximum exponent B^r rather than B^(2^(r-1)). The bit size and operation length remain enormous; a word of individual promotions is not a single elementary arithmetic operation. If r=1, the original tau already determines the exponent, so this scheme is redundant; if some exponent assignment is ambiguous, zero additional reads cannot distinguish it.

A sharper base may use ceil(T (3/2)^r)+1, since sum of all coefficients = product(1+a_i)<=T(3/2)^r. The stated integer base avoids rational rounding and suffices.

Example: inherited collision 972=2²3⁵ and 288=2⁵3², T=18,r=2. P(X) for a=(3,6) is X³+3X²+6X+18; for (6,3) it is X³+6X²+3X+18. B=73 and the single promotion word decodes the two distinct assignments directly.

Links: the S84 FUS frontier's p³,p²qr balance and equality p²|p²q; S83's base-seven 1001->343 divisor carry; S77's factorial filtered evaluation. They mark different reconstruction tariffs. This current observer literally prices one scalar read by greater height, in the spirit of affine divisor-board and aliquot-ray recovery. It does not imply efficient exponent recovery without rad and tau or settle an aliquot convergence conjecture.
