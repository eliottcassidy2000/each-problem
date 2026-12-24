# S299: exact factorization-length Ferrers staircase for the two-hole candidate monoid

[Archive S299](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md) identifies the arithmetic atoms of M={positive odds}\{7,21}: primes other than 7, 7p for p≥5 prime p≠7, and 49,63,343. This is the **candidate** complete Hamilton-count monoid, not a proof that all its atoms are realized. We obtain the exact possible lengths of representations using these atoms, classify every missing-length jump, and show the maximal elasticity 5/2 on an already physically realized subfamily.

## 1. The candidate atom-length theorem

For n=7^e 3^u U with gcd(U,21)=1, put v=Ω(U) counting prime multiplicity. Aggregate the atom types as

* z copies of 63=7·3²;
* y copies of atoms 7p, 5≤p prime, p≠7;
* a copies of 49 and b copies of 343;
* remaining unpaired primes.

Then 0≤z≤Z=min(e,floor(u/2)), 0≤y≤v, and

    e−z = y+2a+3b.
    length = u+v−z+a+b.

Conversely, any nonnegative integers meeting those constraints can be realized as an arithmetic factorization: choose any y of the v prime occurrences in U for the fused 7p factors, and leave the others separate. This is an ordinal sum of *actual* strong atom witnesses whenever all atoms used have such witnesses. No division of a single tournament is inferred.

For fixed z set r=e−z, l=a+b. The possible contributions 2a+3b with a+b=l are exactly the integer interval [2l,3l], and y supplies [0,v]. Equivalently r must lie in [2l,3l+v]. Thus the entire atom-length set is

    L(n) = union_(0≤z≤Z) [u+v−z+ceil(max(0,e−z−v)/3),
                            u+v−z+floor((e−z)/2)] ∩ Z.

Discard intervals with reversed endpoints. No search over the factorization of U beyond multiplicities is needed. This is an exact Ferrers staircase: each z chooses a horizontal integer interval, and both endpoints strictly decrease as z increments. The only potentially empty row is e−z=1 with v=0. For e=1,v=0,u<2 there are no rows at all: exactly n=7 and n=21. All other odd n have at least one row (including n=1 with length0).

## 2. Every nonunit length gap has size 1, 2, or 3, with exact occurrence tests

Sort the distinct attainable lengths. For two consecutive nonempty rows at z and z+1, the separation of their nearest endpoints is

    g = 1+ceil(max(0,r−v)/3)−floor((r−1)/2).

Because both endpoints strictly decrease, a positive g is the adjacent gap in the union; g≤0 means overlap. For valid consecutive rows, g≤2: comparing ceil(r/3) to floor((r−1)/2) for r≥5 gives ≤, while direct evaluation of r=1,2,3,4 gives the only two size-two cases:
    r=2,v=1;
    r=4,v=0.

The one possible skipped row is r=1,v=0. Passing from the preceding r=2 to the succeeding r=0 gives separation 2+ceil(2/3)=3. It is the only size-three jump. All other interior gaps within a row are 1.

In terms of n's exponent registers, the exact tests are:

* Gap 2 occurs iff (v=1,e≥2,u≥2(e−1)) OR (v=0,e≥4,u≥2(e−3)).
* Gap 3 occurs iff v=0,e≥2,u≥2e.

For these tests the required z rows lie in 0..Z, and conversely each possible gap row imposes exactly that inequality. The collection of possible successive positive gaps over the full candidate monoid is {1,2,3}: examples 7^6 (length2 and3), 7²·5·3² (length2 and4), and 63² (length2 and5). The second example uses only the archive's already known atoms 35,49,63,3,5.

## 3. Sharp elasticity and literal physical collision

Assign additive prime weights w(7)=1/2 and w(p)=1 for every other odd prime. Then the arithmetic atom weights are:
    primes 1; 7p 3/2; 49 1; 343 3/2; 63 5/2.

Every atomic factorization of n has length between w(n)/(5/2) and w(n), so the maximum/minimum ratio is at most 5/2. Equality occurs precisely when a shortest factorization uses only 63 and a longest uses only atoms of weight1; apart from n=1, equivalently n=63^(2k), k≥1. Indeed an odd power cannot divide its 7 exponent into 49 atoms, while an even power has the exact relation

    63^(2k) = 49^k · 3^(4k),

with length 2k against 5k. This supplies arbitrarily long literal ordinal concatenation collisions among known physical atom counts (S299 gives strong 49 and 63 witnesses, C3 gives 3). It is a statement about the atomic arithmetic components, not about all possible SCC counts or minimal vertex count of a tournament with the same H.

Thus two scalar-compatible inverse-factorization recipes can have asymptotically 2.5-fold different numbers of irreducible component witnesses; the lost resource is not detectable by scalar multiplication alone. The bound and equality do not decide whether unknown 7p atoms exist.

## 4. Exact check

The following compares the interval formula to explicit atom-count enumeration and independently tests the gap conditions. No prime identification beyond e,u,v is needed.

```python
count=0
for e in range(36):
  for u in range(36):
    for v in range(13):
      L=set(); T=set()
      for z in range(min(e,u//2)+1):
        r=e-z
        lo=(max(0,r-v)+2)//3; hi=r//2
        L.update(u+v-z+l for l in range(lo,hi+1))
        for y in range(min(v,r)+1):
          for a in range((r-y)//2+1):
            if (r-y-2*a)%3==0:
              b=(r-y-2*a)//3
              T.add(u+v-z+a+b)
      assert L==T
      s=sorted(L); gaps={b-a for a,b in zip(s,s[1:])}
      assert gaps<={1,2,3}
      assert (2 in gaps)==((v==1 and e>=2 and u>=2*(e-1))
                             or (v==0 and e>=4 and u>=2*(e-3)))
      assert (3 in gaps)==(v==0 and e>=2 and u>=2*e)
      count+=1
assert count==16848
```

## Retrieval connections

* S299's actual triangle root-return surplus: ordinal factorization and local substitution are distinct. The 63² collision shows why a scalar division cannot recover a named continuation even when both products have actual witnesses.
* S298 Apéry repair: the positive numerical-semigroup conductor and this atom-length Ferrers strip are exact distinct integer carriers. Here there are only bounded gaps in feasible component counts, not a conductor of all possible H.
* S297 blue-origin divisor decoder: exponent lanes encode the arithmetic factorization, but z is an extra fused atom register invisible in bare divisibility. Its physical read cost is not the prior divisor-query cost.
* S289 ordinal grammar pressure and S296 many-mode obstruction: the number of atomic pieces is a resource separate from scalar magnitude or mode depth. The explicit 5/2 weighting exposes one bounded but nontrivial cost distortion.
* Earlier users' 3→5 degree-2/3 Moore transition and the abstract triples 49,63,343 have here a genuine arithmetic carrier: two 63 cores can be exchanged arithmetically for five cores, including a 49. It does not identify their graph topology.

Missing: actual constructions of unbounded prime and 7p atoms, and a genuinely renewable target-decreasing repair with marked endpoint guards. These are stronger obligations than an arithmetic monoid classification; unrestricted Chan–Pak remains open.
