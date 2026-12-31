# Primitive Fourier recovery using unnamed holes, not aligned marginal arrays

Compare [the three-axis obstruction](https://github.com/eliottcassidy2000/each-problem/commit/73b0cf0b0e96f225b7febc4ba4a1da01b8c638b1), [the aligned joint marginal repair](https://github.com/eliottcassidy2000/each-problem/commit/3a37b8f6d818ffcb6550ea346bc225b341fea8a6), and [the diagonal argument](https://github.com/eliottcassidy2000/each-problem/commit/c35f03b4bd792a4f488b3ca0fd487302c2fd45f8).

Let f be the indicator of ∏ S_i on distinct odd prime axes of sizes p_i; 0<s_i=|S_i|<p_i. Let g be binary, not assumed a product. A hole on axis i means **some** coordinate value is absent from the entire support. Its name need not be reported. An axis histogram is the multiset of the p_i individual slice masses, not the joint marginal.

Assume equal mass and one equal nonzero fully primitive diagonal bispectrum. All conclusions are up to translation. Indeed identify the product with Z/W and take frequency 1. For ζ a primitive W-th root and σ:ζ↦ζ², let u be the ratio of the two frequency-one coefficients. The diagonal equality is u² conjugate(σu)=1. Iterate magnitudes around the finite σ orbit to see that |u|=1, also for its σ iterates. Thus σu=u² and u has odd order dividing 2^ord_W(2)−1. An odd root of unity of order d in Q(ζ) has d dividing W since φ(lcm(d,W))=φ(W). After translation all fully primitive coefficients agree by Galois conjugacy. Indicators of proper nonempty prime subsets have nonzero first Fourier coefficient by their cyclotomic minimal polynomial. A diagonal here is an exact algebraic observable, not one physical triple count.

## All axes have holes

Then g is itself a box obtained by complementing an **even** subset of the aligned factors. Only subsets preserving the total product of sizes can occur, and all such even flips work. Thus for odd mass (in particular all s_i=p_i−2), **existence of a hole on every axis suffices**, without any measured marginal or alignment. Indeed a flipped size is even.

Proof: choose absent a_i and take the full mixed difference, alternating over each coordinate between x_i and a_i. All proper-frequency terms vanish since they are constant on some axis. On g the answer is just g(x). On f it is ∏(1_{S_i}(x_i)−1_{S_i}(a_i)), a signed nonempty box. Positivity forces the sign to be positive. Conversely two sign changes cancel on primitive modes.

## One free axis: exact normal form

Leave the largest prime r free and write U for its target set. Anchor the other axes as above. For the resulting box T of complemented or unchanged anchored factors and sign σ=±1, every r-line satisfies

    g(x,z)−g(x,z') = σ 1_T(x)(1_U(z)−1_U(z')).

Thus on T the lines are precisely U or precisely its complement according to σ. Elsewhere each is empty or full. Extra full lines must avoid the chosen holes. Conversely every such construction has the prescribed primitive modes, since terms constant in one coordinate are invisible. The mass condition is exactly

    ∏s_i = |T| · (|U| if σ=+1 else r−|U|) + r · (#full lines).

**Recovery from k−1 separate unordered histograms.** If the individual slice-mass histograms match f on every axis except r, then g=f in the aligned frame, for arbitrary proper factor sizes. Each observed active label has mass (∏s_j)/s_i, not divisible by r since every s_j<r. Every label outside T_i has only full or empty r-lines, so cannot be active. Every label in T_i is active. Thus |T_i|=s_i, ruling out any complement by oddness of p_i. The mass equation leaves no full lines. No cross-axis label alignment, marginal phases or joint histogram were needed.

**Sharp distinction.** Holes alone on k−1 axes do not suffice even with natural sizes. At (5,7,11), take the initial segments of sizes (3,5,9). Complement both smaller factors to obtain 2·2·9 points. Add nine full 11-lines away from this box and away from x=0 and y=0. This restores the original mass 135 preserving every primitive coefficient. The third projection is full. This is an ambiguity of the weaker hole test, not a minimality claim for the histogram count.

```python
from itertools import product
X,Y,Z=range(5),range(7),range(11)
A,B,C=set(range(3)),set(range(5)),set(range(9))
F=set(product(A,B,C))
G=set(product(set(X)-A,set(Y)-B,C))
lines=list(product(range(1,5),range(1,7)))[:9]
for x,y in lines:
 assert x in A or y in B
 G.update((x,y,z) for z in Z)
assert len(G)==len(F)==135
assert [len({u[i] for u in G}) for i in range(3)]==[4,6,11]
def diff(H,x,y,z):
 return sum((-1)**(i+j+k)*((u,v,w) in H) for i,u in enumerate((x,0)) for j,v in enumerate((y,0)) for k,w in enumerate((z,0)))
assert all(diff(F,*a)==diff(G,*a) for a in product(X,Y,Z))
```
