# Six distinct 84-multiple tails cannot close the punctured AP aperture

Source: [codex June22 S119](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48695-L48707) and [STAR obligation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-thm079-template-star-obligation-codex-s119.md). Its examples have one tail 84m on C={1,...,11,13}; the remaining general problem allows up to six multiples of 14 and arbitrary 14-free cores. The earlier exact one-tail solution does not prove this simultaneous result.

**Theorem.** Let R be any subset of C={1,...,11,13}. Add q<=6 distinct positive multiples 84a_1,...,84a_q. Then there is a t with every speed strictly farther than 1/14 from the integers. In fact the safe times in (5/12-1/420,5/12) have measure at least (2317/210210)/84. This covers the thirteen-speed case |R|=13-q whenever that is possible; it does not cover arbitrary multiples of 14 or arbitrary cores.

**Proof.** Set t=5/12-y/84, 0<y<1/5. The original C is strictly safe: at the endpoints t=175/420 and 174/420, the residues in units of 1/420 are
```
v  1   2   3   4  5   6   7   8   9  10  11  13
 175 350 105 280 35 210 385 140 315  70 245 175
 174 348 102 276 30 204 378 132 306  60 234 162
```
All lie within [30,390], only the endpoint for speed 5 is on the boundary, and no residue wraps. For tail 84a the phase is -ay modulo one because 84a*5/12=35a. Thus it suffices to keep y out of the q danger sets ||ay||<=1/14 on J=[0,1/5]. Write h=1/14, a0=min a. The common initial interval of each danger set is [0,h/a], union length h/a0. For a<5 there are no other pieces. For a>=5, integrating in ay gives total danger length
```
 B_a = [2 floor(a/5)+1]/(14a),  5 does not divide a,
 B_a = 1/35,                  5 divides a.
```
Indeed at a multiple of five the two half end-teeth combine to a full tooth; otherwise the endpoint fraction is in {1/5,2/5,3/5,4/5} and safely away from an integer. Removing its own initial piece leaves at most 1/35 in all cases. Consequently
```
 |union danger| <= h/a0 + (# of a>=5)/35.
```
If all a>=5 this is <=1/70+6/35=13/70. If 2<=a0<=4 then it is <=1/28+5/35<13/70. If a0=1 and at most four indices are >=5 then it is <=1/14+4/35=13/70. The empty bank is immediate. Each case gives a safe measure >=1/70.

Only a0=1 with five other distinct a>=5 remains. Restrict to I=[1/14,1/5], length 9/70. The exact maximum five-block sum of individual dangers on I is 353/3003 < 9/70. To see this, for every 5<=a<100 calculate the integer numerator
```
 b(a) = sum over j=0,...,ceil(a/5)
    max(0,min(14a,70j+5)-max(5a,70j-5)),
 danger length = b(a)/(70a).
```
Its five largest values (ties allowed across indices because all a are distinct) are
```
 a     11      6      12      13      26
 b     20      10     20      20      40
 length 20/770 10/420 20/840 20/910 40/1820
```
Their sum is 353/3003. For a>=100 partition the scaled interval into floor(a |I|) whole unit periods and a remaining interval of length <1. The latter can contain at most 2h bad measure. Hence danger <= |I|/7+1/(7a) <=9/490+1/700 <20/910. The finite bank therefore suffices for the infinite maximum. The union bound leaves at least
```
 9/70-353/3003 = 2317/210210 >0.
```
This is less than 1/70 in all the preceding cases, so it is a uniform quantitative lower bound. Removing endpoints costs zero measure, and division by 84 converts back to t. QED.

Exact finite replay:
```python
from fractions import Fraction as F
C = list(range(1,12))+[13]
assert all(30 <= (175*v)%420 <= 390 and
           30 <= (175*v)%420-v <= 390 for v in C)
bank=[]
for a in range(5,100):
    b=sum(max(0,min(14*a,70*j+5)-max(5*a,70*j-5))
          for j in range((a+4)//5+1))
    bank.append((F(b,70*a),a))
bank.sort(reverse=True)
assert {a for _,a in bank[:5]}=={6,11,12,13,26}
assert sum(v for v,_ in bank[:5])==F(353,3003)
assert F(9,490)+F(1,700)<bank[4][0]
assert F(9,70)-sum(v for v,_ in bank[:5])==F(2317,210210)
```
The bound is on one physical interval and does not assume independent phases. Although the source's denominator-14 points are blocked by these tails, there is strict off-apex mass for *any six distinct* common-84 tails, with no upper speed cutoff. General <=6 multiples of 14 remain open.
