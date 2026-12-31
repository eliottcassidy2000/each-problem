# Physical Collatz inverse histories are arithmetic fibers of two-chain linear extensions

## Exact structural bridge

Use the shortcut T(n)=n/2 for even n and (3n+1)/2 for odd n. For length L and r odd steps let their zero-based positions be 0<=a1<...<ar<L. Write
C(a)=sum_{j=1}^r 3^{r-j} 2^{a_j}.
Then the formal terminal value is (3^r n+C(a))/2^L. For fixed positive terminal y, the candidate predecessor is (2^L y-C(a))/3^r. It is a literal positive trajectory exactly when this is a positive integer. Indeed modulo 2, the equation forces the first parity (C is odd precisely when a1=0). Remove the first step, dividing the affine equation by the appropriate factors; induction checks all subsequent parity guards. For r=3, C/2^L <= 9/8+3/4+1/2=19/8, so y>=3 makes positivity automatic.

Before attaching the arithmetic guard the words are precisely the linear extensions of the disjoint union of two chains, of lengths r and L-r. The coordinatewise order on the named odd positions is a distributive lattice (meet and join are coordinatewise min and max). The additive function C is exactly modular: C(a meet b)+C(a join b)=C(a)+C(b). Its fibers modulo 3^r need not be sublattices. For L=6,r=3,y=17 the triples (1,2,5),(0,4,5) both have C=8 mod27=2^6 y mod27. Their meet (0,2,5) and join (1,4,5) have residues 26 and17, respectively. Both original words are actual positive inverse histories but neither lattice operation preserves the fiber. This is the arithmetic obstruction to inheriting the usual two-chain lattice argument.

## A persistent physical cross-product failure

For the three odd-step marks let k=a2-a1, l=a3-a2. As in the Brightwell-Felsner-Trotter cross-product conjecture, studied by Chan, Pak and Panova (https://arxiv.org/abs/2104.09009), compare F(k+1,l)F(k,l+1) with F(k,l)F(k+1,l+1). Here F is NOT an ordinary linear-extension count: it counts the physical inverse histories of one prescribed root with the marked spacings. The unfiltered two-chain poset is within the proved width-two theorem; there is no contradiction to it.

For fixed k,l, C=2^i D(k,l), where i=a1 and D=9+3*2^k+2^(k+l). D is a unit modulo27. The number 2 generates the unit group mod27 with order18; hence for each endpoint y coprime to3 the integral histories have exactly one allowed i modulo18, cut by 0<=i<=L-1-k-l. For y=26 and every L=21+18t, t>=0, 2^L y=19 mod27. At (k,l)=(1,1),(2,1),(1,2),(2,2) the D residues are 19,2,23,10 and the permitted least i are 0,11,1,6. Thus the four physical counts are exactly (t+2,t+1,t+1,t+1). The cross-product ratio is (t+1)/(t+2), strictly below one at every rung and exactly 1/2 at t=0, despite all four counts being positive. The same terminal y works forever. This is an obstruction to a direct arithmetic-fiber version of the width-two CPC. It is not a counterexample to ordinary CPC, or a statement about the forward Collatz conjecture.

## Fermat-prime refinement: no complete adjacent support square

More generally hold all but one odd position a_j fixed and move a_j by h while preserving the increasing order. The change in C is 3^{r-j}2^{a_j}(2^h-1). Two words thus preserve the same terminal integrality guard iff 2^h=1 mod3^j, i.e. 2*3^{j-1} divides h (by LTE). Adding the same prescribed starting residue modulo a Fermat prime p=2^{2^m}+1, m>=1, demands that p also divide the change. The exact common step is lcm(2*3^{j-1},2^{m+1})=2^{m+1}3^{j-1}, since 2^{2^m}=-1 mod p. This is an exact local coordinate-fiber period, not an assertion of global mixing.

A stronger complementary finite theorem holds for **each of the four known Fermat primes other than 3**, p=5,17,257,65537. With r=3, fix L,y and the residue of the starting integer n modulo p. Then the four adjacent cells (k,l),(k+1,l),(k,l+1),(k+1,l+1) cannot all contain physical histories.

Proof: all must have C equal modulo27p. If this common residue is zero modulo p, all four D vanish modulo p, impossible because D(k,l+1)-D(k,l)=2^(k+l) is a unit. Otherwise, equality of C modulo3 says the parity of i+k+l is fixed, since D(k,l)=(-1)^(k+l) mod3. Thus equality of C modulo p requires the four nonzero normalized residues D(k,l)*2^(-(k+l mod2)) to have the same multiplicative coset of <4> in F_p^*. This condition depends only on k,l modulo ord_p(2)=o=4,8,16,32, respectively. The exact coset census below proves there is no such square: the maximum multiplicity of a common coset among the four entries is always <=3. Zero is assigned its own class; all-zero is already impossible. The census does not assume primality of future Fermat numbers or claim the square obstruction at unknown primes.

```python
for p,o in [(5,4),(17,8),(257,16),(65537,32)]:
    H={pow(4,i,p) for i in range(o//2)}
    rep={}
    for x in range(1,p):
        if x not in rep:
            for h in H: rep[x*h%p]=x
    hist=[0]*5
    for k in range(1,o+1):
        for l in range(1,o+1):
            d=[]
            for a,b in [(k,l),(k+1,l),(k,l+1),(k+1,l+1)]:
                v=(9+3*pow(2,a,p)+pow(2,a+b,p))%p
                v=v*(pow(2,-1,p) if (a+b)%2 else 1)%p
                d.append(rep.get(v,0))
            hist[max(d.count(x) for x in d)]+=1
    assert hist[4]==0
    print(p,hist)
```
Exact histogram (entries indexed by maximum multiplicity 0..4):
- 5: [0,0,10,6,0]
- 17: [0,13,39,12,0]
- 257: [0,198,58,0,0]
- 65537: [0,979,45,0,0]

1360 finite support squares in total. Independent direct positive-integer trajectory replay over all 1,282,975 three-odd position words for L=3..75 at y=26 verified every one of the 73,447 admissible histories, including the four rungs L=21,39,57,75 with counts (2,1,1,1),(3,2,2,2),(4,3,3,3),(5,4,4,4).

## Relation to the ongoing program

A tree obtained by pulling formal words back through the endpoint guard is not just a free ternary or binary tree. The unfiltered width-two linear-extension chart has operations that are destroyed by an actual integral terminal fiber. Fermat-prime tests further remove joint support squares. This is a precise obstruction to applying a combinatorial lattice/poset inequality without carrying arithmetic information. It separates a geometric embedding or abstract contraction from a global integer descent certificate. The missing positive route is a modified coupling that updates the marked ternary carry and, where imposed, the Fermat-prime coset simultaneously. No unconditional Collatz or Chan-Pak proof follows.

Related sources: [full shortcut density](https://github.com/eliottcassidy2000/each-problem/commit/d67d381d6fb4369287ce658c2bd394426ce071d1), [Heraclitus guarded contraction](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6011_guarded_join_composition/_proof.md), [signed orbit refinement](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The connection is through guards and marked coordinate fibers, not resemblance among constants.
