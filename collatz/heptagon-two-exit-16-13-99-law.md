# A 16 : 13 : 99 law for the first two exits from the 17 heptagon

Let S be the odd 3x+1 return. Put X=2^(11k+1)q, x=X−17, J=7k, y=S^J(x)=2q3^J−17. Choose q uniformly from the odd integers in [Q,2Q), with k→∞ and k≤(log₂ Q)/1000. Let a,b be the next two halving exponents starting at y.

Call a marked odd site protected when **no** positive integer below x ever visits it, with no incoming time limit. This event is decreasing along the marked orbit. Condition on protection through y. The probabilities that the first loss of protection is at S(y), is at S²(y), or does not occur at either converge respectively to

    16/128,   13/128,   99/128.

In particular conditioning on the first exit still being protected gives probability 13/112 of first loss at the second. No independence of infinite orbits is assumed. This is not protection at all future sites, nor Collatz convergence.

The ingredients are [the switch at the first exit](https://github.com/eliottcassidy2000/each-problem/commit/d7718d29f4d9aa0c9b325112a871091c00e3f0ec), [the joint pruning bound](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7), [the low tips](https://github.com/eliottcassidy2000/each-problem/commit/0d7207cee3b8d967e5a287cb40ffdbd507696743), and the [late-arrival argument](https://github.com/eliottcassidy2000/each-problem/commit/7df5171d34e285f0c2b246464b895a78c8542e22). The new ingredient is an exponential bound on an entire nonperiodic part of a dyadic inverse chart. Unknown negative cycles are allowed.

## 1. The switches

a≥2. For a≥5 the first exit already has a smaller visitor, by the first link. For a=2,3,4 the second exit always has a smaller visitor when b≥5,3,5 respectively. Here is the complete calculation. Write

    S²(y)=(q3^(J+2)−C)/2^D,   C=75−2^(a−1), D=a+b−1.

Read these inverse exponents from the second exit, using P_i(u)=(2^i u−1)/3:

    a   inverse exponents       length l    resulting magnitude h
    2   b−4,1,2,3                    4              5
    3   b−2,4,1                      3              7
    4   b−4,1,3,1,3                  5              5

In each row the sum is D+1; substituting gives 2q3^(J+2−l)−h. The last numerator being divisible by 3^l guarantees all prior divisions were legal, since powers of two are units. Continue J+2−l more steps alternating 2,1 from magnitude 5 or 1,2 from 7. The result is 2q·2^K−h', with h' in {5,7} and K≤ceil(3(J−1)/2)≤11k−1. This is positive and below x even at k=1. The first reverse exponent differs from b, so this is a new incoming edge.

## 2. The low branches have only a small total cost

The ten low pairs are a=2 or 4 with 1≤b≤4, or a=3 with 1≤b≤2. Include the three low first exits too. Set T=J+2 and C,D as above, or T=J+1, C=25, D=a−1 for a first exit. In either case the site is

    W=(q3^T−C)/2^D.

For a *new* loss only consider inverses whose first exponent differs from the actual last one (b or a). A path using that last edge already visits the previous site. Depth zero is included separately. A word of length l≤T and total B lifts as

    Z_l=2^(B−D) q3^(T−l)−u_l,
    u_0=C/2^D,   u_i=(2^g u_(i−1)+1)/3.

Each u_i is dyadic on a legal word. For i≥N=D+1 it is an odd integer. The exact finite check below proves that for all thirteen low charts, with that first edge excluded, u_N never belongs to

    E={1,5,7,17,25,37,55,41,61,91}.

The search stops trying larger g when even all remaining multipliers 2/3 would leave the magnitude above 91. No fixed cutoff on an exponent is needed. Once u_N is outside E, so is every later u_i: the forward negative map takes E into itself. Every odd magnitude below 101 eventually reaches E, as checked below. Hence each of those small off-cycle sites occurs at most once in the remaining inverse path. A repeated one would be periodic. This argument says nothing about periodicity beyond the small verified table.

Write λ=3−1/101 and R=λ^7/2048>1. Each step after N multiplies 2^B/u_l by 3−1/u_l. All but at most 50 of those factors are ≥λ and the exceptions are ≥2. Through N the identity

    u_l / 2^B = 3^(−l) (u_0 + Σ_{i≤l} 3^(i−1) 2^(−B_i))

bounds this ratio from above by a constant even for unbounded exponents. Consequently u_l ≤ C₀ 2^(B−D) λ^(−l) for an absolute C₀ in these charts. Since every u_l≥1/3 here and 3≥λ, the coefficient of X in Z_l satisfies

    r_l=2^(B−D−11k−1)3^(T−l) ≥ c u_l R^k.

Thus no smaller source exists through l=T for large k, uniformly in the exponents. At l=T the form is 2^δ X−u with δ integral and

    u ≤ C₁ 2^δ R^(−k),     2^δ ≥ c₁ R^k.

## 3. Longer inverse words and actual q

Take H=floor(.6 log₂ Q). For an additional t≤H inverses the slope is s_t=2^(δ+B'_t)/3^t, where B'_t counts new exponents. Before its first crossing below 2, the normalized affine subtraction is at most C₁R^(−k)+t/2 (each additional term is ≤1/2 by the previous slope). Thus any smaller source has a first crossing below 2. Such words for a fixed (δ,u) are prefix-free. Each marks one X residue mod 3^t. Give the root weight 4^(−δ) and branch g fraction 3·4^(−g). At passage 3^(−t)=s_t²·3^t/4^(δ+B'_t), at most four times the node weight. So the entire mark costs at most

    Σ_{2^δ ≥ c₁ R^k} C₁ 2^δ R^(−k) · 4·4^(−δ) ≪ R^(−2k).

The finite union is determined mod 3^H. On each fixed dyadic class of odd q the frequency error is O(3^H/Q)=o(1). This estimate discards multiplicities, since at a fixed chart the same pair (δ,u) has exactly the same affine continuation.

For still later visitors use the shortcut image bound with L=H and Y=100Q·3^J. It counts all sites in [1,Y] arrived at after ≥H shortcuts from that interval, not just first hits. As in the linked late-arrival argument, the image of H shortcuts has size O(Y·2^(−H/36)+2^H) by splitting parity words at .6H odd steps. Every late site belongs to this image or the last H positions before the next image visit following its most recent image visit. Multiply by H+1. This is o(Q) since 7 log₂(3)/1000<.6/36, and W is injective in q in each chart. This proves that the low branches add o(1) to the probability of loss, with no restriction on incoming time. An even smaller source can be replaced by its odd part for an odd target.

## 4. Why the weights survive conditioning

The probability of protection through y tends to the same positive limit on each fixed dyadic class of odd q. Here are details to avoid a conditional-independence shortcut. Use the p=17 proof of the joint pruning bound with J=7k and X=2^(11k+1)q. It uses only complete periods, not k divisible by three: every depth-J inverse gives 2^δ X−h with h≤21·2^δ and δ≥0, with the entry time ≤J. Shorter inverses do not improve x. Through any fixed extra depth the growing k eventually admits every founder that can strictly cross at that depth. Each residue has the same frequency limit on a dyadic class. Conversely through H extra levels prior to crossing the carry is ≤21+H/2. Since X≫3^H(H+1), any smaller ancestor must have a strict slope crossing (slope one is impossible after a positive number of extra steps). The exact limiting union therefore bounds this early loss from above up to O(3^H/Q). The late bound in Section 3 completes the squeeze. The cited individual virtual bound <.544 gives positivity.

Finally a=1+v₂(q3^(J+1)−25) has weights 1/2,1/4,1/8 at 2,3,4 on odd q. Given a, S(y) ranges bijectively over odd residues at each further binary precision, so Pr(b≥r)=2^(1−r). Only a fixed binary modulus is needed to classify the thresholds. The first switch costs 1/8; the second costs (1/2+1/8)/16+(1/4)/4=13/128. The ten low pairs have the complementary mass. Conditioning on the old protection leaves these limiting weights unchanged by the preceding argument.

## Finite check and 752 positive examples

~~~python
from fractions import Fraction as F
CY={1,5,7,17,25,37,55,41,61,91}
for i in range(1,101,2):
 h=i
 for _ in range(500):
  if h in CY:break
  w=3*h-1;h=w//(w&-w)
 assert h in CY
for a in (2,3,4):
 t={2:5,3:3,4:5}[a]
 for b in range(t):
  C,D,ban=(75-2**(a-1),a+b-1,b) if b else (25,a-1,a)
  N=D+1
  def rec(u,i):
   if i==0:return int(u in CY)
   cnt=0;s=1
   while True:
    v=(u*2**s+1)/3
    if v*2**(i-1)>91*3**(i-1):break
    if (i<N or s!=ban) and v.denominator%3:cnt+=rec(v,i-1)
    s+=1
   return cnt
  assert rec(F(C,2**D),N)==0
print("verified")
def S(x):
 n=3*x+1;return n//(n&-n)
count=0
for a in (2,3,4):
 for b in range({2:5,3:3,4:5}[a],20):
  for k in range(1,17):
   J=7*k; C=75-2**(a-1);D=a+b-1
   q=(C+2**D)*pow(3,-J-2,2**(D+1))%2**(D+1)
   x=2*q*2048**k-17;y=2*q*3**J-17;u=S(S(y))
   assert u==(q*3**(J+2)-C)//2**D
   g={2:[b-4,1,2,3],3:[b-2,4,1],4:[b-4,1,3,1,3]}[a]
   for i in range(J+2):
    if i<len(g):r=g[i]
    else:r=(2 if a!=3 else 1) if (i-len(g))%2==0 else (1 if a!=3 else 2)
    z=((u<<r)-1)//3;assert S(z)==u;u=z
   assert 0<z<x
   count+=1
print(count,float(F(302,101)**7/2048))
~~~
