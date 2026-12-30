# Exact threshold five: the heptagon's exit switches to the negative 5–7 cycle

S denotes the positive odd Collatz return. Take k≥1, q positive odd, J=7k, x=2·2048^k q−17, D=q3^J, y=S^J(x)=2D−17, e=v₂(3y+1), w=S(y). The [negative-cycle lift](https://github.com/eliottcassidy2000/proven-conjectures/commit/96f1ebd11cdc2c0b9493afd88a874b796886c08d) gives the asserted y. The [low exits](https://github.com/eliottcassidy2000/each-problem/commit/0d7207cee3b8d967e5a287cb40ffdbd507696743) and [a sufficient e≥11 splice](https://github.com/eliottcassidy2000/each-problem/commit/2dd1db32c7dc9be9e2480e3ff1f8897b4db36fc5) left a gap. This closes it, without saying that every positive orbit descends.

## One switch for every e≥5

Use inverse odd returns P_a(z)=(2^a z−1)/3. The first three exponents **backwards** from w are e−4,1,4. The successive values are exactly

    v=(D−11)/8,     (q3^(J−1)−5)/4,     4q3^(J−2)−7.

Indeed w=(3D−25)/2^(e−1); the powers of 3 in D make each division by three exact and each result is odd. Now follow inverse exponents 1,2,1,2,… for another J−2 steps. The negative magnitude alternates 7,5,7,… . At total depth J+1 the rival is

    z=4q·2^floor(3(J−2)/2) − h,  h=7 if J even, 5 if J odd.

It is positive, and z+h=(x+17)2^(−ceil(k/2)−2), hence z<x. Its last edge into w differs from the main one. This works at every k and every e≥5. In particular every protected prefix with such an exit acquires a smaller visitor at its very next odd site. Among odd q the condition is one class out of eight, since q3^(J+1)≡25 mod16.

## Exact depth profile inside this branch

At m further inverse steps from v, 0≤m≤J, the smallest positive odd ancestor is

    2^B q3^(J−m)/8 − h,

with (B,h)=(0,11/8),(1,5/4),(3,2),(5,3) for m=0,1,2,3. For m≥4 the unique minimum is the displayed switch followed by the negative pair:

    B=5+floor(3(m−2)/2),     h=7 if m even, 5 if m odd.

Proof. Track the inverse magnitude starting at 11/8 by u↦(2^a u+1)/3. Through m≤J a legal word is equivalent to not introducing a factor 3 into the reduced denominator, since the lifted term contains 3^(J−m). At depth one a must be odd. At depth two the minimum is (1,2) giving 2; the other smallest possibilities (3,1) and (1,4) give 3 and 7. Indeed after first letter 1 the second must be even; after 3 it must be odd. In either coordinate increasing the exponent increases the rational magnitude. For fixed two positions the ratio u/2^B equals (11/8+2^(−a₁)+3·2^(−B))/9, maximized at (1,2). Therefore 2^B/u≥4 at depth two, and all magnitudes there are integers. At depth three (1,2,2) gives 3 at B=5; this is the unique minimum exponent (the alternative depth-two sum 4 gives a terminal multiple of three).

From depth three on, magnitudes are odd. The value 3 is a leaf. From u=2 the only possible next values are 3 or ≥11; from u≥5 the next is ≥5. Thus on any path reaching m≥4 all magnitudes from the third on are ≥5. At each further step the ratio 2^B/u multiplies by 3−1/u_new. Two consecutive factors multiply to at least 8 since 5 cannot repeat. Therefore for m=2+2t+i, i=0 or 1, m≥4,

    2^B ≥ 4·5·8^t·(14/5)^i.

Round up to a power of two: this is 32·8^t or 64·8^t. The stated word attains it. Equality forces final u≤8 or ≤40/7 respectively, thus 5 or 7. Tracing back under the deterministic negative odd map forces the cycle from depth three; at depth two, a transition to 5 or 7 from an even integer would require a positive power of 2 dividing 14 or 20 with even quotient. The only such quotient is 10 (20/2), which cannot be a depth-two value: for B≥4 the numerator 11·2^(B−3)+2^a₂+3 is odd, and for B=3 the value is 2. Thus the depth-two value must be a cycle member. Directly the only option is (1,4) giving 7: for first exponent 1 the second is even, for 3 the possible values are 3,11,…, and higher first exponents give ≥11.

Minimum exponent really is minimum height. For all m≤J the subtracted magnitude is at most (2^B/3^m)(11/8+(3/2)^m−1) by summing the inverse constants. Relative to the leading term its fraction is at most (3+8(3/2)^J)/3^J < 1/2 for J≥7. One more exponent therefore strictly increases the positive result, even after offsets.

## First arrival for e=5 or 6

The first smaller visit to w, allowing depth zero, is the smallest d for which the following list gives a value <x:

- d=0: w;
- d=1: (y−1)/4 and v;
- d=m+1: the branch minimum above, 1≤m≤J.

Indeed the other possible first exponents ≥e give the old lifted tree from 2^(e−1)w, by replacing the first exponent a with a−e+1. The [low-exit proof](https://github.com/eliottcassidy2000/each-problem/commit/0d7207cee3b8d967e5a287cb40ffdbd507696743) applies to that part unchanged through depth J+1. The exponent e−2 gives the dead tip (y−1)/4 divisible by three. The list is exhaustive because it already succeeds by J+1. Thus as k grows the first depth is

    log(2187/2048)/log(3/√8) · k + O(1) = 1.11505… k + O(1),

uniformly in q, by comparing the branch formula with x. This is much earlier than 7k+1. For e>6 the branch still works but others may do better.

## All incoming times, then a first exit

One can combine [joint prefix pruning](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7) with the [late-arrival image argument](https://github.com/eliottcassidy2000/each-problem/commit/7df5171d34e285f0c2b246464b895a78c8542e22). Put k=3b, X=2^(33b+1)q. For Q≤q<2Q in any fixed odd dyadic class (fixed modulus, residue may vary with b), 1≤b≤(log₂ Q)/3200, more than 1/8 of that class for sufficiently large Q have no smaller visitor **at any incoming time** to any of the three original segments from X−1,X−5,X−17 through their respective endpoints. Here a segment denotes odd sites and the intervening shortcut sites. Taking the class q3^(21b+1)≡25 mod16 ensures that the very next odd site on the 17 rail has a smaller visitor by the switch. It says nothing about later descent of the visitor.

Indeed the joint theorem handles the first H=floor(log₃(Q)/σ) extra odd returns in each direction, with an absolute positive margin above 1/8. A missing visitor therefore takes at least L=floor(.64 log₂ Q)<H shortcut steps to reach the marked endpoint. Both source and target are ≤Y=4Q·3^(33b). The shortcut map T sends [1,Y] in L steps to a set of size O(Y·2^(−L/36)+2^L): words with ≤.6L odds give endpoints ≤Y(3^.6/2)^L+(3/2)^L; the others occupy ≤2^(H₂(.6)L) residue classes mod 2^L, and H₂(.6)<35/36. Late targets inside [1,Y] number at most L+1 times that image size, since they are in the image or among the final L sites before the next image visit following their last one. This is o(Q) because 33 log₂(3)/3200 < .64/36. Each endpoint map in q is injective. An earlier contact extends to the endpoint and an even visitor reaching the odd endpoint can be replaced by its odd part.

## Direct path checks (4,928)

~~~python
def S(x):
 n=3*x+1;return n//(n&-n)
def test():
 tests=0
 for k in range(1,23):
  J=7*k
  for a in range(5,13):
   for l in range(4):
    q=(25+2**(a-1))*pow(3,-J-1,2**a)%2**a+l*2**a
    x=(q<<(11*k+1))-17; y=2*q*3**J-17; w=S(y); v=(y-5)//16
    assert S(v)==w
    for m in list(range(5))+[J-1,J]:
     b,h=[(0,11/8),(1,5/4),(3,2),(5,3)][m] if m<4 else (5+3*(m-2)//2,5 if m%2 else 7)
     u=((q*3**(J-m)<<b)-int(h*8))//8
     if m==J:assert u<x
     for i in range(m):u=S(u)
     assert u==v
     tests+=1
 print(tests)
test()
~~~
