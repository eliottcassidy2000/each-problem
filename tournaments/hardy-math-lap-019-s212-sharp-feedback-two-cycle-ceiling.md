# S212: exact maximum Hamiltonian-cycle count at feedback vertex number two

[Archived S212 construction](https://github.com/eliottcassidy2000/math/blob/6eeaf260daa86ae3bb958de628f293eb9a99e2e2/session212/cycle-spectrum/PROOF.md) realizes every positive cycle count in a strong tournament with at most two deleted vertices giving a transitive core, using a binary endpoint bank. This pass determines the opposite extremal boundary: the greatest possible count at each order in the entire feedback-number-at-most-two class.

## Theorem

Let M_2(n) be the maximum number of directed Hamilton cycles modulo cyclic rotation over tournaments on n vertices with feedback vertex number <=2. Put m=n-2, the number of vertices outside two marked apices. For m>=6,

    M_2(2k+2) = 2^(2k) - 4*2^k + 5,           (m=2k)
    M_2(2k+3) = 2^(2k+1) - 6*2^k + 6.         (m=2k+1)

Moreover, after fixing the transitive order of the core and naming the apices x,y so x->y, equality is possible only when:
- m=2k: both apices beat precisely the first k core vertices;
- m=2k+1: one apex beats precisely the first k and the other the first k+1 core vertices.

Both constructions attain equality. At m=1,2,3,4,5 the respective maxima are 1,1,3,5,14. Orders below three have zero cycles.

This is a sharp maximum for the declared feedback class, not a claim that every value below this maximum is attainable at the same order. It sharpens the exponential-size construction's necessary ceiling in that class without solving the fixed-order cycle spectrum.

## Proof: a four/five-cell central collar

Index the core by 0,...,m-1, in its transitive order, and encode the outgoing neighbors of x and y as masks X,Y. Any cycle rooted at x traverses an increasing subset A before y, followed by the increasing complementary subset B after y. For both subsets nonempty, the necessary and sufficient conditions are

    min(A) in X, max(A) not in Y,
    min(B) in Y, max(B) not in X.

The only permitted empty subset case is A empty, using x->y; it succeeds iff 0 in Y and m-1 not in X. This is an exact count among 2^m assignments of the core to two increasing paths. No orientation or rotation multiplicity remains.

Write loss = 2^m - C. If i is not in X, every assignment having first A at i fails, a family of size 2^(m-1-i). Likewise i not in Y excludes first-B assignments of that size. If i is in X, every assignment having last B at i fails, a family of size 2^i; the corresponding statement holds for Y and last A. These criteria also correctly reject the invalid empty cases.

For m=2k and m=2k+1, k>=3, put p=k-2. The proposed extremizers below have losses 4*2^k-5 and 6*2^k-6 respectively. In the first p positions any missing bit in either mask excludes at least 2^(m-p) assignments, exceeding these target losses. In the last p positions, any present bit similarly excludes at least 2^(m-p) assignments. Thus every maximizing chart is forced to share a length-p all-one prefix and length-p all-zero suffix in both masks. Only L=m-2p=4 or5 middle positions remain free.

For any of the 4^L fixed middle charts, the cycle count as a function of u=2^p has form

    C(p)=2^L u² + alpha*u + beta.

To see this, classify assignments of each exterior block as all A, all B, or mixed. The mixed case has u-2 choices, the two constant cases one each. Whether the endpoint conditions hold depends only on these types and the actual middle assignment. When both blocks are mixed, both color starts and ends are automatically eligible, so the leading coefficient is exactly 2^L. Empty-A eligibility depends only on the all-B types and the middle assignment and is covered too. There are no other dependencies on p.

Consequently compute C(1)-2^(L+2) and C(2)-2^(L+4) to determine alpha,beta for EVERY chart. The exact finite census gives:
- L=4: alpha<=-16; at u=2 every chart has alpha*u+beta <= -27; exactly one chart (middle X=3,Y=3 in binary with least significant bit first) has equality. It has (alpha,beta)=(-16,5).
- L=5: alpha<=-24; at u=2 every chart has alpha*u+beta <= -42; exactly two charts (3,7),(7,3) have equality. Both have (alpha,beta)=(-24,6).

The bound at u=2 and the slope bound imply the same extremizers at every u>=2, with strict inequality for every other chart. They are precisely the prefix charts in the theorem. Substituting u=2^(k-2) gives the stated formulas and simultaneously justifies the target loss used in forcing the collar. Every tournament of feedback vertex number at most two admits such a core (delete extra vertices as necessary). Conversely each chart constructs such a tournament. QED.

## Complete finite certificate

The finite census is only 256+1024 middle charts, each checked at two depths. Independent JS computations also tested all full mask charts at m=1..9, confirming maxima and equality counts. The following self-contained integer replay proves the all-order collar certificates as well as the five small-order cases.

```python
def count(m,X,Y):
    full=(1<<m)-1
    v=int(bool(Y&1) and not bool(X&(1<<(m-1))))
    for A in range(1,full):
        B=full^A
        la=A&-A; lb=B&-B
        ha=1<<(A.bit_length()-1)
        hb=1<<(B.bit_length()-1)
        if la&X and ha&~Y and lb&Y and hb&~X:v+=1
    return v

for L,slope,const,expected in [
    (4,-16,5,{(3,3)}),(5,-24,6,{(3,7),(7,3)})]:
    winners=set()
    for x in range(1<<L):
        for y in range(1<<L):
            v=[]
            for p in (1,2):
                m=L+2*p
                X=(1<<p)-1 | x<<p
                Y=(1<<p)-1 | y<<p
                v.append(count(m,X,Y)-(1<<m))
            assert (v[1]-v[0])%2==0
            alpha=(v[1]-v[0])//2
            beta=v[0]-2*alpha
            assert alpha<=slope
            assert v[0]<=2*slope+const
            if v[0]==2*slope+const:
                assert (alpha,beta)==(slope,const)
                winners.add((x,y))
    assert winners==expected
for m,target in enumerate([1,1,3,5,14],1):
    assert max(count(m,X,Y) for X in range(1<<m)
               for Y in range(1<<m))==target
```

## Cross-topic dictionary

- Littlewood's S152 determinant-optimal thin Johnson slice lies near half the vertices; here the maximum forces a literal four/five-position central collar and aligned half-prefixes. Different objective and state, same principle of certifying the middle without enumerating arbitrarily large exteriors.
- Prior marked two-apex square/Ferrers models use row and column bits with a diagonal overlap. The two masks form a nonlinear physical two-path join; the first and last active marks, rather than the total number of set bits, decide legal assignments.
- The old 3-to-5 degree-axis story now has an exact 4/5 parity split: the even core has one maximizing central chart, the odd core has two reflected choices. This is not a Platonic-solid or Fermat-prime equivalence.
- The restricted S212 binary cycle compiler is a selected endpoint subset. The present result covers all two-apex charts, and the extremal ones are not forced to be its one-entry special case.

Next: count attainable cycle values near this sharp top and classify the second extremal chart family. No unrestricted Hamilton-path spectrum claim.
